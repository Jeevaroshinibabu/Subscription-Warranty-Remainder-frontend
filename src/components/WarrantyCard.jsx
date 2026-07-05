import { Pencil, Trash2, ShieldCheck } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate, daysUntil, relativeDaysLabel } from '../utils/format';

export default function WarrantyCard({ warranty, onEdit, onDelete, onClick }) {
  const days = daysUntil(warranty.warrantyExpiryDate);
  const isSoon = days !== null && days <= 30 && days >= 0 && warranty.status === 'active';

  return (
    <div
      onClick={() => onClick?.(warranty)}
      className="ticket-edge bg-white rounded-[var(--radius-card)] shadow-sm hover:shadow-md transition-shadow p-5 cursor-pointer relative overflow-hidden"
    >
      {isSoon && (
        <span className="absolute top-0 right-0 bg-[var(--color-amber)] text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
          EXPIRES SOON
        </span>
      )}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0"
            style={{ backgroundColor: `${warranty.category?.color || '#2DD4BF'}1A` }}
          >
            {warranty.category?.icon || <ShieldCheck size={20} className="text-[var(--color-mint)]" />}
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-bold truncate">{warranty.productName}</h4>
            <p className="text-xs text-[var(--color-muted)] truncate">{warranty.brand || warranty.seller || '—'}</p>
          </div>
        </div>
        <StatusBadge status={warranty.status} />
      </div>

      <div className="border-t border-dashed border-black/10 my-4" />

      <div className="flex items-end justify-between">
        <div>
          {warranty.purchasePrice ? (
            <p className="font-display font-bold text-2xl">{formatCurrency(warranty.purchasePrice)}</p>
          ) : (
            <p className="font-display font-bold text-lg text-[var(--color-muted)]">—</p>
          )}
          <p className="text-xs text-[var(--color-muted)]">{warranty.warrantyDurationMonths} mo warranty</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[var(--color-muted)]">Expires</p>
          <p className="text-sm font-medium">{formatDate(warranty.warrantyExpiryDate)}</p>
          {warranty.status === 'active' && (
            <p className="text-xs font-semibold text-[var(--color-coral)]">{relativeDaysLabel(days)}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(warranty); }}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg hover:bg-[var(--color-paper-dim)] transition-colors"
        >
          <Pencil size={13} /> Edit
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(warranty); }}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </div>
  );
}
