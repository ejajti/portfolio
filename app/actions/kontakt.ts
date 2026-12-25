"use server";

import { createResendClient, RESEND_FROM_ADDRESS, RESEND_TO_ADDRESS } from "@/lib/resend/client";
import { tekstovi } from "@/lib/tekstovi";
import { hasErrors, validateKontaktForm } from "@/lib/validation";
import type { KontaktFormState } from "@/lib/types";

/**
 * Server Action za kontakt formu: validira polja, pa šalje poruku na email.
 *
 * Email je jedini zapis dolazne poruke, pa je slanje obavezan korak: ako ne
 * uspe, posetilac dobija grešku i tekst koji je uneo.
 */
export async function posaljiPoruku(
  _prevState: KontaktFormState,
  formData: FormData
): Promise<KontaktFormState> {
  const jezik = formData.get("jezik") === "en" ? "en" : "sr";
  const t = tekstovi[jezik].kontakt;
  const { errors, values } = validateKontaktForm(formData, jezik);

  if (hasErrors(errors)) {
    return { success: false, message: t.greskaForme, errors, values };
  }

  const neuspeh: KontaktFormState = { success: false, message: t.greskaSlanja, values };

  try {
    const resend = createResendClient();
    const { data, error } = await resend.emails.send({
      from: RESEND_FROM_ADDRESS,
      to: RESEND_TO_ADDRESS,
      replyTo: values.email,
      subject: `Nova poruka sa sajta: ${values.ime}`,
      text: `Ime: ${values.ime}\nEmail: ${values.email}\nRazlog: ${tekstovi.sr.kontakt.razlozi[values.tip_interesovanja]}\nJezik strane: ${jezik}\n\nPoruka:\n${values.poruka}`,
    });

    // Resend SDK ne baca izuzetak na API greške (neverifikovan domen, loš
    // ključ), nego ih vraća u polju `error`.
    if (error) {
      console.error("Resend API greška pri slanju poruke:", error.name, error.message);
      return neuspeh;
    }

    console.log("Resend notifikacija poslata, id:", data?.id);
  } catch (error) {
    console.error("Neočekivana greška pri slanju poruke preko Resend-a:", error);
    return neuspeh;
  }

  return { success: true, message: t.uspeh };
}
