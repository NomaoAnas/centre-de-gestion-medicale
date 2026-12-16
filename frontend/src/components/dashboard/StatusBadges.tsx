import { Badge } from '@/components/ui/badge';
import type { Appointment, Invoice } from '@/types';

const appointmentStatus: Record<Appointment['status'], { label: string; variant: 'info' | 'success' | 'destructive' }> = {
  scheduled: { label: 'Prévu', variant: 'info' },
  completed: { label: 'Terminé', variant: 'success' },
  cancelled: { label: 'Annulé', variant: 'destructive' },
};

export function AppointmentStatusBadge({ status }: { status: Appointment['status'] }) {
  const { label, variant } = appointmentStatus[status];
  return <Badge variant={variant}>{label}</Badge>;
}

export function InvoiceStatusBadge({ status }: { status: Invoice['status'] }) {
  return status === 'paid' ? <Badge variant="success">Payée</Badge> : <Badge variant="warning">En attente</Badge>;
}
