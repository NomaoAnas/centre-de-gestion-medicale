import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Empty, PageHeader, Panel } from '@/components/dashboard/Parts';
import { mockDoctors, mockMedicalHistory, mockPatients } from '@/data/mockData';
import { formatDate } from '@/lib/utils';

const age = (iso: string) => {
  const b = new Date(iso);
  const n = new Date();
  return n.getFullYear() - b.getFullYear() - (n < new Date(n.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0);
};

export default function MedicalRecordMe() {
  const { user } = useAuth();
  const patient = mockPatients.find((p) => p.id === user?.patientId);
  const history = mockMedicalHistory.filter((h) => h.patientId === user?.patientId).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader title="Mon dossier médical" description="Consultations, examens et traitements renseignés par vos médecins." />
        {patient && (
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-4">
            {[
              ['Patient', `${patient.prenom} ${patient.nom}`],
              ['Âge', `${age(patient.date_naissance)} ans`],
              ['Groupe sanguin', patient.groupe_sanguin ?? '—'],
              ['CIN', patient.numero_cin],
            ].map(([k, v]) => (
              <div key={k} className="bg-card px-5 py-4">
                <dt className="text-[13px] text-muted-foreground">{k}</dt>
                <dd className="mt-1 font-bold tabular">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <Panel title="Historique">
          {history.length === 0 ? (
            <Empty>Votre dossier est vide.</Empty>
          ) : (
            <ol className="relative px-5 py-2">
              {history.map((h) => {
                const doc = mockDoctors.find((d) => d.id === h.doctorId);
                return (
                  <li key={h.id} className="grid grid-cols-[96px_1fr] gap-4 border-b py-4 last:border-0">
                    <span className="text-sm font-bold tabular">{formatDate(h.date)}</span>
                    <div>
                      <p className="text-[13px] text-muted-foreground">{h.type}{doc ? ` · Dr ${doc.prenom} ${doc.nom}` : ''}</p>
                      <p className="mt-0.5 font-bold">{h.titre}</p>
                      <p className="mt-1 text-sm">{h.detail_evenement}</p>
                      {h.traitement && <p className="mt-1 text-sm text-muted-foreground">Traitement : {h.traitement}</p>}
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </Panel>
      </div>
    </DashboardLayout>
  );
}
