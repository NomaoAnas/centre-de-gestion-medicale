import type { ElementType } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Calendar,
  FileText,
  Pill,
  Receipt,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Info,
  UserCog,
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
import { formatDate, formatTND } from '@/lib/utils';
import { Appointment } from '@/types';

type Tone = 'blue' | 'green' | 'orange' | 'teal' | 'purple' | 'red';

const toneClasses: Record<Tone, string> = {
  blue: 'text-blue-600 bg-blue-100 dark:text-blue-300 dark:bg-blue-500/15',
  green: 'text-green-600 bg-green-100 dark:text-green-300 dark:bg-green-500/15',
  orange: 'text-orange-600 bg-orange-100 dark:text-orange-300 dark:bg-orange-500/15',
  teal: 'text-teal-600 bg-teal-100 dark:text-teal-300 dark:bg-teal-500/15',
  purple: 'text-purple-600 bg-purple-100 dark:text-purple-300 dark:bg-purple-500/15',
  red: 'text-red-600 bg-red-100 dark:text-red-300 dark:bg-red-500/15',
};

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

  const pendingInvoices = mockInvoices.filter((i) => i.status === 'pending');
  const paidInvoices = mockInvoices.filter((i) => i.status === 'paid');
  const lowStockMeds = mockMedications.filter((m) => m.quantite < LOW_STOCK);

  const getStatsForRole = (): Stat[] => {
    switch (user?.role) {
      case 'receptionist':
        return [
          { label: 'Patients enregistrés', value: mockPatients.length, icon: Users, tone: 'blue' },
          { label: "RDV aujourd'hui", value: todayAppointments.length, icon: Calendar, tone: 'green' },
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Clock, tone: 'orange' },
          { label: 'RDV terminés', value: visibleAppointments.filter((a) => a.status === 'completed').length, icon: CheckCircle2, tone: 'teal' },
        ];
      case 'patient': {
        const myInvoices = mockInvoices.filter((i) => i.patientId === user.patientId);
        return [
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Calendar, tone: 'blue' },
          { label: 'Consultations passées', value: visibleAppointments.filter((a) => a.status === 'completed').length, icon: CheckCircle2, tone: 'green' },
          { label: 'Entrées du dossier', value: mockMedicalHistory.filter((h) => h.patientId === user.patientId).length, icon: FileText, tone: 'purple' },
          { label: 'Factures à régler', value: myInvoices.filter((i) => i.status === 'pending').length, icon: Receipt, tone: 'orange' },
        ];
      }
      case 'doctor':
        return [
          { label: 'Mes patients', value: new Set(visibleAppointments.map((a) => a.patientId)).size, icon: Users, tone: 'blue' },
          { label: "RDV aujourd'hui", value: todayAppointments.length, icon: Calendar, tone: 'green' },
          { label: 'RDV à venir', value: upcomingAppointments.length, icon: Clock, tone: 'orange' },
          { label: 'Consultations terminées', value: visibleAppointments.filter((a) => a.status === 'completed').length, icon: CheckCircle2, tone: 'teal' },
        ];
      case 'director':
        return [
          { label: 'Médecins', value: mockDoctors.length, icon: UserCog, tone: 'blue' },
          { label: 'Patients', value: mockPatients.length, icon: Users, tone: 'green' },
          { label: 'Rendez-vous', value: mockAppointments.length, icon: Calendar, tone: 'purple' },
          { label: 'Encaissé', value: formatTND(sum(paidInvoices.map((i) => i.montant))), icon: TrendingUp, tone: 'teal' },
        ];
      case 'pharmacist':
        return [
          { label: 'Médicaments', value: mockMedications.length, icon: Pill, tone: 'blue' },
          { label: 'Stock faible', value: lowStockMeds.length, icon: AlertCircle, tone: 'red' },
          { label: 'Unités en stock', value: sum(mockMedications.map((m) => m.quantite)), icon: CheckCircle2, tone: 'green' },
          { label: 'Ruptures', value: mockMedications.filter((m) => m.quantite === 0).length, icon: Clock, tone: 'orange' },
        ];
      case 'cashier':
        return [
          { label: 'Factures', value: mockInvoices.length, icon: Receipt, tone: 'blue' },
          { label: 'En attente', value: pendingInvoices.length, icon: Clock, tone: 'orange' },
          { label: 'Encaissé', value: formatTND(sum(paidInvoices.map((i) => i.montant))), icon: CheckCircle2, tone: 'green' },
          { label: 'Reste à encaisser', value: formatTND(sum(pendingInvoices.map((i) => i.montant))), icon: TrendingUp, tone: 'teal' },
        ];
      default:
        return [];
    }
  };

  const stats = getStatsForRole();
  const showStockAlert = (user?.role === 'pharmacist' || user?.role === 'director') && lowStockMeds.length > 0;
  const showInvoiceAlert = (user?.role === 'cashier' || user?.role === 'director') && pendingInvoices.length > 0;

  const renderMainList = () => {
    if (user?.role === 'pharmacist') {
      return (
        <ListCard title="Médicaments en stock faible" icon={Pill} link={{ to: '/dashboard/pharmacy', label: 'Gérer le stock' }}>
          {lowStockMeds.length === 0 ? (
            <EmptyState text="Aucun médicament en stock faible." />
          ) : (
            lowStockMeds.map((m) => (
              <Row key={m.id} initials={<Pill className="h-4 w-4" />} title={m.nomMedicament} subtitle={m.referenceMedicament}>
                <p className="font-medium">{m.quantite} unités</p>
                <Badge variant={m.quantite === 0 ? 'destructive' : 'warning'}>{m.quantite === 0 ? 'Rupture' : 'Stock faible'}</Badge>
              </Row>
            ))
          )}
        </ListCard>
      );
    }
    if (user?.role === 'cashier') {
      return (
        <ListCard title="Factures en attente" icon={Receipt} link={{ to: '/dashboard/invoices', label: 'Voir la facturation' }}>
          {pendingInvoices.length === 0 ? (
            <EmptyState text="Toutes les factures sont réglées." />
          ) : (
            pendingInvoices.map((i) => (
              <Row
                key={i.id}
                initials={`${i.patient?.prenom[0] ?? ''}${i.patient?.nom[0] ?? ''}`}
                title={`${i.patient?.prenom} ${i.patient?.nom}`}
                subtitle={i.description}
              >
                <p className="font-medium whitespace-nowrap">{formatTND(i.montant)}</p>
                <p className="text-xs text-muted-foreground">{formatDate(i.date)}</p>
              </Row>
            ))
          )}
        </ListCard>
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
      <ListCard title={isPatient ? 'Mes prochains rendez-vous' : "Rendez-vous d'aujourd'hui"} icon={Calendar} link={link}>
        {list.length === 0 ? (
          <EmptyState text={isPatient ? 'Aucun rendez-vous à venir.' : "Aucun rendez-vous aujourd'hui."} />
        ) : (
          list.map((a) => (
            <Row
              key={a.id}
              initials={
                isPatient
                  ? <Calendar className="h-4 w-4" />
                  : `${a.patient?.prenom[0] ?? ''}${a.patient?.nom[0] ?? ''}`
              }
              title={isPatient ? `Dr ${a.doctor?.prenom} ${a.doctor?.nom}` : `${a.patient?.prenom} ${a.patient?.nom}`}
              subtitle={a.motif}
            >
              <p className="font-medium whitespace-nowrap">{isPatient ? `${formatDate(a.date)} · ${a.heure}` : a.heure}</p>
              <Badge variant={a.status === 'completed' ? 'success' : a.status === 'cancelled' ? 'destructive' : 'info'}>
                {a.status === 'completed' ? 'Terminé' : a.status === 'cancelled' ? 'Annulé' : 'Prévu'}
              </Badge>
            </Row>
          ))
        )}
      </ListCard>
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground">
            Espace {getRoleLabel(user?.role || 'patient').toLowerCase()} · vue d'ensemble
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <Card key={stat.label} variant="elevated" className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-xl sm:text-2xl font-bold mt-1 whitespace-nowrap">{stat.value}</p>
                  </div>
                  <div className={`hidden sm:flex h-12 w-12 shrink-0 rounded-xl ${toneClasses[stat.tone]} items-center justify-center`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {renderMainList()}

          {/* Alertes */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-medical-warning" />
                Alertes et informations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {showStockAlert && (
                <Alert tone="warning" icon={Pill} title="Stock faible">
                  {lowStockMeds.length} médicament(s) sous le seuil de {LOW_STOCK} unités
                </Alert>
              )}
              {showInvoiceAlert && (
                <Alert tone="secondary" icon={Receipt} title="Factures en attente">
                  {pendingInvoices.length} facture(s) non réglée(s)
                </Alert>
              )}
              {upcomingAppointments.length > 0 && user?.role !== 'pharmacist' && user?.role !== 'cashier' && (
                <Alert tone="success" icon={Calendar} title="Prochain rendez-vous">
                  {formatDate(upcomingAppointments[0].date)} à {upcomingAppointments[0].heure} · {upcomingAppointments[0].motif}
                </Alert>
              )}
              <Alert tone="secondary" icon={Info} title="Mode démonstration">
                Les données affichées sont fictives et les modifications ne sont pas enregistrées.
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

function ListCard({
  title,
  icon: Icon,
  link,
  children,
}: {
  title: string;
  icon: ElementType;
  link?: { to: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <Card variant="elevated">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-primary" />
          {title}
        </CardTitle>
        {link && (
          <Link to={link.to} className="text-sm font-medium text-primary hover:underline whitespace-nowrap">
            {link.label}
          </Link>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Row({
  initials,
  title,
  subtitle,
  children,
}: {
  initials: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 border-b last:border-0">
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-medium truncate">{title}</p>
          <p className="text-sm text-muted-foreground truncate">{subtitle}</p>
        </div>
      </div>
      <div className="text-right shrink-0 space-y-1">{children}</div>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="py-10 text-center text-muted-foreground">
      <CheckCircle2 className="h-10 w-10 mx-auto mb-3 opacity-50" />
      <p>{text}</p>
    </div>
  );
}

const alertTones = {
  warning: 'bg-medical-warning-light border-medical-warning/30 text-amber-700 dark:text-medical-warning',
  secondary: 'bg-medical-secondary-light border-medical-secondary/30 text-blue-700 dark:text-medical-secondary',
  success: 'bg-medical-success-light border-medical-success/30 text-green-700 dark:text-medical-success',
};

function Alert({
  tone,
  icon: Icon,
  title,
  children,
}: {
  tone: keyof typeof alertTones;
  icon: ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`p-4 rounded-xl border animate-slide-up ${alertTones[tone]}`}>
      <div className="flex items-start gap-3">
        <Icon className="h-5 w-5 mt-0.5 shrink-0" />
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-foreground/75">{children}</p>
        </div>
      </div>
    </div>
  );
}
