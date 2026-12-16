import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Montant en dinars tunisiens, ex. « 1 250 TND ». */
export function formatTND(amount: number): string {
  return `${amount.toLocaleString('fr-FR', { maximumFractionDigits: 3 })} TND`;
}

/** Date AAAA-MM-JJ affichée au format français (JJ/MM/AAAA), sans décalage de fuseau. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR');
}
