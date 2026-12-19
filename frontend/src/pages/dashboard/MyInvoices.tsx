import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Empty, PageHeader, Panel, StatStrip } from '@/components/dashboard/Parts';
import { InvoiceStatus } from '@/components/dashboard/Status';
import { mockInvoices } from '@/data/mockData';
import { formatDate, formatTND } from '@/lib/utils';

export default function MyInvoices() {
  const { user } = useAuth();
  const mine = mockInvoices.filter((i) => i.patientId === user?.patientId).sort((a, b) => b.date.localeCompare(a.date));
  const due = mine.filter((i) => i.status === 'pending').reduce((s, i) => s + i.montant, 0);
  const paid = mine.filter((i) => i.status === 'paid').reduce((s, i) => s + i.montant, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader title="Mes factures" description="Les factures se règlent à la caisse du centre." />
        <StatStrip items={[{ label: 'À régler', value: formatTND(due), tone: due ? 'warn' : 'default' }, { label: 'Déjà réglé', value: formatTND(paid) }]} />
        <Panel title="Factures">
          {mine.length === 0 ? (
            <Empty>Aucune facture.</Empty>
          ) : (
            <ul className="divide-y">
              {mine.map((i) => (
                <li key={i.id} className="grid grid-cols-[96px_1fr_auto_auto] items-center gap-4 px-5 py-3.5">
                  <span className="text-sm font-bold tabular">{formatDate(i.date)}</span>
                  <span className="min-w-0 truncate text-sm">{i.description}</span>
                  <span className="text-sm font-bold tabular">{formatTND(i.montant)}</span>
                  <InvoiceStatus status={i.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </DashboardLayout>
  );
}
