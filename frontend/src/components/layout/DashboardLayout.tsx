import { ReactNode, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  CalendarCheck,
  FileText,
  Globe,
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
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Logo } from '@/components/Logo';
import { Initials } from '@/components/dashboard/PageParts';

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
  { label: 'Mes rendez-vous', icon: CalendarCheck, href: '/dashboard/my-appointments', roles: ['patient'] },
  { label: 'Mon dossier médical', icon: FileText, href: '/dashboard/medical-records/me', roles: ['patient'] },
  { label: 'Mes factures', icon: Receipt, href: '/dashboard/my-invoices', roles: ['patient'] },
  { label: 'Médecins', icon: Stethoscope, href: '/dashboard/doctors', roles: ['director'] },
  { label: 'Utilisateurs', icon: UserCog, href: '/dashboard/users', roles: ['director'] },
  { label: 'Pharmacie', icon: Pill, href: '/dashboard/pharmacy', roles: ['pharmacist'] },
  { label: 'Facturation', icon: Receipt, href: '/dashboard/invoices', roles: ['cashier'] },
];

function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout, getRoleLabel } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const filteredNavItems = navItems.filter((item) => user && item.roles.includes(user.role));
  const today = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="flex min-h-screen bg-background">
      {/* Barre latérale */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Navigation de l’espace"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Link to="/dashboard" onClick={() => setSidebarOpen(false)} aria-label="Tableau de bord">
              <Logo size="sm" nameClassName="text-sm" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
              aria-label="Fermer le menu"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            <p className="px-3 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Menu</p>
            {filteredNavItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )
                }
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="space-y-1 border-t border-border p-3">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Globe className="h-4 w-4" />
              Site public
            </Link>
            {user && (
              <div className="flex items-center gap-3 rounded-lg px-3 py-2">
                <Initials prenom={user.prenom} nom={user.nom} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {user.prenom} {user.nom}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{getRoleLabel(user.role)}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  aria-label="Se déconnecter"
                  title="Se déconnecter"
                  className="text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden />
      )}

      {/* Contenu */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 lg:px-8">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <p className="flex-1 truncate text-sm text-muted-foreground first-letter:uppercase">{today}</p>
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export { DashboardLayout };
export default DashboardLayout;
