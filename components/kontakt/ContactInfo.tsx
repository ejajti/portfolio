/**
 * PLACEHOLDER kontakt podaci — zameniti stvarnim email-om, lokacijom i
 * (opciono) linkovima ka LinkedIn/GitHub profilima pre lansiranja sajta.
 */
const KONTAKT_EMAIL = "kontakt@example.com";
const LOKACIJA = "Srbija (rad na daljinu, dostupno i za lokalne klijente)";

/** Statični kontakt podaci prikazani pored forme. */
export default function ContactInfo() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground">
        Kontakt podaci
      </h2>
      <dl className="mt-4 flex flex-col gap-4 text-sm">
        <div>
          <dt className="font-medium text-foreground/60">Email</dt>
          <dd className="mt-1">
            <a
              href={`mailto:${KONTAKT_EMAIL}`}
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {KONTAKT_EMAIL}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground/60">Lokacija</dt>
          <dd className="mt-1 text-foreground/80">{LOKACIJA}</dd>
        </div>
        <div>
          <dt className="font-medium text-foreground/60">Vreme odgovora</dt>
          <dd className="mt-1 text-foreground/80">
            Obično odgovaram u roku od 1–2 radna dana.
          </dd>
        </div>
      </dl>
    </div>
  );
}
