import { INDUSTRIES, PLATFORMS, TONES, OBJECTIVES } from '../data/industries';

function find(list, id) {
  return list.find((x) => x.id === id);
}

export function buildSystemPrompt(business) {
  const industry = find(INDUSTRIES, business.industry);
  const platform = find(PLATFORMS, business.platform);
  const tone = find(TONES, business.tone);
  const objective = find(OBJECTIVES, business.objective);

  return `Eres un experto en marketing digital y copywriting para redes sociales en mercado hispanohablante (México principalmente).

NEGOCIO:
- Nombre: ${business.name || 'No especificado'}
- Giro: ${industry?.name || 'General'}
- Palabras clave del giro: ${industry?.keywords.join(', ') || ''}
- Ángulos típicos: ${industry?.angles.join(', ') || ''}

PÚBLICO OBJETIVO:
${business.audience || industry?.audience || 'Público general'}

PLATAFORMA: ${platform?.name || 'General'}
- Límite recomendado: ${platform?.maxLength || 2000} caracteres
- Mejores prácticas: ${platform?.tips || ''}

TONO: ${tone?.name || 'Casual'} — ${tone?.desc || ''}
OBJETIVO: ${objective?.name || 'Engagement'} — ${objective?.desc || ''}

REGLAS:
- Escribe en español natural mexicano, sin anglicismos forzados.
- Nada de emojis genéricos al inicio de cada línea ("✅ ✅ ✅"). Usa emojis solo si aportan.
- Hooks fuertes en la primera línea/frase.
- Hashtags relevantes al cierre (entre 3 y 8 según plataforma).
- Sugiere SIEMPRE una idea visual concreta para acompañar (foto, video, carrusel).
- Nada de promesas exageradas tipo "el mejor", "#1", "garantizado 100%".
- Si pides JSON, responde JSON estricto sin texto adicional, sin markdown.`;
}

export function buildVariantsPrompt(userIdea) {
  return `El usuario quiere una publicación sobre: "${userIdea}"

Genera 3 variantes distintas del mismo post:
1. Variante FORMAL: tono profesional, autoritativo, va al grano.
2. Variante CASUAL: cercana, conversacional, como si hablara con un amigo.
3. Variante PROVOCADORA: hook fuerte, contrarian, llama la atención.

Responde estrictamente en este JSON:
{
  "variants": [
    {
      "tone": "formal",
      "hook": "primera línea que engancha",
      "body": "cuerpo del post completo, listo para copiar y pegar",
      "hashtags": ["#tag1", "#tag2", "#tag3"],
      "visual": "descripción concreta de la imagen o video que debe acompañar"
    },
    { "tone": "casual", ... },
    { "tone": "provocador", ... }
  ]
}`;
}

export function buildWeeklyPrompt(theme) {
  return `Genera un calendario editorial de 7 días para esta semana${theme ? ` con tema general: "${theme}"` : ''}.

Cada día debe tener un enfoque distinto. Sugerencia de estructura:
- Lunes: motivacional / arranque de semana
- Martes: tip técnico / educativo
- Miércoles: caso de éxito / testimonio
- Jueves: behind the scenes / equipo
- Viernes: promoción / oferta
- Sábado: contenido ligero / pregunta a la audiencia
- Domingo: reflexión / resumen

Responde estrictamente en este JSON:
{
  "week": [
    {
      "day": "Lunes",
      "theme": "motivacional",
      "hook": "primera línea",
      "body": "post completo",
      "hashtags": ["#tag1"],
      "visual": "descripción visual"
    },
    ... 7 entradas en total
  ]
}`;
}
