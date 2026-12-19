import { Patient, Doctor, Appointment, MedicalHistory, Medication, Invoice, User } from '@/types';

/*
 * Données de démonstration (fictives).
 * Les dates sont calculées par rapport au jour courant pour que la démo reste
 * toujours à jour : rendez-vous du jour, factures de la semaine, etc.
 */

/** Date au format AAAA-MM-JJ, décalée de `offset` jours par rapport à aujourd'hui (heure locale). */
export function isoDate(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const daysAgo = (n: number) => new Date(`${isoDate(-n)}T09:00:00`);

export const mockUsers: User[] = [
  { id: '1', email: 'reception@clinique.tn', role: 'receptionist', nom: 'Trabelsi', prenom: 'Amira', telephone: '20 145 302', createdAt: daysAgo(210) },
  { id: '2', email: 'patient@clinique.tn', role: 'patient', nom: 'Gharbi', prenom: 'Sami', telephone: '22 318 640', createdAt: daysAgo(95), patientId: '1' },
  { id: '3', email: 'docteur@clinique.tn', role: 'doctor', nom: 'Chaabane', prenom: 'Nizar', telephone: '98 402 117', createdAt: daysAgo(240), doctorId: '1' },
  { id: '4', email: 'directeur@clinique.tn', role: 'director', nom: 'Mansour', prenom: 'Hela', telephone: '21 560 984', createdAt: daysAgo(300) },
  { id: '5', email: 'pharmacien@clinique.tn', role: 'pharmacist', nom: 'Jaziri', prenom: 'Walid', telephone: '55 207 431', createdAt: daysAgo(180) },
  { id: '6', email: 'caissier@clinique.tn', role: 'cashier', nom: 'Ayari', prenom: 'Rim', telephone: '29 774 016', createdAt: daysAgo(150) },
];

export const mockPatients: Patient[] = [
  {
    id: '1',
    numero_cin: '08452137',
    nom: 'Gharbi',
    prenom: 'Sami',
    date_naissance: '1986-03-15',
    telephone: '22 318 640',
    ville: 'Tunis',
    adresse: '14 rue de Marseille',
    email: 'sami.gharbi@exemple.tn',
    sexe: 'M',
    groupe_sanguin: 'A+',
  },
  {
    id: '2',
    numero_cin: '11905364',
    nom: 'Belhadj',
    prenom: 'Ines',
    date_naissance: '1992-07-22',
    telephone: '27 640 815',
    ville: 'Sousse',
    adresse: '8 avenue Léopold Sédar Senghor',
    email: 'ines.belhadj@exemple.tn',
    sexe: 'F',
    groupe_sanguin: 'O+',
  },
  {
    id: '3',
    numero_cin: '06218790',
    nom: 'Mejri',
    prenom: 'Karim',
    date_naissance: '1979-11-08',
    telephone: '50 932 274',
    ville: 'Sfax',
    adresse: '23 route de Gabès',
    email: 'karim.mejri@exemple.tn',
    sexe: 'M',
    groupe_sanguin: 'B-',
  },
  {
    id: '4',
    numero_cin: '13077452',
    nom: 'Haddad',
    prenom: 'Meriem',
    date_naissance: '2001-02-04',
    telephone: '93 115 608',
    ville: 'Monastir',
    adresse: '5 rue Ibn Khaldoun',
    email: 'meriem.haddad@exemple.tn',
    sexe: 'F',
    groupe_sanguin: 'AB+',
  },
];

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    referenceMedecin: 'MED001',
    num_cin: '05731948',
    nom: 'Chaabane',
    prenom: 'Nizar',
    telephone: '98 402 117',
    email: 'n.chaabane@clinique.tn',
    specialite: 'Cardiologue',
    jours_travail: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi'],
  },
  {
    id: '2',
    referenceMedecin: 'MED002',
    num_cin: '09864213',
    nom: 'Karoui',
    prenom: 'Salma',
    telephone: '24 851 390',
    email: 's.karoui@clinique.tn',
    specialite: 'Dermatologue',
    jours_travail: ['Lundi', 'Mercredi', 'Vendredi'],
  },
  {
    id: '3',
    referenceMedecin: 'MED003',
    num_cin: '07329561',
    nom: 'Bouaziz',
    prenom: 'Mehdi',
    telephone: '52 618 044',
    email: 'm.bouaziz@clinique.tn',
    specialite: 'Généraliste',
    jours_travail: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    doctorId: '1',
    date: isoDate(0),
    heure: '09:00',
    motif: 'Contrôle cardiaque annuel',
    status: 'scheduled',
    patient: mockPatients[0],
    doctor: mockDoctors[0],
  },
  {
    id: '2',
    patientId: '2',
    doctorId: '2',
    date: isoDate(0),
    heure: '10:30',
    motif: 'Consultation dermatologique',
    status: 'scheduled',
    patient: mockPatients[1],
    doctor: mockDoctors[1],
  },
  {
    id: '3',
    patientId: '3',
    doctorId: '3',
    date: isoDate(-1),
    heure: '14:00',
    motif: 'Consultation générale',
    status: 'completed',
    notes: 'Bon état général. Prescription de vitamine D.',
    patient: mockPatients[2],
    doctor: mockDoctors[2],
  },
  {
    id: '4',
    patientId: '4',
    doctorId: '3',
    date: isoDate(2),
    heure: '11:15',
    motif: 'Certificat médical',
    status: 'scheduled',
    patient: mockPatients[3],
    doctor: mockDoctors[2],
  },
  {
    id: '5',
    patientId: '1',
    doctorId: '1',
    date: isoDate(-21),
    heure: '15:30',
    motif: 'Électrocardiogramme de suivi',
    status: 'completed',
    notes: 'ECG normal.',
    patient: mockPatients[0],
    doctor: mockDoctors[0],
  },
];

