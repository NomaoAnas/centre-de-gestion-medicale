import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '@/components/site/PublicLayout';
import { ZoneMark } from '@/components/site/ZoneMark';
import { ZONES, zoneBg, type ZoneKey } from '@/lib/zones';
import { DEMO_ACCOUNTS } from '@/lib/demo';
import { SERVICES } from '@/lib/services';
import { cn } from '@/lib/utils';

const arrows: Record<ZoneKey, typeof ArrowLeft> = {
  a: ArrowLeft,
  b: ArrowUp,
  c: ArrowRight,
  d: ArrowDown,
  e: ArrowUpRight,
};

const journey: { zone: ZoneKey; title: string; text: string }[] = [
  { zone: 'a', title: 'Arrivée', text: "La réceptionniste enregistre le patient et lui donne un rendez-vous avec un médecin de la bonne spécialité." },
  { zone: 'b', title: 'Consultation', text: "Le médecin retrouve le motif et l'historique, puis complète le dossier médical." },
  { zone: 'c', title: 'Pharmacie', text: 'La pharmacie tient l’inventaire et repère les médicaments sous le seuil de stock.' },
  { zone: 'd', title: 'Paiement', text: 'La caisse émet la facture et suit ce qui reste à encaisser.' },
  { zone: 'e', title: 'Suivi', text: "La direction gère les médecins et les comptes, et voit l'activité du centre." },
];

export default function Index() {
  return (
    <PublicLayout>
      {/* Ouverture : le plan du centre */}
      <section className="border-b bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div className="max-w-xl">
            <h1 className="text-[40px] leading-[1.05] sm:text-[52px]">
              De l'accueil à la caisse, un seul dossier patient.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              L'accueil, les médecins, la pharmacie et la caisse travaillent sur les mêmes patients. Ici, chacun a son espace, et une information saisie une fois suit le patient partout.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-[15px] font-bold text-primary-foreground hover:bg-primary/90"
              >
                Ouvrir la démonstration
              </Link>
              <Link
                to="/services"
                className="inline-flex h-12 items-center rounded-md border border-input bg-card px-6 text-[15px] font-bold hover:bg-muted"
              >
                Voir les fonctionnalités
              </Link>
            </div>
          </div>

          <nav aria-label="Plan du centre" className="overflow-hidden rounded-lg bg-ink text-white shadow-[0_1px_0_hsl(var(--border))] dark:bg-black/40 dark:ring-1 dark:ring-border">
            <p className="border-b border-white/10 px-6 py-4 text-sm text-white/60">Plan du centre</p>
            <ul>
              {ZONES.map((z) => {
                const Arrow = arrows[z.key];
                return (
                  <li key={z.key} className="border-b border-white/10 last:border-0">
                    <Link
                      to={`/services#zone-${z.key}`}
                      className="group flex items-center gap-5 px-6 py-[18px] hover:bg-white/[0.04] focus-visible:bg-white/[0.06]"
                    >
                      <ZoneMark zone={z.key} size="lg" className="dark:text-white" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[19px] font-bold leading-tight">{z.name}</span>
                        <span className="mt-1 block text-sm leading-snug text-white/60">{z.summary}</span>
                      </span>
                      <Arrow className="h-7 w-7 shrink-0 text-white/80 transition-transform group-hover:scale-110" strokeWidth={2.25} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      {/* Parcours d'un patient : la ligne au sol */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl">Le parcours d'un patient</h2>
          <p className="mt-3 text-muted-foreground">
            Dans un hôpital, une ligne de couleur au sol mène d'un service à l'autre. L'application suit le même chemin.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
          {journey.map((step, i) => (
            <li key={step.zone} className="relative">
              <div className="flex items-center gap-3 md:block">
                <span className={cn('hidden h-1.5 w-full rounded-full md:block', zoneBg[step.zone])} aria-hidden />
                <span className="flex items-center gap-3 md:mt-5">
                  <ZoneMark zone={step.zone} />
                  <span className="text-sm font-bold text-muted-foreground tabular">Étape {i + 1}</span>
                </span>
              </div>
              <h3 className="mt-3 text-lg">{step.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Architecture */}
      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl">Un service par domaine</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Patients, consultations, dossiers, pharmacie, facturation : chaque domaine est un service séparé, avec sa propre base de données. Ils communiquent en SOAP ou en REST, et chacun est écrit dans le langage qui lui convient.
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-1.5 font-bold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
              Lire l'architecture
            </Link>
          </div>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/60 text-[12.5px] text-muted-foreground">
                <tr>
                  <th className="px-4 py-2.5 font-bold">Service</th>
                  <th className="px-4 py-2.5 font-bold">Technologies</th>
                  <th className="px-4 py-2.5 font-bold">Protocole</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.map((s) => (
                  <tr key={s.name} className="border-t">
                    <td className="px-4 py-2.5 font-bold">{s.name}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{s.tech}</td>
                    <td className="px-4 py-2.5">
                      <span className="rounded-sm bg-muted px-1.5 py-0.5 text-xs font-bold">{s.protocol}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Démonstration */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl">Entrer par un métier</h2>
            <p className="mt-3 text-muted-foreground">
              Six comptes de démonstration, un par rôle. Les données sont fictives et rien n'est enregistré.
            </p>
          </div>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_ACCOUNTS.map((acc) => (
            <li key={acc.email} className="bg-card">
              <Link to={`/login?compte=${encodeURIComponent(acc.email)}`} className="group flex h-full items-start gap-4 p-5 hover:bg-muted/40">
                {acc.zone ? (
                  <ZoneMark zone={acc.zone} />
                ) : (
                  <span aria-hidden className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] border-2 border-foreground text-sm font-bold">P</span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">{acc.role}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted-foreground">{acc.does}</span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PublicLayout>
  );
}
