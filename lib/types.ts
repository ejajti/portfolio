/**
 * Deljeni tipovi za kontakt formu.
 */

/**
 * Vrednosti polja `tip_interesovanja` u kontakt formi.
 *
 * PLACEHOLDER: ove vrednosti (i njihove labele u ContactForm-u) su predlog
 * za tipičan freelance portfolio sajt. Zameniti po potrebi da odgovaraju
 * stvarnim opcijama koje želiš da nudiš posetiocima.
 */
export type TipInteresovanja = "projekat" | "posao" | "saradnja" | "drugo";

export const TIPOVI_INTERESOVANJA: { value: TipInteresovanja; label: string }[] = [
  { value: "projekat", label: "Imam projekat za realizaciju" },
  { value: "posao", label: "Nudim stalni angažman / posao" },
  { value: "saradnja", label: "Predlažem saradnju" },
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
