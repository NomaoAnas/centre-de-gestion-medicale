import { Badge } from '@/components/ui/badge';
import type { Appointment, Invoice } from '@/types';

const appt = {
  scheduled: { label: 'Prévu', variant: 'info' },
  completed: { label: 'Terminé', variant: 'success' },
  cancelled: { label: 'Annulé', variant: 'secondary' },
} as const;

export function AppointmentStatus({ status }: { status: Appointment['status'] }) {
  const s = appt[status];
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

export function InvoiceStatus({ status }: { status: Invoice['status'] }) {
  return status === 'paid' ? <Badge variant="success">Payée</Badge> : <Badge variant="warning">En attente</Badge>;
}
