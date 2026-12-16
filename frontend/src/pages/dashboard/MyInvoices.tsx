import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Clock, Receipt, Wallet } from 'lucide-react';
import { mockInvoices } from '@/data/mockData';
import { formatDate, formatTND } from '@/lib/utils';
import { EmptyState, PageHeader, StatCard, TableCard } from '@/components/dashboard/PageParts';
import { InvoiceStatusBadge } from '@/components/dashboard/StatusBadges';

export default function MyInvoices() {
  const { user } = useAuth();
  const invoices = mockInvoices.filter((i) => i.patientId === user?.patientId).sort((a, b) => b.date.localeCompare(a.date));
  const total = (status: 'paid' | 'pending') =>
    invoices.filter((i) => i.status === status).reduce((acc, i) => acc + i.montant, 0);

  return (
    <DashboardLayout>
      <PageHeader title="Mes factures" description="Le règlement se fait à la caisse du centre." />
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <StatCard label="Réglé" value={formatTND(total('paid'))} icon={Wallet} tone="green" />
        <StatCard label="À régler" value={formatTND(total('pending'))} icon={Clock} tone="amber" />
      </div>
      <TableCard>
        {invoices.length === 0 ? (
          <EmptyState icon={Receipt} title="Aucune facture" />
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead className="hidden sm:table-cell text-right">Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((i) => (
                  <TableRow key={i.id}>
                    <TableCell className="whitespace-nowrap">{formatDate(i.date)}</TableCell>
                    <TableCell>
                      {i.description}
                      <span className="mt-1 block sm:hidden"><InvoiceStatusBadge status={i.status} /></span>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-right font-medium tabular-nums">{formatTND(i.montant)}</TableCell>
                    <TableCell className="hidden sm:table-cell text-right"><InvoiceStatusBadge status={i.status} /></TableCell>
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
