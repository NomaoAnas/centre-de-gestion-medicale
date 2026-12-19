import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/site/PublicLayout';

export default function NotFound() {
  return (
    <PublicLayout>
      <section className="mx-auto flex max-w-6xl flex-col items-start px-5 py-24">
        <span className="inline-flex h-14 min-w-14 items-center justify-center rounded-[3px] bg-ink px-3 text-2xl font-bold text-white dark:bg-muted dark:text-foreground">404</span>
        <h1 className="mt-6 text-4xl">Cette page n'existe pas.</h1>
        <p className="mt-3 max-w-lg text-lg text-muted-foreground">L'adresse est peut-être mal saisie, ou la page a été déplacée.</p>
        <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-md bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90">
          Retour à l'accueil
        </Link>
      </section>
    </PublicLayout>
  );
}
