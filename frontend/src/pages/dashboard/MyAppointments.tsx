import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Empty, PageHeader, Panel } from '@/components/dashboard/Parts';
import { AppointmentStatus } from '@/components/dashboard/Status';
import { isoDate, mockAppointments } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import type { Appointment } from '@/types';

export default function MyAppointments() {
  const { user } = useAuth();
  const today = isoDate(0);
  const mine = mockAppointments.filter((a) => a.patientId === user?.patientId);
  const next = mine.filter((a) => a.date >= today && a.status === 'scheduled').sort((a, b) => `${a.date}${a.heure}`.localeCompare(`${b.date}${b.heure}`));
  const past = mine.filter((a) => !next.includes(a)).sort((a, b) => `${b.date}${b.heure}`.localeCompare(`${a.date}${a.heure}`));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader title="Mes rendez-vous" description="Pour prendre ou déplacer un rendez-vous, contactez l'accueil du centre." />
        <Panel title="À venir">{next.length ? <List items={next} /> : <Empty>Aucun rendez-vous prévu.</Empty>}</Panel>
        <Panel title="Historique">{past.length ? <List items={past} /> : <Empty>Aucun rendez-vous passé.</Empty>}</Panel>
      </div>
    </DashboardLayout>
  );
}

function List({ items }: { items: Appointment[] }) {
  return (
    <ul className="divide-y">
      {items.map((a) => (
        <li key={a.id} className="grid grid-cols-[96px_1fr_auto] items-center gap-4 px-5 py-3.5">
          <span className="tabular">
            <span className="block text-sm font-bold">{formatDate(a.date)}</span>
            <span className="block text-[13px] text-muted-foreground">{a.heure}</span>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold">Dr {a.doctor?.prenom} {a.doctor?.nom}</span>
            <span className="block truncate text-[13px] text-muted-foreground">{a.doctor?.specialite} · {a.motif}</span>
            {a.notes && <span className="mt-1 block text-[13px]">{a.notes}</span>}
          </span>
          <AppointmentStatus status={a.status} />
        </li>
      ))}
    </ul>
  );
}
