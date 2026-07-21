import Button from "@/components/ui/Button";

/** Hero sekcija početne strane — jedini <h1> na sajtu. */
export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <p className="font-mono text-caption font-semibold uppercase text-brand">
        Freelance razvoj web aplikacija
      </p>
      <h1 className="mt-3 max-w-2xl text-h1 font-semibold text-foreground">
        Pravim brze, pouzdane i pristupačne web aplikacije za vaš biznis
      </h1>
      <p className="mt-5 max-w-xl text-body-lg text-foreground/70">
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
