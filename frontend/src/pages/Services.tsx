import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/site/PublicLayout';
import { ZoneMark } from '@/components/site/ZoneMark';
import { ZONES, zoneBg, type ZoneKey } from '@/lib/zones';
import { cn } from '@/lib/utils';

const details: Record<ZoneKey, { who: string; items: string[] }> = {
  a: {
    who: 'Réceptionniste',
    items: [
      'Fiche patient : CIN, coordonnées, ville, groupe sanguin.',
      'Recherche par CIN, nom ou prénom.',
      'Prise de rendez-vous en filtrant les médecins par spécialité.',
      'Modification, clôture ou annulation d’un rendez-vous.',
    ],
  },
  b: {
    who: 'Médecin',
    items: [
      'Planning du jour et rendez-vous à venir, limités à ses patients.',
      'Notes de consultation sur chaque rendez-vous.',
      'Historique médical par patient : consultations, examens, traitements.',
      'Ajout d’une entrée au dossier.',
    ],
  },
  c: {
    who: 'Pharmacien',
    items: [
      'Inventaire des médicaments avec leur référence.',
      'Mise à jour des quantités en stock.',
      'Signalement des stocks faibles et des ruptures.',
    ],
  },
  d: {
    who: 'Caissier',
    items: [
      'Création et modification des factures.',
      'Enregistrement des paiements.',
      'Total encaissé et montant restant à encaisser.',
    ],
  },
  e: {
    who: 'Direction',
    items: [
      'Médecins : spécialité, contact, jours de consultation.',
      'Comptes utilisateurs et rôles.',
      'Vue d’ensemble : médecins, patients, rendez-vous, encaissements.',
    ],
  },
};

export default function Services() {
  return (
    <PublicLayout>
      <section className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h1 className="text-[40px] leading-tight">Fonctionnalités</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Chaque zone du centre a son espace. On n'y voit que ce dont son métier a besoin.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-6">
        {ZONES.map((z) => (
          <section key={z.key} id={`zone-${z.key}`} className="scroll-mt-24 border-b py-12 last:border-0">
            <div className="grid gap-8 md:grid-cols-[minmax(240px,0.8fr)_1.2fr]">
              <div>
                <div className="flex items-center gap-4">
                  <ZoneMark zone={z.key} size="lg" />
                  <div>
                    <h2 className="text-2xl leading-tight">{z.name}</h2>
                    <p className="text-sm text-muted-foreground">Espace {details[z.key].who.toLowerCase()}</p>
                  </div>
                </div>
                <span className={cn('mt-6 block h-1 w-16 rounded-full', zoneBg[z.key])} aria-hidden />
              </div>
              <ul className="space-y-3">
                {details[z.key].items.map((item) => (
                  <li key={item} className="flex gap-3 text-[16px] leading-relaxed">
                    <span className={cn('mt-[9px] h-2 w-2 shrink-0 rounded-[1px]', zoneBg[z.key])} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className="border-t py-12">
          <div className="grid gap-8 md:grid-cols-[minmax(240px,0.8fr)_1.2fr]">
            <div className="flex items-center gap-4">
              <span aria-hidden className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border-2 border-foreground text-xl font-bold">P</span>
              <div>
                <h2 className="text-2xl leading-tight">Espace patient</h2>
                <p className="text-sm text-muted-foreground">Le patient passe par toutes les zones</p>
              </div>
            </div>
            <ul className="space-y-3">
              {['Ses rendez-vous à venir et passés.', 'Son dossier médical.', 'Ses factures et ce qui reste à régler.'].map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-relaxed">
                  <span className="mt-[9px] h-2 w-2 shrink-0 rounded-[1px] bg-foreground" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="border-t bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-12">
          <p className="text-xl font-bold">Voir chaque espace avec un compte de démonstration.</p>
          <Link to="/login" className="inline-flex h-11 items-center rounded-md bg-primary px-5 font-bold text-primary-foreground hover:bg-primary/90">
            Ouvrir la démonstration
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
}
