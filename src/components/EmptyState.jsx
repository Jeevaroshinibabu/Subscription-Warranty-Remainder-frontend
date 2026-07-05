export default function EmptyState({ icon: Icon, title, subtitle, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4 opacity-90">
        {Icon && <Icon size={28} className="text-white" />}
      </div>
      <h3 className="font-display font-bold text-lg mb-1">{title}</h3>
      <p className="text-[var(--color-muted)] max-w-sm mb-6">{subtitle}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className="gradient-primary text-white font-semibold rounded-xl px-5 py-2.5 hover:opacity-90 transition-opacity"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
