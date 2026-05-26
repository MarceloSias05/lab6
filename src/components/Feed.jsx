import { usePostsStore } from '../store/usePostsStore';
import { useBusinessStore } from '../store/useBusinessStore';
import { INDUSTRIES } from '../data/industries';
import PostCard from './PostCard';

function downloadCSV(week, businessName) {
  const rows = [['Día', 'Tema', 'Hook', 'Post', 'Hashtags', 'Visual']];
  week.forEach((d) => {
    rows.push([
      d.day,
      d.theme || '',
      d.hook || '',
      d.body || '',
      (d.hashtags || []).join(' '),
      d.visual || '',
    ]);
  });
  const csv = rows
    .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${businessName || 'contentboost'}-semana.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function Generation({ gen }) {
  const businessName = useBusinessStore((s) => s.name);

  if (gen.loading) {
    return (
      <div className="card p-8 flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-400">
          <span className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></span>
          <span className="text-sm">Generando contenido...</span>
        </div>
      </div>
    );
  }

  if (gen.mode === 'weekly' && gen.week) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-accent uppercase tracking-wider">
              📅 Calendario semanal
            </div>
            {gen.idea && gen.idea !== 'Calendario semanal' && (
              <div className="text-sm text-gray-400 mt-0.5">"{gen.idea}"</div>
            )}
          </div>
          <button
            onClick={() => downloadCSV(gen.week, businessName)}
            className="btn-ghost text-xs"
          >
            ⬇ Exportar CSV
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {gen.week.map((d, i) => (
            <PostCard key={i} variant={d} day={d.day} />
          ))}
        </div>
      </div>
    );
  }

  if (gen.variants) {
    return (
      <div className="space-y-3">
        <div className="text-xs font-bold text-accent uppercase tracking-wider">
          ✨ 3 variantes
        </div>
        {gen.idea && <div className="text-sm text-gray-400">"{gen.idea}"</div>}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {gen.variants.map((v, i) => (
            <PostCard key={i} variant={v} />
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export default function Feed() {
  const generations = usePostsStore((s) => s.generations);
  const business = useBusinessStore();
  const industry = INDUSTRIES.find((i) => i.id === business.industry);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-5xl mx-auto">
        {generations.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20">
            <div className="text-5xl mb-4">{industry?.icon || '✨'}</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Hola, {business.name}
            </h2>
            <p className="text-gray-400 max-w-md leading-relaxed">
              Describe la publicación que quieres y te genero 3 variantes listas para
              tu {industry?.name?.toLowerCase() || 'negocio'}. O pídeme un calendario
              completo para la semana.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl w-full">
              {[
                'Promoción de fin de mes',
                'Tip técnico para clientes',
                'Caso de éxito reciente',
              ].map((s) => (
                <div
                  key={s}
                  className="card p-4 text-left hover:border-accent/40 transition cursor-default"
                >
                  <div className="text-xs text-gray-500 mb-1">Idea</div>
                  <div className="text-sm text-gray-200">{s}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {generations.map((gen) => (
              <Generation key={gen.id} gen={gen} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
