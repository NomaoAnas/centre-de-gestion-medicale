import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CalendarClock,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Pill,
  Receipt,
  Stethoscope,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Logo } from '@/components/Logo';
import { ZoneMark } from '@/components/site/ZoneMark';
import { ROLE_ZONE, zoneBg, zoneOf } from '@/lib/zones';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types';

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Tableau de bord', icon: LayoutDashboard, href: '/dashboard', roles: ['receptionist', 'patient', 'doctor', 'director', 'pharmacist', 'cashier'] },
  { label: 'Patients', icon: Users, href: '/dashboard/patients', roles: ['receptionist', 'doctor', 'director'] },
  { label: 'Rendez-vous', icon: Calendar, href: '/dashboard/appointments', roles: ['receptionist', 'doctor'] },
  { label: 'Dossiers médicaux', icon: FileText, href: '/dashboard/medical-records', roles: ['doctor'] },
  { label: 'Mes rendez-vous', icon: CalendarClock, href: '/dashboard/my-appointments', roles: ['patient'] },
  { label: 'Mon dossier médical', icon: FileText, href: '/dashboard/medical-records/me', roles: ['patient'] },
  { label: 'Mes factures', icon: Receipt, href: '/dashboard/my-invoices', roles: ['patient'] },
  { label: 'Médecins', icon: Stethoscope, href: '/dashboard/doctors', roles: ['director'] },
  { label: 'Utilisateurs', icon: UserCog, href: '/dashboard/users', roles: ['director'] },
  { label: 'Pharmacie', icon: Pill, href: '/dashboard/pharmacy', roles: ['pharmacist'] },
  { label: 'Facturation', icon: Receipt, href: '/dashboard/invoices', roles: ['cashier'] },
];

const today = () => {
  const s = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
};

function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout, getRoleLabel } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);

  const items = navItems.filter((item) => user && item.roles.includes(user.role));
  const zoneKey = user ? ROLE_ZONE[user.role] : null;
  const zone = zoneKey ? zoneOf(zoneKey) : null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col bg-[hsl(var(--sidebar-background))] text-[hsl(var(--sidebar-foreground))] transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Navigation de l'espace"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link to="/" aria-label="Retour au site" className="text-white">
            <Logo />
          </Link>
          <button type="button" className="rounded p-1.5 hover:bg-white/10 lg:hidden" onClick={() => setOpen(false)} aria-label="Fermer le menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Plaque de zone : où l'on se trouve */}
        <div className="mx-3 mb-2 mt-1 flex items-center gap-3 rounded-md bg-white/[0.05] px-3 py-3">
          {zone && zoneKey ? (
            <ZoneMark zone={zoneKey} size="lg" className="dark:text-white" />
          ) : (
            <span aria-hidden className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border-2 border-white/80 text-xl font-bold text-white">P</span>
          )}
          <div className="min-w-0">
            <p className="text-[12.5px] text-white/50">{zone ? `Zone ${zone.letter}` : 'Espace'}</p>
            <p className="font-bold leading-tight text-white">{zone ? zone.name : 'Patient'}</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <ul className="space-y-0.5">
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  end
                  className={({ isActive }) =>
                    cn(
                      'relative flex items-center gap-3 rounded-md px-3 py-2.5 text-[14.5px] font-bold transition-colors',
                      isActive ? 'bg-white/[0.09] text-white' : 'text-white/65 hover:bg-white/[0.05] hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span className={cn('absolute -left-3 top-1.5 bottom-1.5 w-[3px] rounded-r', zoneKey ? zoneBg[zoneKey] : 'bg-white')} aria-hidden />
                      )}
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {item.label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {user && (
          <div className="border-t border-white/10 p-3">
            <div className="flex items-center gap-3 px-2 py-2">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[13px] font-bold text-white">
                {user.prenom[0]}
                {user.nom[0]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">
                  {user.role === 'doctor' ? 'Dr ' : ''}
                  {user.prenom} {user.nom}
                </p>
                <p className="truncate text-[12.5px] text-white/50">{getRoleLabel(user.role)}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md p-2 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Se déconnecter"
                title="Se déconnecter"
              >
                <LogOut className="h-[18px] w-[18px]" />
              </button>
            </div>
          </div>
        )}
      </aside>

      {open && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden />}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-card/95 px-4 backdrop-blur lg:px-8">
          <button type="button" className="rounded-md p-2 hover:bg-muted lg:hidden" onClick={() => setOpen(true)} aria-label="Ouvrir le menu">
            <Menu className="h-5 w-5" />
          </button>
          <p className="flex-1 truncate text-sm text-muted-foreground tabular">{today()}</p>
          <span className="hidden rounded-sm bg-warn-soft px-2 py-0.5 text-xs font-bold text-warn sm:inline">Démonstration</span>
          <ThemeToggle />
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1200px]">{children}</div>
        </main>
      </div>
    </div>
  );
}

export { DashboardLayout };
export default DashboardLayout;
