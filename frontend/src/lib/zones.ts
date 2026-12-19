import type { UserRole } from '@/types';

/** Les zones du centre, comme sur la signalétique d'un établissement de soins. */
export type ZoneKey = 'a' | 'b' | 'c' | 'd' | 'e';

export interface Zone {
  key: ZoneKey;
  letter: string;
  name: string;
  /** Ce qui s'y passe, en une ligne. */
  summary: string;
}

export const ZONES: Zone[] = [
  { key: 'a', letter: 'A', name: 'Accueil et rendez-vous', summary: 'Enregistrement des patients, prise et suivi des rendez-vous.' },
  { key: 'b', letter: 'B', name: 'Consultations', summary: 'Consultations, notes du médecin et dossiers médicaux.' },
  { key: 'c', letter: 'C', name: 'Pharmacie', summary: 'Inventaire des médicaments et alertes de stock.' },
  { key: 'd', letter: 'D', name: 'Caisse', summary: 'Factures, paiements et montants restant à encaisser.' },
  { key: 'e', letter: 'E', name: 'Direction', summary: 'Médecins, comptes utilisateurs et activité du centre.' },
];

export const zoneOf = (key: ZoneKey) => ZONES.find((z) => z.key === key)!;

/** Zone de travail de chaque rôle. Le patient n'a pas de zone : il circule entre elles. */
export const ROLE_ZONE: Record<UserRole, ZoneKey | null> = {
  receptionist: 'a',
  doctor: 'b',
  pharmacist: 'c',
  cashier: 'd',
  director: 'e',
  patient: null,
};

export const zoneBg: Record<ZoneKey, string> = {
  a: 'bg-zone-a',
  b: 'bg-zone-b',
  c: 'bg-zone-c',
  d: 'bg-zone-d',
  e: 'bg-zone-e',
};

export const zoneText: Record<ZoneKey, string> = {
  a: 'text-zone-a',
  b: 'text-zone-b',
  c: 'text-zone-c',
  d: 'text-zone-d',
  e: 'text-zone-e',
};
