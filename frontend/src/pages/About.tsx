import { Boxes, Database, Lightbulb, RefreshCw, Target, Users } from 'lucide-react';
import { PageHero, PublicLayout, SectionHeading } from '@/components/site/PublicLayout';
import consultationImage from '@/assets/cabinet-consultation.webp';

const principles = [
  {
    icon: Boxes,
    title: 'Un service par domaine',
    description: 'Patients, consultations, dossiers, pharmacie, facturation : chaque domaine est un service séparé, avec sa propre base de données.',
  },
  {
    icon: Users,
    title: 'Un espace par métier',
    description: "Réception, médecin, patient, pharmacien, caissier et directeur n'accèdent qu'aux écrans utiles à leur travail.",
  },
  {
    icon: Database,
    title: 'Une saisie unique',
    description: 'Une information saisie à l’accueil est retrouvée par le médecin, la pharmacie et la caisse, sans ressaisie.',
  },
  {
    icon: RefreshCw,
    title: 'Une évolution indépendante',
    description: 'Les services communiquent en SOAP ou en REST : chacun peut évoluer, ou changer de langage, sans toucher aux autres.',
  },
];

const services = [
  { name: 'Consultations', tech: 'Java, JAX-WS', protocol: 'SOAP' },
  { name: 'Facturation', tech: '.NET, Entity Framework', protocol: 'REST' },
  { name: 'Notifications e-mail', tech: 'Spring Boot', protocol: 'REST' },
  { name: 'Authentification', tech: 'Spring Security', protocol: 'REST' },
  { name: 'Dossiers médicaux', tech: 'Java, JAX-WS', protocol: 'SOAP' },
  { name: 'Pharmacie', tech: 'Java, JAX-WS', protocol: 'SOAP' },
  { name: 'Patients', tech: 'Python, Spyne', protocol: 'SOAP' },
  { name: 'Médecins', tech: 'Node.js, Express', protocol: 'REST' },
];

export default function About() {
  return (
    <PublicLayout>
      <PageHero
        eyebrow="À propos"
        title="Une application pour tout le centre"
        description="Le Centre de Gestion Médicale réunit l'accueil, les médecins, la pharmacie et la caisse autour des mêmes dossiers patients. Il repose sur une architecture orientée services (SOA)."
      />

      {/* Problème et solution */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-2xl border border-border bg-muted">
            <img src={consultationImage} alt="Cabinet de consultation" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
          <div className="space-y-8">
            <div>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Target className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-foreground">Le problème</h2>
              </div>
              <p className="text-muted-foreground">
                Dans un centre médical, l'accueil, les médecins, la pharmacie et la caisse travaillent sur les mêmes
                patients, mais chacun avec ses propres outils. Les informations sont saisies plusieurs fois et
                circulent mal d'un poste à l'autre.
              </p>
            </div>
            <div>
              <div className="mb-3 flex items-center gap-2 text-primary">
                <Lightbulb className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-foreground">La solution</h2>
              </div>
              <p className="text-muted-foreground">
                Une application unique, avec un espace adapté à chaque métier, qui s'appuie sur des services
                indépendants pour chaque domaine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principes */}
      <section className="border-y border-border bg-card py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading eyebrow="Principes" title="Comment le projet est pensé" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-background p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Architecture"
            title="Les services"
            description="Chaque service se lance séparément ; l'interface web les réunit."
          />
          <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-border bg-card">
            <ul className="divide-y divide-border">
              {services.map((service) => (
                <li key={service.name} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
                  <span className="font-medium">{service.name}</span>
                  <span className="flex items-center gap-3 text-sm text-muted-foreground">
                    {service.tech}
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-foreground">
                      {service.protocol}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
