import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Logo } from '@/components/Logo';
import { ZoneMark } from '@/components/site/ZoneMark';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { DEMO_ACCOUNTS } from '@/lib/demo';

export default function Login() {
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get('compte') ?? '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const enter = async (address: string) => {
    setError('');
    setLoading(address);
    const ok = await login(address, password || 'demo');
    setLoading(null);
    if (ok) {
      navigate('/dashboard');
    } else {
      setError("Aucun compte ne correspond à cette adresse. Utilisez l'un des comptes de démonstration.");
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(420px,0.9fr)_1.1fr]">
      {/* Entrée par métier */}
      <aside className="flex flex-col bg-ink px-6 py-8 text-white sm:px-10 dark:bg-black/50">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Retour au site" className="text-white">
            <Logo />
          </Link>
        </div>

        <div className="my-auto py-10">
          <h1 className="text-[28px] leading-tight">Entrer par un métier</h1>
          <p className="mt-2 max-w-sm text-[15px] text-white/60">
            Un compte de démonstration par rôle. Les données sont fictives.
          </p>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {DEMO_ACCOUNTS.map((acc) => (
              <li key={acc.email}>
                <button
                  type="button"
                  onClick={() => enter(acc.email)}
                  disabled={loading !== null}
                  className="group flex w-full items-center gap-4 py-3.5 text-left hover:bg-white/[0.04] focus-visible:bg-white/[0.06] disabled:opacity-60"
                >
                  {acc.zone ? (
                    <ZoneMark zone={acc.zone} className="dark:text-white" />
                  ) : (
                    <span aria-hidden className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border-2 border-white/80 text-sm font-bold">P</span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{acc.role}</span>
                    <span className="block text-sm text-white/55">{acc.name}</span>
                  </span>
                  {loading === acc.email ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="h-4 w-4 text-white/40 group-hover:text-white" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
          <ArrowLeft className="h-4 w-4" />
          Retour au site
        </Link>
      </aside>

      {/* Formulaire */}
      <main className="relative flex items-center justify-center px-6 py-14">
        <ThemeToggle className="absolute right-5 top-5" />
        <div className="w-full max-w-sm">
          <h2 className="text-[28px] leading-tight">Connexion</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">Avec l'adresse de votre compte.</p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              enter(email.trim());
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">Adresse e-mail</Label>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom@clinique.tn"
                className="h-11"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 pr-11"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                  className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="text-[13px] text-muted-foreground">En démonstration, le mot de passe n'est pas vérifié.</p>
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-bad-soft px-3 py-2.5 text-sm text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={loading !== null}>
              {loading === email.trim() ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Se connecter
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
