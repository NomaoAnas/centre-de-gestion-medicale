import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Empty, Initials, PageHeader, Panel, StatStrip, type StatItem } from '@/components/dashboard/Parts';
import { AppointmentStatus } from '@/components/dashboard/Status';
import {
  isoDate,
  mockAppointments,
  mockDoctors,
  mockInvoices,
  mockMedicalHistory,
  mockMedications,
  mockPatients,
} from '@/data/mockData';
import { cn, formatDate, formatTND } from '@/lib/utils';
import type { Appointment } from '@/types';

const LOW_STOCK = 100;
const sum = (values: number[]) => values.reduce((acc, v) => acc + v, 0);
const byDateTime = (a: Appointment, b: Appointment) => `${a.date} ${a.heure}`.localeCompare(`${b.date} ${b.heure}`);

const intro: Record<string, string> = {
  receptionist: "Les arrivées du jour et les rendez-vous à venir.",
  doctor: 'Votre planning du jour et vos prochains patients.',
  director: "L'activité du centre aujourd'hui.",
  pharmacist: 'L’état du stock de la pharmacie.',
  cashier: 'Les factures du jour et ce qui reste à encaisser.',
  patient: 'Vos rendez-vous, votre dossier et vos factures.',
};

export default function Dashboard() {
  const { user } = useAuth();
  const today = isoDate(0);
  const role = user?.role ?? 'patient';

  const visible = mockAppointments.filter((a) => {
    if (role === 'patient') return a.patientId === user?.patientId;
    if (role === 'doctor') return a.doctorId === user?.doctorId;
    return true;
  });
  const todayList = visible.filter((a) => a.date === today).sort(byDateTime);
  const upcoming = visible.filter((a) => a.status === 'scheduled' && a.date >= today).sort(byDateTime);
  const completed = visible.filter((a) => a.status === 'completed');

  const pending = mockInvoices.filter((i) => i.status === 'pending');
  const paid = mockInvoices.filter((i) => i.status === 'paid');
  const lowStock = mockMedications.filter((m) => m.quantite < LOW_STOCK).sort((a, b) => a.quantite - b.quantite);
  const outOfStock = lowStock.filter((m) => m.quantite === 0);

  const stats: StatItem[] = (() => {
    switch (role) {
      case 'receptionist':
        return [
          { label: "Rendez-vous aujourd'hui", value: todayList.length, hint: `${todayList.filter((a) => a.status === 'completed').length} déjà vus` },
          { label: 'À venir', value: upcoming.length },
          { label: 'Patients enregistrés', value: mockPatients.length },
          { label: 'Médecins', value: mockDoctors.length },
        ];
      case 'doctor':
        return [
          { label: "Patients aujourd'hui", value: todayList.length },
          { label: 'À venir', value: upcoming.length },
          { label: 'Consultations terminées', value: completed.length },
          { label: 'Patients suivis', value: new Set(visible.map((a) => a.patientId)).size },
        ];
      case 'director':
        return [
          { label: "Rendez-vous aujourd'hui", value: todayList.length },
          { label: 'Patients', value: mockPatients.length },
          { label: 'Médecins', value: mockDoctors.length },
          { label: 'Encaissé', value: formatTND(sum(paid.map((i) => i.montant))), hint: `${formatTND(sum(pending.map((i) => i.montant)))} en attente` },
        ];
      case 'pharmacist':
        return [
          { label: 'Médicaments', value: mockMedications.length },
          { label: 'Unités en stock', value: sum(mockMedications.map((m) => m.quantite)).toLocaleString('fr-FR') },
          { label: 'Sous le seuil', value: lowStock.length, tone: lowStock.length ? 'warn' : 'default', hint: `Seuil : ${LOW_STOCK} unités` },
          { label: 'En rupture', value: outOfStock.length, tone: outOfStock.length ? 'bad' : 'default' },
        ];
      case 'cashier':
        return [
          { label: 'Factures', value: mockInvoices.length },
          { label: 'En attente', value: pending.length, tone: pending.length ? 'warn' : 'default' },
          { label: 'Encaissé', value: formatTND(sum(paid.map((i) => i.montant))) },
          { label: 'Reste à encaisser', value: formatTND(sum(pending.map((i) => i.montant))) },
        ];
      default: {
        const mine = mockInvoices.filter((i) => i.patientId === user?.patientId);
        return [
          { label: 'Rendez-vous à venir', value: upcoming.length },
          { label: 'Consultations passées', value: completed.length },
          { label: 'Entrées du dossier', value: mockMedicalHistory.filter((h) => h.patientId === user?.patientId).length },
          { label: 'Factures à régler', value: mine.filter((i) => i.status === 'pending').length, tone: mine.some((i) => i.status === 'pending') ? 'warn' : 'default' },
        ];
      }
    }
  })();

  // Points à surveiller, selon le métier
  const watch: { text: string; to?: string; tone: 'warn' | 'bad' }[] = [];
  if ((role === 'pharmacist' || role === 'director') && outOfStock.length) {
    watch.push({ text: `${outOfStock.length} médicament${outOfStock.length > 1 ? 's' : ''} en rupture`, tone: 'bad', to: role === 'pharmacist' ? '/dashboard/pharmacy' : undefined });
  }
  if ((role === 'pharmacist' || role === 'director') && lowStock.length - outOfStock.length > 0) {
    watch.push({ text: `${lowStock.length - outOfStock.length} médicaments sous le seuil de stock`, tone: 'warn', to: role === 'pharmacist' ? '/dashboard/pharmacy' : undefined });
  }
  if ((role === 'cashier' || role === 'director') && pending.length) {
    watch.push({ text: `${pending.length} factures en attente de paiement`, tone: 'warn', to: role === 'cashier' ? '/dashboard/invoices' : undefined });
  }
  if (role === 'receptionist' || role === 'doctor') {
    const late = todayList.filter((a) => a.status === 'scheduled' && a.heure < new Date().toTimeString().slice(0, 5));
    if (late.length) watch.push({ text: `${late.length} rendez-vous du jour passés sans être clôturés`, tone: 'warn', to: '/dashboard/appointments' });
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader title={`Bonjour, ${user?.prenom ?? ''}`} description={intro[role]} />

        <StatStrip items={stats} />

        <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
          <MainList role={role} todayList={todayList} upcoming={upcoming} lowStock={lowStock} pending={pending} />

          <div className="space-y-6">
            {role !== 'patient' && (
              <Panel title="À surveiller">
                {watch.length === 0 ? (
                  <Empty>Rien à signaler pour l'instant.</Empty>
                ) : (
                  <ul className="divide-y">
                    {watch.map((w) => {
                      const content = (
                        <>
                          <AlertTriangle className={cn('h-4 w-4 shrink-0', w.tone === 'bad' ? 'text-destructive' : 'text-warn')} />
                          <span className="flex-1 text-sm font-bold">{w.text}</span>
                          {w.to && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
                        </>
                      );
                      return (
                        <li key={w.text}>
                          {w.to ? (
                            <Link to={w.to} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40">{content}</Link>
                          ) : (
                            <div className="flex items-center gap-3 px-5 py-3.5">{content}</div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </Panel>
            )}

            {role === 'director' && <LoadByDoctor />}

            {role === 'patient' && <RecentRecord patientId={user?.patientId} />}

            {(role === 'receptionist' || role === 'doctor') && (
              <Panel
                title="Prochains jours"
                action={
                  <Link to="/dashboard/appointments" className="text-sm font-bold text-primary hover:underline">
                    Tout voir
                  </Link>
                }
              >
                {upcoming.filter((a) => a.date > today).length === 0 ? (
                  <Empty>Aucun rendez-vous prévu.</Empty>
                ) : (
                  <ul className="divide-y">
                    {upcoming
                      .filter((a) => a.date > today)
                      .slice(0, 5)
                      .map((a) => (
                        <li key={a.id} className="flex items-baseline gap-4 px-5 py-3">
                          <span className="w-[92px] shrink-0 text-sm font-bold tabular">{formatDate(a.date)}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold">
                              {a.patient?.prenom} {a.patient?.nom}
                            </span>
                            <span className="block truncate text-[13px] text-muted-foreground">{a.heure} · {a.motif}</span>
                          </span>
                        </li>
                      ))}
                  </ul>
                )}
              </Panel>
            )}

            {role === 'cashier' && (
              <Panel title="Derniers paiements">
                <ul className="divide-y">
                  {paid
                    .slice()
                    .sort((a, b) => b.date.localeCompare(a.date))
                    .slice(0, 5)
                    .map((i) => (
                      <li key={i.id} className="flex items-center gap-4 px-5 py-3">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold">{i.patient?.prenom} {i.patient?.nom}</span>
                          <span className="block text-[13px] text-muted-foreground tabular">{formatDate(i.date)}</span>
                        </span>
                        <span className="text-sm font-bold tabular">{formatTND(i.montant)}</span>
                      </li>
                    ))}
                </ul>
              </Panel>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function MainList({
  role,
  todayList,
  upcoming,
  lowStock,
  pending,
}: {
  role: string;
  todayList: Appointment[];
  upcoming: Appointment[];
  lowStock: typeof mockMedications;
  pending: typeof mockInvoices;
}) {
  if (role === 'pharmacist') {
    return (
      <Panel title="Stock à réapprovisionner" action={<Link to="/dashboard/pharmacy" className="text-sm font-bold text-primary hover:underline">Gérer le stock</Link>}>
        {lowStock.length === 0 ? (
          <Empty>Tous les médicaments sont au-dessus du seuil.</Empty>
        ) : (
          <ul className="divide-y">
            {lowStock.map((m) => (
              <li key={m.id} className="flex items-center gap-4 px-5 py-3">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{m.nomMedicament}</span>
                  <span className="block text-[13px] text-muted-foreground">{m.referenceMedicament}</span>
                </span>
                <StockGauge value={m.quantite} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    );
  }

  if (role === 'cashier') {
    return (
      <Panel title="Factures en attente" action={<Link to="/dashboard/invoices" className="text-sm font-bold text-primary hover:underline">Facturation</Link>}>
        {pending.length === 0 ? (
          <Empty>Toutes les factures sont réglées.</Empty>
        ) : (
          <ul className="divide-y">
            {pending.map((i) => (
              <li key={i.id} className="flex items-center gap-4 px-5 py-3">
                <Initials first={i.patient?.prenom} last={i.patient?.nom} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{i.patient?.prenom} {i.patient?.nom}</span>
                  <span className="block truncate text-[13px] text-muted-foreground">{i.description}</span>
                </span>
                <span className="text-right">
                  <span className="block text-sm font-bold tabular">{formatTND(i.montant)}</span>
                  <span className="block text-[13px] text-muted-foreground tabular">{formatDate(i.date)}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    );
  }

  const isPatient = role === 'patient';
  const list = isPatient ? upcoming : todayList;
  return (
    <Panel
      title={isPatient ? 'Mes rendez-vous à venir' : "Planning d'aujourd'hui"}
      action={
        role === 'director' ? undefined : (
          <Link to={isPatient ? '/dashboard/my-appointments' : '/dashboard/appointments'} className="text-sm font-bold text-primary hover:underline">
            {isPatient ? 'Mes rendez-vous' : 'Tous les rendez-vous'}
          </Link>
        )
      }
    >
      {list.length === 0 ? (
        <Empty>{isPatient ? 'Aucun rendez-vous à venir.' : "Aucun rendez-vous aujourd'hui."}</Empty>
      ) : (
        <ol className="divide-y">
          {list.map((a) => (
            <li key={a.id} className={cn('flex items-center gap-4 px-5 py-3', a.status !== 'scheduled' && 'text-muted-foreground')}>
              <span className="w-[52px] shrink-0 text-[15px] font-bold tabular text-foreground">{isPatient ? formatDate(a.date).slice(0, 5) : a.heure}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-foreground">
                  {isPatient ? `Dr ${a.doctor?.prenom} ${a.doctor?.nom}` : `${a.patient?.prenom} ${a.patient?.nom}`}
                </span>
                <span className="block truncate text-[13px] text-muted-foreground">
                  {a.motif}
                  {role !== 'doctor' && !isPatient && ` · Dr ${a.doctor?.nom}`}
                </span>
              </span>
              <AppointmentStatus status={a.status} />
            </li>
          ))}
        </ol>
      )}
    </Panel>
  );
}

function StockGauge({ value }: { value: number }) {
  const pct = Math.min(100, (value / LOW_STOCK) * 100);
  return (
    <span className="flex w-[150px] shrink-0 items-center gap-3">
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
        <span className={cn('block h-full rounded-full', value === 0 ? 'bg-destructive' : 'bg-warn')} style={{ width: `${Math.max(pct, value === 0 ? 0 : 4)}%` }} />
      </span>
      <span className={cn('w-12 text-right text-sm font-bold tabular', value === 0 && 'text-destructive')}>{value === 0 ? 'Rupture' : value}</span>
    </span>
  );
}

/** Rendez-vous des 30 derniers et 7 prochains jours, par médecin. */
function LoadByDoctor() {
  const from = isoDate(-30);
  const to = isoDate(7);
  const rows = mockDoctors
    .map((d) => ({
      d,
      n: mockAppointments.filter((a) => a.doctorId === d.id && a.date >= from && a.date <= to && a.status !== 'cancelled').length,
    }))
    .sort((a, b) => b.n - a.n);
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <Panel title="Rendez-vous par médecin">
      <p className="px-5 pt-3 text-[13px] text-muted-foreground">30 derniers jours et 7 prochains, hors annulations.</p>
      <ul className="space-y-3 px-5 py-4">
        {rows.map(({ d, n }) => (
          <li key={d.id} className="group" title={`Dr ${d.prenom} ${d.nom} : ${n} rendez-vous`}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="truncate">
                <span className="font-bold">Dr {d.nom}</span>
                <span className="text-muted-foreground"> · {d.specialite}</span>
              </span>
              <span className="font-bold tabular">{n}</span>
            </div>
            <div className="mt-1.5 h-2 rounded-sm bg-muted" aria-hidden>
              <div className="h-full rounded-sm bg-primary transition-opacity group-hover:opacity-80" style={{ width: `${(n / max) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function RecentRecord({ patientId }: { patientId?: string }) {
  const entries = mockMedicalHistory
    .filter((h) => h.patientId === patientId)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  return (
    <Panel title="Mon dossier" action={<Link to="/dashboard/medical-records/me" className="text-sm font-bold text-primary hover:underline">Ouvrir</Link>}>
      {entries.length === 0 ? (
        <Empty>Votre dossier est vide.</Empty>
      ) : (
        <ul className="divide-y">
          {entries.map((h) => (
            <li key={h.id} className="flex items-baseline gap-4 px-5 py-3">
              <span className="w-[92px] shrink-0 text-sm font-bold tabular">{formatDate(h.date)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">{h.titre}</span>
                <span className="block truncate text-[13px] text-muted-foreground">{h.type}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
