import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Check, FileText, KeyRound, Mail, Pill, Receipt, UserCog, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHero, PublicLayout, SectionHeading } from '@/components/site/PublicLayout';

const modules = [
  {
    icon: Users,
    title: 'Patients',
    who: 'Réception, médecins, direction',
    description: 'La fiche d’identité du patient, créée une fois et réutilisée partout.',
    points: ['Création et modification des fiches', 'Recherche par CIN, nom ou prénom', 'Groupe sanguin et coordonnées'],
  },
  {
    icon: Calendar,
    title: 'Rendez-vous',
    who: 'Réception, médecins, patients',
    description: 'Le planning des consultations, filtré par spécialité et par médecin.',
    points: ['Prise de rendez-vous par la réception', 'Notes de consultation par le médecin', 'Statut prévu, terminé ou annulé'],
  },
  {
    icon: FileText,
    title: 'Dossiers médicaux',
    who: 'Médecins, patients',
    description: 'L’historique médical de chaque patient, du plus récent au plus ancien.',
    points: ['Consultations, examens, traitements', 'Ajout d’un événement par le médecin', 'Consultation par le patient de son dossier'],
  },
  {
    icon: Pill,
    title: 'Pharmacie',
    who: 'Pharmaciens, direction',
    description: 'L’inventaire des médicaments et le suivi des quantités.',
    points: ['Ajout et modification des références', 'Retrait d’unités lors de la délivrance', 'Alerte sous le seuil de stock'],
  },
  {
    icon: Receipt,
    title: 'Facturation',
    who: 'Caisse, patients, direction',
    description: 'Les factures du centre, en dinars, liées à la fiche du patient.',
    points: ['Création et modification des factures', 'Enregistrement des paiements', 'Montants encaissés et restant à encaisser'],
  },
  {
    icon: UserCog,
    title: 'Médecins et utilisateurs',
    who: 'Direction',
    description: 'La gestion de l’équipe médicale et des comptes d’accès.',
    points: ['Spécialités et jours de travail', 'Vue de tous les comptes par rôle', 'Coordonnées de chaque médecin'],
  },
];

const shared = [
  { icon: KeyRound, title: 'Un compte par personne', description: 'Chaque utilisateur se connecte avec son compte et voit l’espace de son rôle.' },
  { icon: Mail, title: 'Notifications par e-mail', description: 'Envoi des identifiants et rappels de rendez-vous par le service e-mail.' },
];

export default function Services() {
  return (
    <PublicLayout>
      <PageHero
        eyebrow="Fonctionnalités"
        title="Six modules, une seule application"
        description="Chaque module correspond à un service indépendant de l’architecture. L’interface web les réunit et n’affiche à chacun que ce qui le concerne."
      />

      <section className="py-16 md:py-20">
        <div className="container mx-auto grid gap-6 px-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => (
            <article key={module.title} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <module.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold">{module.title}</h2>
              </div>
              <p className="mt-4 text-muted-foreground">{module.description}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {module.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Pour : {module.who}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading eyebrow="Commun à tous" title="Ce que partagent tous les espaces" />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {shared.map((item) => (
              <div key={item.title} className="flex gap-4 rounded-xl border border-border bg-background p-6">
                <item.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <Link to="/login">
                Essayer la démonstration
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
