import { Resend } from "resend";

/**
 * Resend klijent za slanje notifikacija kada neko pošalje kontakt formu.
 * Koristi RESEND_API_KEY iz .env.local.
 */
export function createResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("Nedostaje RESEND_API_KEY env promenljiva.");
  }

  return new Resend(apiKey);
}

/**
 * PLACEHOLDER: Resend nalog bez verifikovanog domena može da šalje samo
 * sa "onboarding@resend.dev" adrese. Kada se verifikuje pravi domen
 * (npr. kontakt@tvoj-domen.rs), zameniti ovu vrednost.
 */
export const RESEND_FROM_ADDRESS = "Portfolio kontakt <onboarding@resend.dev>";

/**
 * PLACEHOLDER: adresa na koju stižu notifikacije o novim porukama.
 * Zameniti pravom email adresom vlasnika sajta.
 */
export const RESEND_TO_ADDRESS = "mihajlo28122002@gmail.com";
