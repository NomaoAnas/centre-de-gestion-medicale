import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/services', label: 'Fonctionnalités' },
  { to: '/about', label: 'Architecture' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <Link to="/" aria-label="Accueil" className="mr-auto">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative px-3 py-2 text-[14.5px] font-bold text-muted-foreground hover:text-foreground',
                  isActive && 'text-foreground after:absolute after:inset-x-3 after:-bottom-[13px] after:h-[3px] after:bg-primary',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Link
            to="/login"
            className="inline-flex h-9 items-center rounded-md bg-ink px-4 text-sm font-bold text-white hover:bg-ink/90 dark:bg-primary dark:text-primary-foreground"
          >
            Se connecter
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="border-t bg-card px-5 pb-5 pt-2 md:hidden" aria-label="Navigation mobile">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn('block border-b py-3 text-base font-bold', isActive ? 'text-foreground' : 'text-muted-foreground')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="mt-4 flex items-center gap-3">
            <Link to="/login" onClick={() => setOpen(false)} className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-ink text-sm font-bold text-white dark:bg-primary dark:text-primary-foreground">
              Se connecter
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
