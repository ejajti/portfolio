import type { Jezik } from "./i18n";
import { tekstovi } from "./tekstovi";
import {
  TIPOVI_INTERESOVANJA,
  type KontaktFormErrors,
  type Poruka,
  type TipInteresovanja,
} from "./types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ValidacijaRezultat {
  errors: KontaktFormErrors;
  values: Poruka;
}

/** Izvlači i validira polja kontakt forme; poruke o grešci su na jeziku strane. */
export function validateKontaktForm(formData: FormData, jezik: Jezik): ValidacijaRezultat {
  const t = tekstovi[jezik].kontakt.greske;
  const polje = (naziv: string) => String(formData.get(naziv) ?? "").trim();

  const values: Poruka = {
    ime: polje("ime"),
    email: polje("email"),
    poruka: polje("poruka"),
    tip_interesovanja: polje("tip_interesovanja") as TipInteresovanja,
  };

  const errors: KontaktFormErrors = {};
  // Prelom reda u imenu bi ušao u naslov emaila, pa se odbija.
  if (values.ime.length < 2 || values.ime.length > 100 || /[\r\n]/.test(values.ime)) errors.ime = t.ime;
  if (values.email.length > 254 || !EMAIL_REGEX.test(values.email)) errors.email = t.email;
  if (values.poruka.length < 10) errors.poruka = t.poruka;
  else if (values.poruka.length > 5000) errors.poruka = t.porukaDuga;
  if (!TIPOVI_INTERESOVANJA.includes(values.tip_interesovanja)) errors.tip_interesovanja = t.tip;

  return { errors, values };
}

export function hasErrors(errors: KontaktFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
