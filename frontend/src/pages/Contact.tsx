import { Github, Linkedin, Mail } from 'lucide-react';
import { PublicLayout } from '@/components/site/PublicLayout';

const channels = [
  { icon: Mail, label: 'E-mail', value: 'nomaoanas@gmail.com', href: 'mailto:nomaoanas@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/hamissou-anas', href: 'https://www.linkedin.com/in/hamissou-anas' },
  { icon: Github, label: 'Code source', value: 'github.com/NomaoAnas', href: 'https://github.com/NomaoAnas' },
];

export default function Contact() {
  return (
    <PublicLayout>
      <section className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h1 className="text-[40px] leading-tight">Contact</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Une question sur le projet, son architecture ou la démonstration ? Écrivez-moi.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <ul className="max-w-2xl divide-y border-y">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-center gap-5 py-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                  <c.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="flex-1">
                  <span className="block text-sm text-muted-foreground">{c.label}</span>
                  <span className="block text-lg font-bold group-hover:text-primary">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">Hamissou Nomao Anas, pour l'équipe du projet.</p>
      </section>
    </PublicLayout>
  );
}
