"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createResendClient, RESEND_FROM_ADDRESS, RESEND_TO_ADDRESS } from "@/lib/resend/client";
import { validateKontaktForm, hasErrors } from "@/lib/validation";
import type { KontaktFormState } from "@/lib/types";

/**
 * Server Action za kontakt formu.
 * 1. Validira polja.
 * 2. Upisuje poruku u Supabase tabelu `poruke`.
 * 3. Šalje email notifikaciju preko Resend-a (best-effort — ako ovaj korak
 *    ne uspe, korisniku i dalje javljamo uspeh jer je poruka već sačuvana).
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

  try {
    const supabase = createSupabaseServerClient();
    const { error } = await supabase.from("poruke").insert({
      ime: values.ime,
      email: values.email,
      poruka: values.poruka,
      tip_interesovanja: values.tip_interesovanja,
    });

    if (error) {
      console.error("Greška pri upisu poruke u Supabase:", error);
      return {
        success: false,
        message:
          "Došlo je do greške prilikom slanja poruke. Pokušajte ponovo ili mi pišite direktno na email.",
      };
    }
  } catch (error) {
    console.error("Neočekivana greška pri upisu poruke:", error);
    return {
      success: false,
      message:
        "Došlo je do greške prilikom slanja poruke. Pokušajte ponovo ili mi pišite direktno na email.",
    };
  }

  try {
    const resend = createResendClient();
    await resend.emails.send({
      from: RESEND_FROM_ADDRESS,
      to: RESEND_TO_ADDRESS,
      replyTo: values.email,
      subject: `Nova poruka sa sajta — ${values.ime}`,
      text: `Ime: ${values.ime}\nEmail: ${values.email}\nTip interesovanja: ${values.tip_interesovanja}\n\nPoruka:\n${values.poruka}`,
    });
  } catch (error) {
    // Ne-fatalna greška — poruka je već sačuvana u bazi.
    console.error("Greška pri slanju email notifikacije preko Resend-a:", error);
  }

  return {
    success: true,
    message: "Hvala! Poruka je uspešno poslata — javiću vam se uskoro.",
  };
}
