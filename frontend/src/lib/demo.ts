import type { ZoneKey } from '@/lib/zones';

export interface DemoAccount {
  email: string;
  role: string;
  name: string;
  zone: ZoneKey | null;
  does: string;
}

/** Comptes de démonstration (fictifs). Le mot de passe n'est pas vérifié. */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  { email: 'reception@clinique.tn', role: 'Réceptionniste', name: 'Amira Trabelsi', zone: 'a', does: 'Enregistre les patients et organise les rendez-vous.' },
  { email: 'docteur@clinique.tn', role: 'Médecin', name: 'Dr Nizar Chaabane', zone: 'b', does: 'Consulte son planning et tient les dossiers médicaux.' },
  { email: 'pharmacien@clinique.tn', role: 'Pharmacien', name: 'Walid Jaziri', zone: 'c', does: 'Gère le stock de médicaments.' },
  { email: 'caissier@clinique.tn', role: 'Caissier', name: 'Rim Ayari', zone: 'd', does: 'Émet les factures et enregistre les paiements.' },
  { email: 'directeur@clinique.tn', role: 'Direction', name: 'Hela Mansour', zone: 'e', does: 'Supervise les médecins, les comptes et l’activité.' },
  { email: 'patient@clinique.tn', role: 'Patient', name: 'Sami Gharbi', zone: null, does: 'Retrouve ses rendez-vous, son dossier et ses factures.' },
];
