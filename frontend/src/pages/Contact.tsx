import { useState } from 'react';
import { Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PageHero, PublicLayout } from '@/components/site/PublicLayout';
import { useToast } from '@/hooks/use-toast';
import { CONTACT } from '@/data/contact';

const faqList = [
  {
    question: 'Comment prendre rendez-vous ?',
    answer: 'Par téléphone ou à l’accueil du centre : la réception enregistre le rendez-vous avec le médecin de la spécialité souhaitée.',
  },
  {
    question: 'Quels documents apporter à la première visite ?',
    answer: 'Votre carte d’identité nationale et, si vous en avez, vos comptes rendus et ordonnances précédents.',
  },
  {
    question: 'Comment accéder à mon dossier médical ?',
    answer: 'Connectez-vous à votre espace patient : vous y retrouvez vos rendez-vous, votre historique médical et vos factures.',
  },
];

const emptyForm = { nom: '', email: '', telephone: '', sujet: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const update = (field: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    toast({ title: 'Message envoyé', description: 'Nous vous répondrons dans les meilleurs délais.' });
    setFormData(emptyForm);
    setIsSubmitting(false);
  };

  const infos = [
    { icon: Phone, label: 'Téléphone', value: CONTACT.phone, href: `tel:${CONTACT.phoneHref}` },
    { icon: Mail, label: 'E-mail', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: MapPin, label: 'Adresse', value: `${CONTACT.address}, ${CONTACT.city}` },
    { icon: Clock, label: 'Horaires', value: CONTACT.hours },
  ];

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Contact"
        title="Une question ? Écrivez-nous"
        description="Remplissez le formulaire ou utilisez les coordonnées ci-dessous. Nous répondons aux messages les jours ouvrables."
      />

      <section className="py-16 md:py-20">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-5">
          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-border bg-card p-6 md:p-8 lg:col-span-3">
            <h2 className="text-xl font-semibold">Envoyer un message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom complet *</Label>
                <Input id="nom" value={formData.nom} onChange={update('nom')} autoComplete="name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input id="email" type="email" value={formData.email} onChange={update('email')} autoComplete="email" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telephone">Téléphone</Label>
                <Input id="telephone" type="tel" value={formData.telephone} onChange={update('telephone')} autoComplete="tel" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sujet">Sujet *</Label>
                <Input id="sujet" value={formData.sujet} onChange={update('sujet')} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea id="message" rows={6} value={formData.message} onChange={update('message')} required />
            </div>
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {isSubmitting ? 'Envoi…' : 'Envoyer le message'}
            </Button>
          </form>

          {/* Coordonnées et FAQ */}
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="mb-4 text-xl font-semibold">Coordonnées</h2>
              <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                {infos.map((info) => (
                  <li key={info.label} className="flex items-start gap-4 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <info.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="font-medium break-words hover:text-primary">{info.value}</a>
                      ) : (
                        <p className="font-medium">{info.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Coordonnées de démonstration. En cas d’urgence médicale, appelez le SAMU au 190.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold">Questions fréquentes</h2>
              <Accordion type="single" collapsible>
                {faqList.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
