import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar } from 'lucide-react';
import { mockAppointments } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { EmptyState, PageHeader, TableCard } from '@/components/dashboard/PageParts';
import { AppointmentStatusBadge } from '@/components/dashboard/StatusBadges';

export default function MyAppointments() {
  const { user } = useAuth();
  const appointments = mockAppointments
    .filter((a) => a.patientId === user?.patientId)
    .sort((a, b) => `${b.date} ${b.heure}`.localeCompare(`${a.date} ${a.heure}`));

  return (
    <DashboardLayout>
      <PageHeader title="Mes rendez-vous" description="Vos rendez-vous à venir et passés. Pour en prendre un, contactez l’accueil du centre." />
      <TableCard>
        {appointments.length === 0 ? (
          <EmptyState icon={Calendar} title="Aucun rendez-vous" />
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Médecin</TableHead>
                  <TableHead className="hidden md:table-cell">Motif</TableHead>
                  <TableHead className="text-right">Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="whitespace-nowrap font-medium">
                      {formatDate(a.date)}
                      <span className="block text-sm font-normal text-muted-foreground">{a.heure}</span>
                    </TableCell>
                    <TableCell>
                      Dr {a.doctor?.prenom} {a.doctor?.nom}
                      <span className="block text-sm text-muted-foreground">{a.doctor?.specialite}</span>
                      <span className="block text-sm text-muted-foreground md:hidden">{a.motif}</span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{a.motif}</TableCell>
                    <TableCell className="text-right"><AppointmentStatusBadge status={a.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </TableCard>
    </DashboardLayout>
  );
}
