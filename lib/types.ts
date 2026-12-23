/**
 * Deljeni tipovi za kontakt formu.
 */

/** Vrednosti polja `tip_interesovanja` u kontakt formi. */
export type TipInteresovanja = "posao" | "pitanje" | "drugo";

export const TIPOVI_INTERESOVANJA: { value: TipInteresovanja; label: string }[] = [
  { value: "posao", label: "Imam otvorenu poziciju" },
  { value: "pitanje", label: "Imam pitanje o projektu" },
  { value: "drugo", label: "Nešto drugo" },
];

/** Struktura poruke iz kontakt forme. */
export interface Poruka {
  ime: string;
  email: string;
  poruka: string;
  tip_interesovanja: TipInteresovanja;
}

/** Greške po polju, vraćene iz validacije forme. */
export interface KontaktFormErrors {
  ime?: string;
  email?: string;
  poruka?: string;
  tip_interesovanja?: string;
}

/** Stanje koje `posaljiPoruku` Server Action vraća `useActionState` hook-u. */
export interface KontaktFormState {
  success: boolean;
  message: string;
  errors?: KontaktFormErrors;
}
