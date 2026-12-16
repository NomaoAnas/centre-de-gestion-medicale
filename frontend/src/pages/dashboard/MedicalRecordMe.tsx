import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';
import { mockDoctors, mockMedicalHistory, mockPatients } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, SectionCard } from '@/components/dashboard/PageParts';

export default function MedicalRecordMe() {
  const { user } = useAuth();
  const patient = mockPatients.find((p) => p.id === user?.patientId);
  const history = mockMedicalHistory
    .filter((h) => h.patientId === user?.patientId)
    .sort((a, b) => b.date.localeCompare(a.date));

  const infos: [string, string][] = patient
    ? [
        ['CIN', patient.numero_cin],
        ['Date de naissance', formatDate(patient.date_naissance)],
        ['Groupe sanguin', patient.groupe_sanguin || 'Non renseigné'],
        ['Téléphone', patient.telephone],
        ['Adresse', `${patient.adresse}, ${patient.ville}`],
      ]
    : [];

  return (
    <DashboardLayout>
      <PageHeader title="Mon dossier médical" description="Consultation seule. Pour toute correction, adressez-vous à votre médecin." />
      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard title="Informations" className="lg:self-start">
          <dl className="divide-y divide-border text-sm">
            {infos.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </SectionCard>
        <SectionCard title="Historique médical" icon={FileText} className="lg:col-span-2">
          {history.length === 0 ? (
            <EmptyState icon={FileText} title="Aucune entrée dans le dossier" />
          ) : (
            <ul className="divide-y divide-border">
              {history.map((h) => {
                const doctor = mockDoctors.find((d) => d.id === h.doctorId);
                return (
                  <li key={h.id} className="space-y-1 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium">{h.titre}</p>
                      <span className="text-sm text-muted-foreground">{formatDate(h.date)}</span>
                    </div>
                    <Badge variant="medical">{h.type}</Badge>
                    <p className="text-sm">{h.detail_evenement}</p>
                    {h.traitement && <p className="text-sm text-muted-foreground">Traitement : {h.traitement}</p>}
                    {doctor && <p className="text-xs text-muted-foreground">Dr {doctor.prenom} {doctor.nom} · {doctor.specialite}</p>}
                  </li>
                );
              })}
            </ul>
          )}
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
