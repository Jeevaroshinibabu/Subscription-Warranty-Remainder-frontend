import { NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  LayoutDashboard, Repeat, ShieldCheck, Bell, LogOut, Menu, X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUpcomingReminders } from '../services/miscService';
import NotificationBell from './NotificationBell';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/subscriptions', label: 'Subscriptions', icon: Repeat },
  { to: '/warranties', label: 'Warranties', icon: ShieldCheck },
];

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[var(--color-paper-dim)] flex">
      {/* Sidebar - desktop */}
      <aside className="hidden md:flex md:flex-col w-64 bg-[var(--color-ink)] text-white px-5 py-7 shrink-0">
        <Brand />
        <nav className="mt-10 flex flex-col gap-1.5">
          {navItems.map((item) => (
            <NavItem key={item.to} {...item} />
          ))}
        </nav>
        <div className="mt-auto pt-6 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2">
            <Avatar name={user?.name} />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <p className="text-xs text-white/50 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-2 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-white/70 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-[var(--color-ink)] text-white flex items-center justify-between px-4 py-3">
        <Brand compact />
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileOpen(false)}>
          <div
            className="absolute left-0 top-0 h-full w-72 bg-[var(--color-ink)] text-white px-5 py-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <Brand compact />
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <NavItem key={item.to} {...item} onClick={() => setMobileOpen(false)} />
              ))}
            </nav>
            <button
              onClick={handleLogout}
              className="mt-8 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-white/70 hover:bg-white/10"
            >
              <LogOut size={16} /> Log out
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex items-center justify-end gap-4 px-8 py-5">
          <NotificationBell />
        </header>
        <main className="flex-1 px-4 md:px-8 pb-10 pt-20 md:pt-0">{children}</main>
      </div>
    </div>
  );
}

function Brand({ compact }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center font-display font-bold text-white shrink-0">
        P
      </div>
      {!compact && (
        <span className="font-display font-bold text-lg">Pocket Patrol</span>
      )}
      {compact && <span className="font-display font-bold text-base">Pocket Patrol</span>}
    </div>
  );
}

function NavItem({ to, label, icon: Icon, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
          isActive
            ? 'bg-white/15 text-white'
            : 'text-white/60 hover:bg-white/10 hover:text-white'
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

function Avatar({ name }) {
  const initial = name ? name.charAt(0).toUpperCase() : '?';
  return (
    <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-sm font-bold shrink-0">
      {initial}
    </div>
  );
}
