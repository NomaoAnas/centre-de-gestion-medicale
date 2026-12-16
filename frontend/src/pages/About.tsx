import { Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Target,
  Lightbulb,
  ArrowRight,
  Boxes,
  Users,
  Database,
  RefreshCw,
} from 'lucide-react';

import Footer from '@/components/layout/Footer';

const principles = [
  {
    icon: Boxes,
    title: 'Un service par domaine',
    description: 'Patients, consultations, dossiers, pharmacie, facturation : chaque domaine est un service séparé, avec sa propre base de données.',
  },
  {
    icon: Users,
    title: 'Un espace par métier',
    description: "Réception, médecin, patient, pharmacien, caissier et directeur n'ont accès qu'aux écrans utiles à leur travail.",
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
  { name: 'Consultations', tech: 'Java, JAX-WS · SOAP' },
  { name: 'Facturation', tech: '.NET, Entity Framework · REST' },
  { name: 'Notifications e-mail', tech: 'Spring Boot · REST' },
  { name: 'Authentification', tech: 'Spring Security · REST' },
  { name: 'Dossiers médicaux', tech: 'Java, JAX-WS · SOAP' },
  { name: 'Pharmacie', tech: 'Java, JAX-WS · SOAP' },
  { name: 'Patients', tech: 'Python, Spyne · SOAP' },
  { name: 'Médecins', tech: 'Node.js, Express · REST' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-8 animate-slide-up">
                Une application pour <span className="text-gradient">tout le centre</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Le Centre de Gestion Médicale réunit l'accueil, les médecins, la pharmacie et la caisse autour
                des mêmes dossiers patients. Il s'appuie sur une architecture orientée services (SOA).
              </p>
              <Button size="xl" variant="hero" asChild>
                <Link to="/contact">
                  Nous contacter
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="flex flex-col gap-6">
              <Card className="p-6 border-0 shadow-xl">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-md">
                  <Target className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Le problème</h3>
                <p className="text-base text-muted-foreground">
                  Dans un centre médical, l'accueil, les médecins, la pharmacie et la caisse travaillent sur les mêmes
                  patients, mais chacun avec ses propres outils. Les informations sont saisies plusieurs fois et
                  circulent mal d'un poste à l'autre.
                </p>
              </Card>
              <Card className="p-6 border-0 shadow-xl">
                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-md">
                  <Lightbulb className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">La solution</h3>
                <p className="text-base text-muted-foreground">
                  Une application unique, avec un espace adapté à chaque métier, qui s'appuie sur des services
                  indépendants pour chaque domaine.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Principes */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nos <span className="text-gradient">principes</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((item) => (
              <Card key={item.title} className="p-6 text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Les <span className="text-gradient">services</span>
            </h2>
            <p className="text-muted-foreground">
              Chaque service se lance séparément ; l'interface web les réunit.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {services.map((service) => (
              <div key={service.name} className="rounded-xl border border-border bg-card p-4">
                <p className="font-semibold">{service.name}</p>
                <p className="text-sm text-muted-foreground">{service.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
