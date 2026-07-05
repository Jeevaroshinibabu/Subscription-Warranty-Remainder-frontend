const styles = {
  active: 'bg-[var(--color-mint)]/15 text-[var(--color-mint)]',
  paused: 'bg-[var(--color-amber)]/15 text-[var(--color-amber)]',
  cancelled: 'bg-black/5 text-[var(--color-muted)]',
  expired: 'bg-[var(--color-coral)]/15 text-[var(--color-coral)]',
  claimed: 'bg-[var(--color-violet)]/15 text-[var(--color-violet)]',
};

export default function StatusBadge({ status }) {
  const cls = styles[status] || styles.active;
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${cls}`}>
      {status}
    </span>
  );
}
