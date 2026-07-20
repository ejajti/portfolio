/**
 * Jednostavna, bez-zavisnosti validacija podataka iz kontakt forme.
 */
import type { KontaktFormErrors, Poruka, TipInteresovanja } from "./types";

const DOZVOLJENI_TIPOVI: TipInteresovanja[] = ["projekat", "posao", "saradnja", "drugo"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateIme(ime: string): string | undefined {
  if (!ime.trim()) return "Ime je obavezno polje.";
  if (ime.trim().length < 2) return "Ime mora imati bar 2 karaktera.";
  if (ime.trim().length > 100) return "Ime je predugačko.";
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Email je obavezno polje.";
  if (!EMAIL_REGEX.test(email.trim())) return "Unesite ispravnu email adresu.";
  return undefined;
}

export function validatePoruka(poruka: string): string | undefined {
  if (!poruka.trim()) return "Poruka je obavezno polje.";
  if (poruka.trim().length < 10) return "Poruka je prekratka — opišite malo detaljnije (bar 10 karaktera).";
  if (poruka.trim().length > 5000) return "Poruka je predugačka.";
  return undefined;
}

export function validateTipInteresovanja(tip: string): string | undefined {
  if (!tip.trim()) return "Izaberite tip interesovanja.";
  if (!DOZVOLJENI_TIPOVI.includes(tip as TipInteresovanja)) {
    return "Izabrana vrednost nije validna.";
  }
  return undefined;
}

interface ValidacijaRezultat {
  errors: KontaktFormErrors;
  values: Poruka;
}

/** Izvlači i validira polja iz FormData objekta kontakt forme. */
export function validateKontaktForm(formData: FormData): ValidacijaRezultat {
  const ime = String(formData.get("ime") ?? "");
  const email = String(formData.get("email") ?? "");
  const poruka = String(formData.get("poruka") ?? "");
  const tip_interesovanja = String(formData.get("tip_interesovanja") ?? "");

  const errors: KontaktFormErrors = {
    ime: validateIme(ime),
    email: validateEmail(email),
    poruka: validatePoruka(poruka),
    tip_interesovanja: validateTipInteresovanja(tip_interesovanja),
  };

  return {
    errors,
    values: {
      ime: ime.trim(),
      email: email.trim(),
      poruka: poruka.trim(),
      tip_interesovanja: tip_interesovanja as TipInteresovanja,
    },
  };
}

export function hasErrors(errors: KontaktFormErrors): boolean {
  return Object.values(errors).some((poruka) => Boolean(poruka));
}
