import { useState, type ReactNode } from 'react';
import { Menu, Bell, ChevronDown } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const initials = (user?.user_metadata?.full_name as string | undefined)
    ?.split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() ?? user?.email?.[0].toUpperCase() ?? 'U';

  return (
    <div className="flex min-h-screen">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0">
        <header className="glass sticky top-0 z-30 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 !rounded-none !border-x-0 !border-t-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-ink"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-semibold text-ink">{title}</h1>
              {subtitle && <p className="text-sm text-slate hidden sm:block">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              className="relative p-2 rounded-full text-slate hover:bg-ink/5 hover:text-ink transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-teal" />
            </button>

            <div className="group relative">
              <button className="flex items-center gap-2 rounded-full p-1 pr-2 hover:bg-ink/5 transition-colors">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white">
                  {initials}
                </span>
                <ChevronDown className="h-4 w-4 text-slate hidden sm:block" />
              </button>
              <div className="absolute right-0 top-full mt-2 w-44 glass rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-40">
                <Link to="/profile" className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-white/60">
                  Profile
                </Link>
                <Link to="/settings" className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-white/60">
                  Settings
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-7xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
