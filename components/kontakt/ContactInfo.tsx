const KONTAKT_EMAIL = "mihajlo@stamenkovicc.com";
const GITHUB_URL = "https://github.com/mihajloStamenkovic";
const LINKEDIN_URL = "https://linkedin.com/in/mihajlo-stamenkovic";
const LOKACIJA = "Beograd, Srbija (rad na daljinu i lokalno)";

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
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {KONTAKT_EMAIL}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground/60">GitHub</dt>
          <dd className="mt-1">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              github.com/mihajloStamenkovic
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium text-foreground/60">LinkedIn</dt>
          <dd className="mt-1">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              linkedin.com/in/mihajlo-stamenkovic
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
