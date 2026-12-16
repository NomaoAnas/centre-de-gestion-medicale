import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { CONTACT } from '@/data/contact';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="sm" nameClassName="text-base" className="mb-4" />
            <p className="text-sm text-muted-foreground">
              Rendez-vous, dossiers médicaux, pharmacie et facturation dans une seule application.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold">Plateforme</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/services" className="hover:text-foreground">Fonctionnalités</Link></li>
              <li><Link to="/about" className="hover:text-foreground">À propos</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/login" className="hover:text-foreground">Se connecter</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold">Espaces</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Réception et médecins</li>
              <li>Patients</li>
              <li>Pharmacie et caisse</li>
              <li>Direction</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold">Contact</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href={`tel:${CONTACT.phoneHref}`} className="hover:text-foreground">{CONTACT.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-foreground break-all">{CONTACT.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                {CONTACT.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Centre de Gestion Médicale</p>
          <p>Version de démonstration · données fictives</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
