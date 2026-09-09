"use server";

import { createResendClient, RESEND_FROM_ADDRESS, RESEND_TO_ADDRESS } from "@/lib/resend/client";
import { validateKontaktForm, hasErrors } from "@/lib/validation";
import type { KontaktFormState } from "@/lib/types";

/**
 * Server Action za kontakt formu.
 * 1. Validira polja.
 * 2. Šalje poruku kao email notifikaciju preko Resend-a.
 *
 * Email je jedini zapis dolazne poruke, pa je slanje obavezan korak — ako
 * ne uspe, korisniku vraćamo grešku da pokuša ponovo ili piše direktno.
 */
export async function posaljiPoruku(
  _prevState: KontaktFormState,
  formData: FormData
): Promise<KontaktFormState> {
  const { errors, values } = validateKontaktForm(formData);

  if (hasErrors(errors)) {
    return {
      success: false,
      message: "Proverite označena polja i pokušajte ponovo.",
      errors,
    };
  }

  const neuspeh: KontaktFormState = {
    success: false,
    message:
      "Došlo je do greške prilikom slanja poruke. Pokušajte ponovo ili mi pišite direktno na email.",
  };

  try {
    const resend = createResendClient();
    const { data, error } = await resend.emails.send({
      from: RESEND_FROM_ADDRESS,
      to: RESEND_TO_ADDRESS,
      replyTo: values.email,
      subject: `Nova poruka sa sajta — ${values.ime}`,
      text: `Ime: ${values.ime}\nEmail: ${values.email}\nTip interesovanja: ${values.tip_interesovanja}\n\nPoruka:\n${values.poruka}`,
    });

    // Resend SDK ne baca izuzetak na API greške (npr. neverifikovan domen,
    // pogrešan "from", loš API ključ) — grešku vraća kao `error` polje u
    // rezolvovanom odgovoru, pa se mora eksplicitno proveriti.
    if (error) {
      console.error(
        "Resend API greška pri slanju poruke:",
        JSON.stringify(error, null, 2)
      );
      return neuspeh;
    }

    console.log("Resend notifikacija poslata, id:", data?.id);
  } catch (error) {
    console.error("Neočekivana greška pri slanju poruke preko Resend-a:", error);
    return neuspeh;
  }

  return {
    success: true,
    message: "Hvala! Poruka je uspešno poslata — javiću vam se uskoro.",
  };
}
