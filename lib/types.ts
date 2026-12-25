/** Deljeni tipovi za kontakt formu. */
export const TIPOVI_INTERESOVANJA = ["posao", "pitanje", "drugo"] as const;

/** Vrednosti polja `tip_interesovanja` u kontakt formi. */
export type TipInteresovanja = (typeof TIPOVI_INTERESOVANJA)[number];

export interface Poruka {
  ime: string;
  email: string;
  poruka: string;
  tip_interesovanja: TipInteresovanja;
}

/** Greške po polju, vraćene iz validacije forme. */
export type KontaktFormErrors = Partial<Record<keyof Poruka, string>>;

/** Stanje koje `posaljiPoruku` Server Action vraća `useActionState` hook-u. */
export interface KontaktFormState {
  success: boolean;
  message: string;
  errors?: KontaktFormErrors;
  /** Uneto se vraća da posetilac posle greške ne kuca sve ponovo. */
  values?: Poruka;
}
