import { PublicLayout } from '@/components/site/PublicLayout';
import { SERVICES } from '@/lib/services';

const principles = [
  { title: 'Un service par domaine', text: 'Patients, consultations, dossiers, pharmacie, facturation : chaque domaine est un service séparé, avec sa propre base de données.' },
  { title: 'Une saisie unique', text: 'Une information saisie à l’accueil est retrouvée par le médecin, la pharmacie et la caisse, sans ressaisie.' },
  { title: 'Des protocoles standards', text: 'Les services communiquent en SOAP ou en REST. Chacun peut évoluer, ou changer de langage, sans toucher aux autres.' },
  { title: 'Un espace par métier', text: 'L’interface affiche à chaque rôle ses propres écrans et ses propres données.' },
];

export default function About() {
  return (
    <PublicLayout>
      <section className="border-b bg-card">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h1 className="text-[40px] leading-tight">Architecture</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Une architecture orientée services : une interface web, et derrière elle un service indépendant pour chaque domaine du centre.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="border-t-2 border-foreground pt-4">
              <dt className="text-lg font-bold">{p.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl">Les services</h2>
          <div className="mt-6 overflow-x-auto rounded-lg border">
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
                    <td className="px-4 py-3 font-bold">{s.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.tech}</td>
                    <td className="px-4 py-3"><span className="rounded-sm bg-muted px-1.5 py-0.5 text-xs font-bold">{s.protocol}</span></td>
                  </tr>
                ))}
                <tr className="border-t">
                  <td className="px-4 py-3 font-bold">Interface web</td>
                  <td className="px-4 py-3 text-muted-foreground">React, TypeScript, Vite, Tailwind CSS</td>
                  <td className="px-4 py-3" />
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            Projet d'équipe de trois étudiants, réalisé en licence Génie Logiciel et Systèmes d'Information à la Faculté des Sciences de Monastir. L'interface fonctionne pour l'instant avec des données de démonstration.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
