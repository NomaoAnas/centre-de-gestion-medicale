import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Loader2, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useToast } from '@/hooks/use-toast';
import { mockUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';
import stethoscopeImage from '@/assets/stethoscope.webp';

const roleLabels: Record<string, string> = {
  receptionist: 'Réception',
  doctor: 'Médecin',
  patient: 'Patient',
  pharmacist: 'Pharmacie',
  cashier: 'Caisse',
  director: 'Direction',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const success = await login(email.trim().toLowerCase(), password);
      if (success) {
        toast({ title: 'Connexion réussie', description: 'Bienvenue sur votre espace.', duration: 2000 });
        navigate('/dashboard');
      } else {
        setError("Aucun compte ne correspond à cet identifiant. Choisissez l'un des comptes de démonstration ci-dessous.");
      }
    } catch {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const fillDemoAccount = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('demo');
    setError(null);
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      {/* Formulaire */}
      <div className="flex flex-col">
        <header className="flex h-16 items-center justify-between px-4 sm:px-8">
          <Link to="/" aria-label="Retour à l'accueil">
            <Logo size="sm" nameClassName="text-base" />
          </Link>
          <ThemeToggle />
        </header>

        <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Retour au site
            </Link>
            <h1 className="text-3xl font-bold">Connexion</h1>
            <p className="mt-2 text-muted-foreground">Accédez à l’espace de votre métier.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="space-y-2">
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  placeholder="nom@clinique.tn"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={error ? true : undefined}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Mot de passe oublié ? Adressez-vous à la direction du centre.
                </p>
              </div>

              {error && (
                <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button type="submit" size="lg" className="w-full" disabled={isLoading || !email}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
                {isLoading ? 'Connexion…' : 'Se connecter'}
              </Button>
            </form>

            {/* Comptes de démonstration */}
            <div className="mt-10 rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-semibold">Comptes de démonstration</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Cliquez sur un compte pour remplir le formulaire. N’importe quel mot de passe est accepté.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {mockUsers.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => fillDemoAccount(u.email)}
                    className={cn(
                      'rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      email === u.email ? 'border-primary bg-accent' : 'border-border',
                    )}
                  >
                    <span className="block font-medium">{roleLabels[u.role]}</span>
                    <span className="block truncate text-xs text-muted-foreground">{u.prenom} {u.nom}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Visuel */}
      <aside className="relative hidden overflow-hidden border-l border-border bg-muted lg:block">
        <img src={stethoscopeImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-10 text-white">
          <p className="max-w-md text-2xl font-semibold leading-snug">
            Un seul dossier patient, partagé entre l’accueil, les médecins, la pharmacie et la caisse.
          </p>
        </div>
      </aside>
    </div>
  );
}
