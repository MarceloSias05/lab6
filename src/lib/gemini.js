import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ENV_MODEL = import.meta.env.VITE_GEMINI_MODEL;

let client = null;
export function getClient() {
  if (!apiKey) {
    throw new Error('Falta VITE_GEMINI_API_KEY en .env.local');
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

export const MODEL = ENV_MODEL || 'gemini-2.5-flash-lite';

function parseRetryDelay(err) {
  const msg = err?.message || String(err);
  const m = msg.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/);
  if (m) return Math.min(parseFloat(m[1]) * 1000, 30000);
  const m2 = msg.match(/retry in (\d+(?:\.\d+)?)s/i);
  if (m2) return Math.min(parseFloat(m2[1]) * 1000, 30000);
  return null;
}

function friendlyError(err) {
  const msg = err?.message || String(err);
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    if (/limit:\s*0/.test(msg)) {
      return `Tu API key no tiene cuota asignada para ${MODEL}. Prueba otro modelo poniendo VITE_GEMINI_MODEL=gemini-2.5-flash en tu .env.local, o habilita facturación en Google AI Studio.`;
    }
    return 'Excediste el límite por minuto del free tier. Espera unos segundos y vuelve a intentar.';
  }
  if (msg.includes('API_KEY_INVALID') || msg.includes('API key not valid')) {
    return 'Tu VITE_GEMINI_API_KEY es inválida. Genera una nueva en https://aistudio.google.com/apikey';
  }
  if (msg.includes('SAFETY')) {
    return 'Gemini bloqueó la respuesta por seguridad. Reformula tu idea.';
  }
  return msg;
}

async function callWithRetry(buildRequest, { retries = 1 } = {}) {
  const ai = getClient();
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await ai.models.generateContent(buildRequest());
    } catch (e) {
      lastErr = e;
      const delay = parseRetryDelay(e);
      if (delay && i < retries) {
        await new Promise((r) => setTimeout(r, delay + 250));
        continue;
      }
      throw new Error(friendlyError(e));
    }
  }
  throw new Error(friendlyError(lastErr));
}

export async function generateJSON(systemPrompt, userPrompt) {
  const response = await callWithRetry(() => ({
    model: MODEL,
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: 'application/json',
      temperature: 0.9,
    },
  }));
  return JSON.parse(response.text);
}

export async function generateText(systemPrompt, userPrompt) {
  const response = await callWithRetry(() => ({
    model: MODEL,
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    config: {
      systemInstruction: systemPrompt,
      temperature: 0.8,
    },
  }));
  return response.text;
}