export const mockMedicalHistory: MedicalHistory[] = [
  {
    id: '1',
    patientId: '1',
    type: 'Consultation',
    titre: 'Contrôle tension artérielle',
    detail_evenement: 'Tension légèrement élevée, surveillance recommandée',
    traitement: 'Régime pauvre en sel, activité physique quotidienne',
    date: isoDate(-35),
    doctorId: '1',
  },
  {
    id: '2',
    patientId: '1',
    type: 'Examen',
    titre: 'ECG',
    detail_evenement: 'Électrocardiogramme normal',
    traitement: 'Aucun traitement nécessaire',
    date: isoDate(-21),
    doctorId: '1',
  },
  {
    id: '3',
    patientId: '2',
    type: 'Traitement',
    titre: 'Acné',
    detail_evenement: "Traitement de l'acné modérée",
    traitement: 'Crème rétinoïde, antibiotiques locaux',
    date: isoDate(-18),
    doctorId: '2',
  },
  {
    id: '4',
    patientId: '3',
    type: 'Consultation',
    titre: 'Bilan de santé',
    detail_evenement: 'Bon état général, légère carence en vitamine D',
    traitement: 'Vitamine D 1000 UI, un comprimé par jour pendant trois mois',
    date: isoDate(-1),
    doctorId: '3',
  },
];

export const mockMedications: Medication[] = [
  { id: '1', referenceMedicament: 'MED-001', nomMedicament: 'Paracétamol 500 mg', quantite: 150 },
  { id: '2', referenceMedicament: 'MED-002', nomMedicament: 'Amoxicilline 1 g', quantite: 75 },
  { id: '3', referenceMedicament: 'MED-003', nomMedicament: 'Ibuprofène 400 mg', quantite: 200 },
  { id: '4', referenceMedicament: 'MED-004', nomMedicament: 'Oméprazole 20 mg', quantite: 50 },
  { id: '5', referenceMedicament: 'MED-005', nomMedicament: 'Vitamine D 1000 UI', quantite: 300 },
];

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    patientId: '1',
    montant: 120,
    description: 'Consultation de cardiologie et ECG',
    date: isoDate(-21),
    status: 'paid',
    patient: mockPatients[0],
  },
  {
    id: '2',
    patientId: '2',
    montant: 70,
    description: 'Consultation de dermatologie',
    date: isoDate(-4),
    status: 'pending',
    patient: mockPatients[1],
  },
  {
    id: '3',
    patientId: '3',
    montant: 45,
    description: 'Consultation générale',
    date: isoDate(-1),
    status: 'paid',
    patient: mockPatients[2],
  },
  {
    id: '4',
    patientId: '1',
    montant: 80,
    description: 'Contrôle cardiaque annuel',
    date: isoDate(0),
    status: 'pending',
    patient: mockPatients[0],
  },
];

