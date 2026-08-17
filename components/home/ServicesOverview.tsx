import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

interface Usluga {
  naziv: string;
  opis: string;
}

const usluge: Usluga[] = [
  {
    naziv: "Izrada web sajtova i aplikacija",
    opis:
      "Razvoj sajtova i aplikacija u React-u i Next.js-u — od prezentacionih stranica do sistema sa formama i bazom podataka, prilagođenih za mobilne uređaje.",
  },
  {
    naziv: "Automatizacija poslovnih procesa",
    opis:
      "Izrada alata koji ubrzavaju ponavljajuće administrativne zadatke — na primer, automatski prenos podataka iz izveštaja u Excel, umesto ručnog unosa.",
  },
  {
    naziv: "Održavanje i unapređenje aplikacija",
    opis:
      "Dijagnostika grešaka, code review i dorada postojećih aplikacija, na osnovu iskustva rada u timu na produkcionoj Java/Java EE aplikaciji.",
  },
  {
    naziv: "Offline-first i PWA aplikacije",
    opis:
      "Razvoj aplikacija koje rade i bez internet konekcije, uz lokalno čuvanje podataka i model podataka otporan na buduće izmene.",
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

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
