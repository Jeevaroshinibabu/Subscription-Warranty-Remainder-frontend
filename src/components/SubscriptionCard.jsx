import { Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate, daysUntil, relativeDaysLabel, billingCycleLabels } from '../utils/format';

export default function SubscriptionCard({ sub, onEdit, onDelete, onClick }) {
  const days = daysUntil(sub.nextRenewalDate);
  const isSoon = days !== null && days <= 7 && days >= 0 && sub.status === 'active';

  return (
    <div
      onClick={() => onClick?.(sub)}
      className="ticket-edge bg-white rounded-[var(--radius-card)] shadow-sm hover:shadow-md transition-shadow p-5 cursor-pointer relative overflow-hidden"
    >
      {isSoon && (
        <span className="absolute top-0 right-0 bg-[var(--color-amber)] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
          RENEWS SOON
        </span>
      )}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0"
            style={{ backgroundColor: `${sub.category?.color || '#7C3AED'}1A` }}
          >
            {sub.category?.icon || '💳'}
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-bold truncate">{sub.name}</h4>
            <p className="text-xs text-[var(--color-muted)] truncate">{sub.vendor || sub.planName || '—'}</p>
          </div>
        </div>
        <StatusBadge status={sub.status} />
      </div>

      <div className="border-t border-dashed border-black/10 my-4" />

      <div className="flex items-end justify-between">
        <div>
          <p className="font-display font-bold text-2xl">{formatCurrency(sub.cost, sub.currency)}</p>
          <p className="text-xs text-[var(--color-muted)]">{billingCycleLabels[sub.billingCycle]}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--color-muted)]">Next renewal</p>
          <p className="text-sm font-medium">{formatDate(sub.nextRenewalDate)}</p>
          {sub.status === 'active' && (
            <p className="text-xs font-semibold text-[var(--color-coral)]">{relativeDaysLabel(days)}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(sub); }}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg hover:bg-[var(--color-paper-dim)] transition-colors"
        >
          <Pencil size={13} /> Edit
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(sub); }}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
}
