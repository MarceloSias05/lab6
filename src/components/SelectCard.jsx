export default function SelectCard({ active, icon, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left p-4 rounded-xl border transition-all duration-150 ${
        active
          ? 'border-accent bg-accent/10 shadow-lg shadow-accent/10'
          : 'border-ink-700 bg-ink-900 hover:border-ink-600 hover:bg-ink-800'
      }`}
    >
      {icon && <div className="text-2xl mb-2">{icon}</div>}
      <div className="font-semibold text-white text-sm">{title}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1 leading-snug">{subtitle}</div>}
    </button>
  );
}
