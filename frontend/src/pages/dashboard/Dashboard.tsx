import type { ElementType, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/badge';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Pill,
  Receipt,
  Stethoscope,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  mockPatients,
  mockAppointments,
  mockMedications,
  mockInvoices,
  mockDoctors,
  mockMedicalHistory,
  isoDate,
} from '@/data/mockData';
import { cn, formatDate, formatTND } from '@/lib/utils';
import { Appointment } from '@/types';
import { EmptyState, Initials, PageHeader, SectionCard, StatCard, type Tone } from '@/components/dashboard/PageParts';
import { AppointmentStatusBadge } from '@/components/dashboard/StatusBadges';

interface Stat {
  label: string;
  value: number | string;
  icon: ElementType;
  tone: Tone;
}

const LOW_STOCK = 100;
const sum = (values: number[]) => values.reduce((acc, v) => acc + v, 0);
const byDateTime = (a: Appointment, b: Appointment) =>
  `${a.date} ${a.heure}`.localeCompare(`${b.date} ${b.heure}`);

export default function Dashboard() {
  const { user, getRoleLabel } = useAuth();
  const today = isoDate(0);

  // Rendez-vous visibles selon le rôle : le patient et le médecin ne voient que les leurs.
  const visibleAppointments = mockAppointments.filter((a) => {
    if (user?.role === 'patient') return a.patientId === user.patientId;
    if (user?.role === 'doctor') return a.doctorId === user.doctorId;
    return true;
  });
  const todayAppointments = visibleAppointments.filter((a) => a.date === today).sort(byDateTime);
  const upcomingAppointments = visibleAppointments
    .filter((a) => a.status === 'scheduled' && a.date >= today)
    .sort(byDateTime);
  const completedCount = visibleAppointments.filter((a) => a.status === 'completed').length;

  const pendingInvoices = mockInvoices.filter((i) => i.status === 'pending');
  const paidInvoices = mockInvoices.filter((i) => i.status === 'paid');
  const lowStockMeds = mockMedications.filter((m) => m.quantite < LOW_STOCK);

  const getStatsForRole = (): Stat[] => {
    switch (user?.role) {
      case 'receptionist':
        return [
          { label: 'Patients enregistrés', value: mockPatients.length, icon: Users, tone: 'blue' },
          { label: "RDV aujourd'hui", value: todayAppointments.length, icon: Calendar, tone: 'green' },
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Clock, tone: 'amber' },
          { label: 'RDV terminés', value: completedCount, icon: CheckCircle2, tone: 'slate' },
        ];
      case 'patient': {
        const myInvoices = mockInvoices.filter((i) => i.patientId === user.patientId);
        return [
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Calendar, tone: 'blue' },
          { label: 'Consultations passées', value: completedCount, icon: CheckCircle2, tone: 'green' },
          { label: 'Entrées du dossier', value: mockMedicalHistory.filter((h) => h.patientId === user.patientId).length, icon: FileText, tone: 'slate' },
          { label: 'Factures à régler', value: myInvoices.filter((i) => i.status === 'pending').length, icon: Receipt, tone: 'amber' },
        ];
      }
      case 'doctor':
        return [
          { label: 'Mes patients', value: new Set(visibleAppointments.map((a) => a.patientId)).size, icon: Users, tone: 'blue' },
          { label: "RDV aujourd'hui", value: todayAppointments.length, icon: Calendar, tone: 'green' },
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Clock, tone: 'amber' },
          { label: 'Consultations terminées', value: completedCount, icon: CheckCircle2, tone: 'slate' },
        ];
      case 'director':
        return [
          { label: 'Médecins', value: mockDoctors.length, icon: Stethoscope, tone: 'blue' },
          { label: 'Patients', value: mockPatients.length, icon: Users, tone: 'green' },
          { label: 'Rendez-vous', value: mockAppointments.length, icon: Calendar, tone: 'slate' },
          { label: 'Encaissé', value: formatTND(sum(paidInvoices.map((i) => i.montant))), icon: TrendingUp, tone: 'green' },
        ];
      case 'pharmacist':
        return [
          { label: 'Médicaments', value: mockMedications.length, icon: Pill, tone: 'blue' },
          { label: 'Stock faible', value: lowStockMeds.length, icon: AlertTriangle, tone: 'amber' },
          { label: 'Unités en stock', value: sum(mockMedications.map((m) => m.quantite)), icon: CheckCircle2, tone: 'green' },
          { label: 'Ruptures', value: mockMedications.filter((m) => m.quantite === 0).length, icon: AlertTriangle, tone: 'red' },
        ];
      case 'cashier':
        return [
          { label: 'Factures', value: mockInvoices.length, icon: Receipt, tone: 'blue' },
          { label: 'En attente', value: pendingInvoices.length, icon: Clock, tone: 'amber' },
          { label: 'Encaissé', value: formatTND(sum(paidInvoices.map((i) => i.montant))), icon: Wallet, tone: 'green' },
          { label: 'Reste à encaisser', value: formatTND(sum(pendingInvoices.map((i) => i.montant))), icon: TrendingUp, tone: 'slate' },
        ];
      default:
        return [];
    }
  };

  const stats = getStatsForRole();
  const showStockAlert = (user?.role === 'pharmacist' || user?.role === 'director') && lowStockMeds.length > 0;
  const showInvoiceAlert = (user?.role === 'cashier' || user?.role === 'director') && pendingInvoices.length > 0;
  const nextAppointment =
    user?.role !== 'pharmacist' && user?.role !== 'cashier' ? upcomingAppointments[0] : undefined;

  const renderMainList = () => {
    if (user?.role === 'pharmacist') {
      return (
        <SectionCard title="Médicaments en stock faible" icon={Pill} action={<MoreLink to="/dashboard/pharmacy" label="Gérer le stock" />}>
          {lowStockMeds.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="Aucun médicament en stock faible" />
          ) : (
            <ul className="divide-y divide-border">
              {lowStockMeds.map((m) => (
                <Row key={m.id} lead={<IconDot icon={Pill} />} title={m.nomMedicament} subtitle={m.referenceMedicament}>
                  <p className="text-sm font-medium tabular-nums">{m.quantite} unités</p>
                  <Badge variant={m.quantite === 0 ? 'destructive' : 'warning'}>{m.quantite === 0 ? 'Rupture' : 'Stock faible'}</Badge>
                </Row>
              ))}
            </ul>
          )}
        </SectionCard>
      );
    }
    if (user?.role === 'cashier') {
      return (
        <SectionCard title="Factures en attente" icon={Receipt} action={<MoreLink to="/dashboard/invoices" label="Voir la facturation" />}>
          {pendingInvoices.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="Toutes les factures sont réglées" />
          ) : (
            <ul className="divide-y divide-border">
              {pendingInvoices.map((i) => (
                <Row
                  key={i.id}
                  lead={<Initials prenom={i.patient?.prenom} nom={i.patient?.nom} />}
                  title={`${i.patient?.prenom} ${i.patient?.nom}`}
                  subtitle={i.description}
                >
                  <p className="whitespace-nowrap text-sm font-medium tabular-nums">{formatTND(i.montant)}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(i.date)}</p>
                </Row>
              ))}
            </ul>
          )}
        </SectionCard>
      );
    }

    const isPatient = user?.role === 'patient';
    const list = isPatient ? upcomingAppointments : todayAppointments;
    const link = isPatient
      ? { to: '/dashboard/my-appointments', label: 'Tous mes rendez-vous' }
      : user?.role === 'director'
        ? undefined
        : { to: '/dashboard/appointments', label: 'Tous les rendez-vous' };
    return (
      <SectionCard
        title={isPatient ? 'Mes prochains rendez-vous' : "Rendez-vous d'aujourd'hui"}
        icon={Calendar}
        action={link && <MoreLink {...link} />}
      >
        {list.length === 0 ? (
          <EmptyState icon={Calendar} title={isPatient ? 'Aucun rendez-vous à venir' : "Aucun rendez-vous aujourd'hui"} />
        ) : (
          <ul className="divide-y divide-border">
            {list.map((a) => (
              <Row
                key={a.id}
                lead={
                  isPatient ? <IconDot icon={Stethoscope} /> : <Initials prenom={a.patient?.prenom} nom={a.patient?.nom} />
                }
                title={isPatient ? `Dr ${a.doctor?.prenom} ${a.doctor?.nom}` : `${a.patient?.prenom} ${a.patient?.nom}`}
                subtitle={a.motif}
              >
                <p className="whitespace-nowrap text-sm font-medium tabular-nums">
                  {isPatient ? `${formatDate(a.date)} · ${a.heure}` : a.heure}
                </p>
                <AppointmentStatusBadge status={a.status} />
              </Row>
            ))}
          </ul>
        )}
      </SectionCard>
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title={`Bonjour ${user?.prenom ?? ''}`}
        description={`Espace ${getRoleLabel(user?.role || 'patient').toLowerCase()} · vue d'ensemble de la journée`}
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} tone={stat.tone} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">{renderMainList()}</div>

        <SectionCard title="À retenir" icon={Info} className="lg:col-span-2">
          <div className="space-y-3 p-5">
            {showStockAlert && (
              <Notice tone="amber" icon={Pill} title="Stock faible">
                {lowStockMeds.length} médicament(s) sous le seuil de {LOW_STOCK} unités.
              </Notice>
            )}
            {showInvoiceAlert && (
              <Notice tone="amber" icon={Receipt} title="Factures en attente">
                {pendingInvoices.length} facture(s) non réglée(s).
              </Notice>
            )}
            {nextAppointment && (
              <Notice tone="blue" icon={Calendar} title="Prochain rendez-vous">
                {formatDate(nextAppointment.date)} à {nextAppointment.heure} · {nextAppointment.motif}
              </Notice>
            )}
            <Notice tone="slate" icon={Info} title="Mode démonstration">
              Les données affichées sont fictives et les modifications ne sont pas enregistrées.
            </Notice>
          </div>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}

function MoreLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-primary hover:underline">
      {label}
      <ArrowRight className="h-3.5 w-3.5" />
    </Link>
  );
}

function IconDot({ icon: Icon }: { icon: ElementType }) {
  return (
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
      <Icon className="h-4 w-4" />
    </div>
  );
}

function Row({ lead, title, subtitle, children }: { lead: ReactNode; title: string; subtitle: string; children: ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 px-5 py-3">
      <div className="flex min-w-0 items-center gap-3">
        {lead}
        <div className="min-w-0">
          <p className="truncate font-medium">{title}</p>
          <p className="truncate text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="shrink-0 space-y-1 text-right">{children}</div>
    </li>
  );
}

const noticeTones: Record<'amber' | 'blue' | 'slate', string> = {
  amber: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300',
  blue: 'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300',
  slate: 'border-border bg-muted/50 text-foreground',
};

function Notice({
  tone,
  icon: Icon,
  title,
  children,
}: {
  tone: keyof typeof noticeTones;
  icon: ElementType;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={cn('flex items-start gap-3 rounded-lg border p-3', noticeTones[tone])}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-sm text-foreground/75">{children}</p>
      </div>
    </div>
  );
}
