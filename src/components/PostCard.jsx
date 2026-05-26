import { useState } from 'react';

const toneStyles = {
  formal: 'border-blue-500/40 bg-blue-500/5',
  casual: 'border-emerald-500/40 bg-emerald-500/5',
  provocador: 'border-rose-500/40 bg-rose-500/5',
  educativo: 'border-amber-500/40 bg-amber-500/5',
};

const toneLabels = {
  formal: { label: 'Formal', color: 'bg-blue-500/20 text-blue-300' },
  casual: { label: 'Casual', color: 'bg-emerald-500/20 text-emerald-300' },
  provocador: { label: 'Provocador', color: 'bg-rose-500/20 text-rose-300' },
  educativo: { label: 'Educativo', color: 'bg-amber-500/20 text-amber-300' },
};

export default function PostCard({ variant, day }) {
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [body, setBody] = useState(variant.body);
  const tone = variant.tone || 'casual';
  const toneInfo = toneLabels[tone] || toneLabels.casual;

  const copy = async () => {
    const fullText = `${body}\n\n${(variant.hashtags || []).join(' ')}`;
    await navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={`card p-5 border ${toneStyles[tone] || toneStyles.casual}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {day && (
            <span className="text-xs font-bold text-white bg-ink-700 px-2 py-1 rounded">
              {day}
            </span>
          )}
          <span className={`text-xs font-semibold px-2 py-1 rounded ${toneInfo.color}`}>
            {toneInfo.label}
          </span>
          {variant.theme && (
            <span className="text-xs text-gray-400">· {variant.theme}</span>
          )}
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setEditing(!editing)}
            className="text-xs px-2 py-1 rounded text-gray-400 hover:text-white hover:bg-ink-700 transition"
          >
            {editing ? 'Listo' : 'Editar'}
          </button>
          <button
            type="button"
            onClick={copy}
            className="text-xs px-2 py-1 rounded text-gray-400 hover:text-white hover:bg-ink-700 transition"
          >
            {copied ? '✓ Copiado' : 'Copiar'}
          </button>
        </div>
      </div>

      {variant.hook && (
        <div className="text-white font-semibold mb-2 text-sm leading-snug">
          {variant.hook}
        </div>
      )}

      {editing ? (
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full bg-ink-800 border border-ink-700 rounded-lg p-3 text-sm text-gray-200 min-h-[120px] focus:outline-none focus:border-accent"
        />
      ) : (
        <div className="text-sm text-gray-200 whitespace-pre-wrap leading-relaxed">
          {body}
        </div>
      )}

      {variant.hashtags && variant.hashtags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1">
          {variant.hashtags.map((h, i) => (
            <span key={i} className="text-xs text-accent-soft">
              {h}
            </span>
          ))}
        </div>
      )}

      {variant.visual && (
        <div className="mt-4 pt-3 border-t border-ink-700">
          <div className="text-xs font-semibold text-gray-400 mb-1">📸 Idea visual</div>
          <div className="text-xs text-gray-300 leading-relaxed">{variant.visual}</div>
        </div>
      )}
    </div>
  );
}
