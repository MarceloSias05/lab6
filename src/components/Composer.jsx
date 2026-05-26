import { useState } from 'react';
import { useBusinessStore } from '../store/useBusinessStore';
import { usePostsStore } from '../store/usePostsStore';
import { generateJSON } from '../lib/gemini';
import { buildSystemPrompt, buildVariantsPrompt, buildWeeklyPrompt } from '../lib/prompts';

export default function Composer() {
  const [idea, setIdea] = useState('');
  const [mode, setMode] = useState('variants');
  const [error, setError] = useState('');
  const business = useBusinessStore();
  const { addGeneration, setLoading, loading } = usePostsStore();

  const submit = async () => {
    if (!idea.trim() && mode === 'variants') return;
    setError('');
    setLoading(true);

    const system = buildSystemPrompt(business);
    const id = crypto.randomUUID();

    const placeholder = {
      id,
      mode,
      idea: idea.trim() || (mode === 'weekly' ? 'Calendario semanal' : ''),
      createdAt: Date.now(),
      loading: true,
    };
    addGeneration(placeholder);

    try {
      let data;
      if (mode === 'variants') {
        data = await generateJSON(system, buildVariantsPrompt(idea.trim()));
      } else {
        data = await generateJSON(system, buildWeeklyPrompt(idea.trim()));
      }
      usePostsStore.getState().updateGeneration(id, { ...data, loading: false });
      setIdea('');
    } catch (e) {
      console.error(e);
      setError(e.message || 'Error generando contenido');
      usePostsStore.getState().removeGeneration(id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-t border-ink-700 bg-ink-900 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={() => setMode('variants')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              mode === 'variants'
                ? 'bg-accent text-white'
                : 'bg-ink-800 text-gray-400 hover:text-white border border-ink-700'
            }`}
          >
            ✨ 3 variantes
          </button>
          <button
            type="button"
            onClick={() => setMode('weekly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              mode === 'weekly'
                ? 'bg-accent text-white'
                : 'bg-ink-800 text-gray-400 hover:text-white border border-ink-700'
            }`}
          >
            📅 Calendario semanal
          </button>
        </div>

        {error && (
          <div className="mb-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 px-3 py-2 rounded-lg">
            {error}
          </div>
        )}

        <div className="flex gap-2 items-end">
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder={
              mode === 'variants'
                ? 'Ej. Promoción de renta de andamios para obra de 3 niveles, descuento por temporada'
                : 'Opcional: tema general de la semana. Ej. Lanzamiento de nueva línea de productos'
            }
            rows={2}
            className="input resize-none flex-1"
            disabled={loading}
          />
          <button
            type="button"
            onClick={submit}
            disabled={loading || (mode === 'variants' && !idea.trim())}
            className="btn-primary h-[60px] px-6 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Generando...
              </span>
            ) : (
              'Generar →'
            )}
          </button>
        </div>
        <div className="text-[10px] text-gray-500 mt-2">
          Enter para generar · Shift+Enter para nueva línea
        </div>
      </div>
    </div>
  );
}
