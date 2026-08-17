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

/** Verifikovan domen: stamenkovicc.com. */
export const RESEND_FROM_ADDRESS = "Portfolio kontakt <kontakt@stamenkovicc.com>";

/** Adresa na koju stižu notifikacije o novim porukama. */
export const RESEND_TO_ADDRESS = "mihajlo28122002@gmail.com";
