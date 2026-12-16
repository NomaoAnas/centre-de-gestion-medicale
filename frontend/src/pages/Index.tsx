import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  ConciergeBell,
  FileText,
  Pill,
  Receipt,
  Stethoscope,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PublicLayout, SectionHeading } from '@/components/site/PublicLayout';
import { SPECIALTIES } from '@/types';

import heroImage from '@/assets/hero-stethoscope-telephone.webp';
import consultationImage from '@/assets/cabinet-consultation.webp';
import tensionImage from '@/assets/prise-de-tension.webp';
import gelulesImage from '@/assets/gelules.webp';

const roleSpaces = [
  { icon: ConciergeBell, title: 'Réception', description: 'Enregistre les patients et organise les rendez-vous.' },
  { icon: Stethoscope, title: 'Médecin', description: 'Suit ses consultations et tient les dossiers médicaux.' },
  { icon: User, title: 'Patient', description: 'Retrouve ses rendez-vous, son dossier et ses factures.' },
  { icon: Pill, title: 'Pharmacie', description: 'Gère le stock de médicaments et les alertes.' },
  { icon: Receipt, title: 'Caisse', description: 'Émet les factures et enregistre les paiements.' },
  { icon: BarChart3, title: 'Direction', description: "Supervise les médecins, les comptes et l'activité." },
];

const modules = [
  {
    eyebrow: 'Accueil et rendez-vous',
    title: 'Un planning partagé entre la réception et les médecins',
    image: consultationImage,
    alt: 'Cabinet de consultation lumineux avec bureau et écran',
    points: [
      'Fiche patient créée une seule fois à l’accueil',
      'Rendez-vous par médecin et par spécialité',
      'Statut suivi : prévu, terminé ou annulé',
    ],
  },
  {
    eyebrow: 'Dossier médical',
    title: 'L’historique du patient au moment de la consultation',
    image: tensionImage,
    alt: 'Prise de tension artérielle avec un tensiomètre électronique',
    points: [
      'Consultations, examens et traitements au même endroit',
      'Notes de consultation ajoutées par le médecin',
      'Le patient consulte son propre dossier',
    ],
  },
  {
    eyebrow: 'Pharmacie et facturation',
    title: 'Le stock et les paiements suivis sans ressaisie',
    image: gelulesImage,
    alt: 'Gélules blanches sortant d’un flacon',
    points: [
      'Inventaire des médicaments et alerte de stock faible',
      'Factures liées à la fiche du patient',
      'Montants encaissés et restant à encaisser en dinars',
    ],
  },
];

const steps = [
  { icon: ConciergeBell, title: 'L’accueil enregistre', description: 'La réception crée la fiche du patient et planifie le rendez-vous avec le bon médecin.' },
  { icon: FileText, title: 'Le médecin consulte', description: 'Il retrouve l’historique, réalise la consultation et complète le dossier médical.' },
  { icon: Receipt, title: 'Pharmacie et caisse prennent le relais', description: 'Les médicaments sont délivrés et la facture est réglée, sans ressaisir le patient.' },
];

export default function Index() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto grid items-center gap-12 px-4 py-16 md:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="eyebrow mb-4">Plateforme de gestion médicale</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-[3.4rem]">
              Le centre médical, du rendez-vous à la facture.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Accueil, médecins, pharmacie et caisse travaillent sur les mêmes dossiers patients,
              chacun depuis un espace adapté à son métier.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link to="/login">
                  Accéder à mon espace
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">Voir les fonctionnalités</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Version de démonstration : des comptes de test sont proposés sur la page de connexion.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <img
              src={heroImage}
              alt="Stéthoscope posé à côté d’un smartphone"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Espaces par métier */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Six espaces"
            title="Un espace pour chaque métier"
            description="Chacun voit les écrans dont il a besoin, et seulement ceux-là."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {roleSpaces.map((space) => (
              <div key={space.title} className="flex gap-4 rounded-xl border border-border bg-card p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <space.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{space.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{space.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules illustrés */}
      <section className="border-y border-border bg-card py-16 md:py-24">
        <div className="container mx-auto space-y-20 px-4">
          {modules.map((module, index) => (
            <div key={module.eyebrow} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? 'lg:order-2' : undefined}>
                <div className="overflow-hidden rounded-2xl border border-border bg-muted">
                  <img src={module.image} alt={module.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                </div>
              </div>
              <div>
                <p className="eyebrow mb-3">{module.eyebrow}</p>
                <h2 className="text-2xl font-bold md:text-3xl">{module.title}</h2>
                <ul className="mt-6 space-y-3">
                  {module.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Déroulé */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading eyebrow="Parcours du patient" title="Comment ça fonctionne" />
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <step.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Spécialités */}
      <section className="border-t border-border bg-card py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Spécialités"
            title="Les spécialités prises en charge"
            description="Chaque médecin est rattaché à une spécialité, utilisée pour orienter la prise de rendez-vous."
          />
          <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-2">
            {SPECIALTIES.map((specialty) => (
              <li key={specialty} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium">
                {specialty}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground md:flex-row md:items-center md:justify-between md:px-12">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">Essayez la démonstration</h2>
              <p className="mt-2 max-w-xl text-primary-foreground/85">
                Connectez-vous avec l’un des six comptes de test pour parcourir l’espace de chaque métier.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link to="/login">
                  Se connecter
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="ghost" className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground" asChild>
                <Link to="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
