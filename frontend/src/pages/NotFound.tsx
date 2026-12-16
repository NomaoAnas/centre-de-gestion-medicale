import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/components/site/PublicLayout';

const NotFound = () => {
  return (
    <PublicLayout>
      <section className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
        <p className="eyebrow mb-3">Erreur 404</p>
        <h1 className="text-3xl font-bold md:text-4xl">Cette page n’existe pas</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Le lien est peut-être erroné, ou la page a été déplacée.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link to="/">Retour à l’accueil</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/login">Se connecter</Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
};

export default NotFound;
