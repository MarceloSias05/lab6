import { useBusinessStore } from '../store/useBusinessStore';
import { INDUSTRIES, PLATFORMS, TONES, OBJECTIVES } from '../data/industries';
import { usePostsStore } from '../store/usePostsStore';

function find(list, id) {
  return list.find((x) => x.id === id);
}

export default function Sidebar() {
  const business = useBusinessStore();
  const reset = useBusinessStore((s) => s.reset);
  const clearPosts = usePostsStore((s) => s.clear);

  const industry = find(INDUSTRIES, business.industry);
  const platform = find(PLATFORMS, business.platform);
  const tone = find(TONES, business.tone);
  const objective = find(OBJECTIVES, business.objective);

  const editAll = () => {
    if (confirm('¿Reiniciar la configuración del negocio? Tus generaciones actuales no se borran.')) {
      reset();
    }
  };

  const clearAll = () => {
    if (confirm('¿Borrar todas las publicaciones generadas?')) {
      clearPosts();
    }
  };

  return (
    <aside className="w-72 bg-ink-900 border-r border-ink-700 flex flex-col h-screen">
      <div className="p-5 border-b border-ink-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-soft flex items-center justify-center font-bold text-white text-sm">
            C
          </div>
          <h1 className="font-bold text-white">ContentBoost</h1>
          <span className="text-[10px] font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded">
            B2B
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Negocio
          </div>
          <div className="text-white font-semibold text-sm">{business.name}</div>
          {industry && (
            <div className="text-xs text-gray-400 mt-1">
              {industry.icon} {industry.name}
            </div>
          )}
        </div>

        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Plataforma
          </div>
          <div className="text-sm text-gray-200">
            {platform?.icon} {platform?.name}
          </div>
        </div>

        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Tono
          </div>
          <div className="text-sm text-gray-200">{tone?.name}</div>
          <div className="text-xs text-gray-500 mt-0.5">{tone?.desc}</div>
        </div>

        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
            Objetivo
          </div>
          <div className="text-sm text-gray-200">{objective?.name}</div>
          <div className="text-xs text-gray-500 mt-0.5">{objective?.desc}</div>
        </div>

        {industry && (
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
              Público sugerido
            </div>
            <div className="text-xs text-gray-400 leading-relaxed">
              {industry.audience}
            </div>
          </div>
        )}
      </div>

      <div className="p-5 border-t border-ink-700 space-y-2">
        <button onClick={editAll} className="btn-ghost w-full text-xs">
          Cambiar configuración
        </button>
        <button onClick={clearAll} className="text-xs text-gray-500 hover:text-gray-300 w-full text-center transition">
          Limpiar historial
        </button>
      </div>
    </aside>
  );
}
