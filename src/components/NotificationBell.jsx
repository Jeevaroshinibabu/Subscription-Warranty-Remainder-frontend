import { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { getUpcomingReminders } from '../services/miscService';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [reminders, setReminders] = useState([]);
  const ref = useRef(null);

  useEffect(() => {
    getUpcomingReminders()
      .then((data) => setReminders(data.reminders || []))
      .catch(() => setReminders([]));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const count = reminders.length;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
        aria-label="Notifications"
      >
        <Bell size={18} className="text-[var(--color-ink)]" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--color-coral)] text-white text-[10px] font-bold flex items-center justify-center">
            {count > 9 ? '9+' : count}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-black/5 p-3 z-50">
          <p className="font-display font-semibold text-sm px-2 pb-2">Upcoming reminders</p>
          {reminders.length === 0 ? (
            <p className="text-sm text-[var(--color-muted)] px-2 py-4 text-center">
              Nothing due soon. You're on top of things.
            </p>
          ) : (
            <ul className="flex flex-col gap-1 max-h-72 overflow-y-auto">
              {reminders.map((r) => (
                <li key={r._id} className="px-2 py-2 rounded-xl hover:bg-[var(--color-paper-dim)] text-sm">
                  <p className="font-medium">{r.ownerName}</p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {r.ownerType === 'Subscription' ? 'Renews' : 'Warranty expires'} on{' '}
                    {new Date(r.remindAt).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
