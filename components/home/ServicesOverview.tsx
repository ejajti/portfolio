import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

interface Oblast {
  naziv: string;
  opis: string;
}

const oblasti: Oblast[] = [
  {
    naziv: "Web aplikacije",
    opis:
      "Sistemi sa nalozima, ulogama i bazom podataka, koji rade i na telefonu. Pristup podacima je zaštićen u samoj bazi, a rad proveravaju automatski testovi.",
  },
  {
    naziv: "Podaci i izveštaji",
    opis:
      "Izvoze iz poslovnih programa poredim sa izvorom, tražim odstupanja i pravim izveštaje u kojima se svaki iznos može proveriti.",
  },
  {
    naziv: "Automatizacija i integracije",
    opis:
      "Alati koji sami čitaju PDF, Excel i XML fajlove i povezuju programe koje firma već koristi, umesto ručnog prepisivanja.",
  },
  {
    naziv: "Sajtovi",
    opis:
      "Brzi i pristupačni sajtovi, sa 3D prikazom kada ima svrhu. Napravljeni su da ih pretraživači pronađu, a posetioci lako razumeju.",
  },
];

/** Kratak pregled onoga čime se bavim, na početnoj strani. */
export default function ServicesOverview() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Šta radim"
        title="Rešenja za svakodnevni posao firme"
        description="Četiri oblasti kojima se bavim."
      />

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {oblasti.map((oblast) => (
          <li key={oblast.naziv}>
            <Card className="h-full">
              <h3 className="text-lg font-semibold text-foreground">
                {oblast.naziv}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {oblast.opis}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