/* ------------------------------------------------------------------ */
/* Données complémentaires, pour que chaque écran ait de quoi s'afficher. */

const morePatients: Patient[] = [
  ['5', '10394822', 'Chebbi', 'Yasmine', '1995-05-30', '26 487 103', 'Monastir', '12 avenue Habib Bourguiba', 'F', 'A-'],
  ['6', '07756310', 'Ben Ammar', 'Hatem', '1968-09-12', '98 230 576', 'Sousse', '3 rue de Tunis', 'M', 'O-'],
  ['7', '12840197', 'Saidi', 'Nour', '2010-01-19', '55 902 418', 'Mahdia', '41 route de la Corniche', 'F', 'B+'],
  ['8', '09120548', 'Toumi', 'Anis', '1983-12-03', '21 774 650', 'Monastir', '7 rue Ali Belhouane', 'M', 'A+'],
  ['9', '11653087', 'Khelifi', 'Rania', '1990-04-27', '50 316 842', 'Tunis', '19 rue de Palestine', 'F', 'O+'],
  ['10', '05487261', 'Zouari', 'Mohamed', '1957-08-08', '97 105 233', 'Sfax', '5 avenue Majida Boulila', 'M', 'AB-'],
  ['11', '13306574', 'Hammami', 'Sarra', '1999-11-15', '29 648 017', 'Monastir', '22 rue Ibn Sina', 'F', 'A+'],
  ['12', '08941236', 'Ferchichi', 'Bilel', '1976-06-21', '53 287 904', 'Sousse', '9 rue Farhat Hached', 'M', 'B+'],
].map(([id, cin, nom, prenom, dn, tel, ville, adresse, sexe, gs]) => ({
  id, numero_cin: cin, nom, prenom, date_naissance: dn, telephone: tel, ville, adresse,
  email: `${prenom}.${nom}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ /g, '') + '@exemple.tn',
  sexe: sexe as 'M' | 'F', groupe_sanguin: gs,
}));
mockPatients.push(...morePatients);

mockDoctors.push(
  { id: '4', referenceMedecin: 'MED004', num_cin: '06654128', nom: 'Jlassi', prenom: 'Leila', telephone: '20 917 365', email: 'l.jlassi@clinique.tn', specialite: 'Pédiatre', jours_travail: ['Mardi', 'Jeudi', 'Samedi'] },
  { id: '5', referenceMedecin: 'MED005', num_cin: '04418093', nom: 'Dridi', prenom: 'Fares', telephone: '58 330 721', email: 'f.dridi@clinique.tn', specialite: 'Ophtalmologue', jours_travail: ['Lundi', 'Mercredi', 'Samedi'] },
  { id: '6', referenceMedecin: 'MED006', num_cin: '10276584', nom: 'Sassi', prenom: 'Olfa', telephone: '22 506 189', email: 'o.sassi@clinique.tn', specialite: 'Neurologue', jours_travail: ['Mardi', 'Vendredi'] },
);

const P = (id: string) => mockPatients.find((p) => p.id === id)!;
const D = (id: string) => mockDoctors.find((d) => d.id === id)!;

const moreAppointments: [string, string, number, string, string, Appointment['status'], string?][] = [
  ['6', '1', 0, '11:00', 'Douleurs thoraciques à l’effort', 'scheduled'],
  ['5', '3', 0, '08:30', 'Renouvellement d’ordonnance', 'completed', 'Ordonnance renouvelée pour trois mois.'],
  ['9', '3', 0, '15:00', 'Fièvre et toux depuis trois jours', 'scheduled'],
  ['7', '4', 0, '09:30', 'Vaccin de rappel', 'scheduled'],
  ['11', '5', 0, '14:30', 'Baisse de la vision de près', 'scheduled'],
  ['10', '6', 0, '16:00', 'Céphalées récurrentes', 'scheduled'],
  ['8', '1', 1, '10:00', 'Bilan après hypertension', 'scheduled'],
  ['12', '2', 1, '09:00', 'Eczéma des mains', 'scheduled'],
  ['3', '3', 3, '10:45', 'Résultats d’analyses', 'scheduled'],
  ['2', '5', 4, '11:30', 'Contrôle de la vue', 'scheduled'],
  ['5', '6', 6, '09:15', 'Vertiges', 'scheduled'],
  ['9', '2', -2, '16:30', 'Grain de beauté à surveiller', 'completed', 'Lésion bénigne. Contrôle dans un an.'],
  ['6', '1', -3, '10:00', 'Échographie cardiaque', 'completed', 'Fonction ventriculaire normale.'],
  ['12', '3', -4, '08:45', 'Certificat d’aptitude sportive', 'completed', 'Apte.'],
  ['7', '4', -6, '11:00', 'Otite', 'completed', 'Antibiotique pendant sept jours.'],
  ['4', '2', -8, '15:15', 'Consultation dermatologique', 'cancelled'],
  ['10', '1', -10, '09:30', 'Suivi d’arythmie', 'completed', 'Traitement inchangé.'],
];
moreAppointments.forEach(([pid, did, offset, heure, motif, status, notes], i) => {
  mockAppointments.push({
    id: String(6 + i), patientId: pid, doctorId: did, date: isoDate(offset), heure, motif, status,
    ...(notes ? { notes } : {}), patient: P(pid), doctor: D(did),
  });
});

mockMedicalHistory.push(
  { id: '5', patientId: '1', type: 'Examen', titre: 'Bilan lipidique', detail_evenement: 'Cholestérol LDL à la limite supérieure', traitement: 'Contrôle dans six mois', date: isoDate(-60), doctorId: '1' },
  { id: '6', patientId: '1', type: 'Consultation', titre: 'Électrocardiogramme de suivi', detail_evenement: 'ECG normal, rythme sinusal', traitement: 'Poursuite du régime', date: isoDate(-21), doctorId: '1' },
  { id: '7', patientId: '6', type: 'Examen', titre: 'Échographie cardiaque', detail_evenement: 'Fonction ventriculaire gauche conservée', traitement: 'Aucun', date: isoDate(-3), doctorId: '1' },
  { id: '8', patientId: '10', type: 'Traitement', titre: 'Arythmie', detail_evenement: 'Fibrillation auriculaire paroxystique', traitement: 'Bêtabloquant, anticoagulant', date: isoDate(-10), doctorId: '1' },
  { id: '9', patientId: '7', type: 'Traitement', titre: 'Otite moyenne', detail_evenement: 'Otite moyenne aiguë droite', traitement: 'Amoxicilline pendant sept jours', date: isoDate(-6), doctorId: '4' },
);

mockMedications.push(
  { id: '6', referenceMedicament: 'MED-006', nomMedicament: 'Metformine 850 mg', quantite: 120 },
  { id: '7', referenceMedicament: 'MED-007', nomMedicament: 'Amlodipine 5 mg', quantite: 64 },
  { id: '8', referenceMedicament: 'MED-008', nomMedicament: 'Salbutamol inhalateur', quantite: 18 },
  { id: '9', referenceMedicament: 'MED-009', nomMedicament: 'Bisoprolol 2,5 mg', quantite: 0 },
  { id: '10', referenceMedicament: 'MED-010', nomMedicament: 'Cétirizine 10 mg', quantite: 240 },
  { id: '11', referenceMedicament: 'MED-011', nomMedicament: 'Sérum physiologique 5 ml', quantite: 410 },
  { id: '12', referenceMedicament: 'MED-012', nomMedicament: 'Azithromycine 250 mg', quantite: 36 },
);

const moreInvoices: [string, number, string, number, Invoice['status']][] = [
  ['5', 45, 'Renouvellement d’ordonnance', 0, 'paid'],
  ['9', 70, 'Consultation dermatologique', -2, 'paid'],
  ['6', 150, 'Échographie cardiaque', -3, 'pending'],
  ['12', 35, 'Certificat d’aptitude sportive', -4, 'paid'],
  ['7', 50, 'Consultation pédiatrique', -6, 'paid'],
  ['10', 80, 'Suivi cardiologique', -10, 'pending'],
  ['3', 25, 'Lecture de résultats d’analyses', -12, 'paid'],
];
moreInvoices.forEach(([pid, montant, description, offset, status], i) => {
  mockInvoices.push({ id: String(5 + i), patientId: pid, montant, description, date: isoDate(offset), status, patient: P(pid) });
});
