import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { ZONES } from '@/lib/zones';
import { ZoneMark } from '@/components/site/ZoneMark';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Application de gestion d'un centre médical, construite en architecture orientée services. Données de démonstration fictives.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold">Plan du centre</p>
          <ul className="mt-3 space-y-2">
            {ZONES.map((z) => (
              <li key={z.key} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <ZoneMark zone={z.key} size="sm" />
                {z.name}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold">Le projet</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/services" className="hover:text-foreground">Fonctionnalités</Link></li>
            <li><Link to="/about" className="hover:text-foreground">Architecture</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/login" className="hover:text-foreground">Espace de démonstration</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-5 py-5 text-[13px] text-muted-foreground">
          Projet universitaire, Faculté des Sciences de Monastir, 2025.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
