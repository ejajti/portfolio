import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

interface Usluga {
  naziv: string;
  opis: string;
}

const usluge: Usluga[] = [
  {
    naziv: "Web aplikacije",
    opis:
      "Razvoj sajtova i aplikacija u Next.js-u — od prezentacionih stranica do sistema sa korisničkim nalozima i formama.",
  },
  {
    naziv: "Baze podataka i backend",
    opis:
      "Modelovanje podataka, upiti i integracije (npr. Supabase) tako da aplikacija ostane brza i pouzdana i kad poraste broj korisnika.",
  },
  {
    naziv: "Performanse i pristupačnost",
    opis:
      "Optimizacija brzine učitavanja i prilagođavanje sajta svim korisnicima, uključujući rad sa tastaturom i čitačima ekrana.",
  },
];

/** Kratak pregled usluga/veština na početnoj strani. */
export default function ServicesOverview() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Šta radim"
        title="Usluge koje pokrivaju ceo razvoj vašeg projekta"
        description="Fokusiram se na rešenja koja su jednostavna za održavanje i koja rade brzo, na svakom uređaju."
      />

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {usluge.map((usluga) => (
          <li key={usluga.naziv}>
            <Card className="h-full">
              <h3 className="text-lg font-semibold text-foreground">
                {usluga.naziv}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {usluga.opis}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
