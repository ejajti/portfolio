import Button from "@/components/ui/Button";

/** Hero sekcija početne strane — jedini <h1> na sajtu. */
export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
        Freelance razvoj web aplikacija
      </p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Pravim brze, pouzdane i pristupačne web aplikacije za vaš biznis
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/70 sm:text-lg">
        Radim sa klijentima i poslodavcima na razvoju sajtova i sistema koji
        rešavaju konkretne probleme — od jednostavnih landing stranica do
        aplikacija sa bazom podataka i formama za kontakt.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/kontakt" variant="primary">
          Zakažite razgovor
        </Button>
        <Button href="/projekti" variant="secondary">
          Pogledajte projekte
        </Button>
      </div>
    </section>
  );
}
