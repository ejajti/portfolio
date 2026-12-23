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
      "Aplikacije sa nalozima, ulogama i bazom podataka, od modela podataka do interfejsa koji radi i na telefonu.",
  },
  {
    naziv: "Podaci i izveštaji",
    opis:
      "SQL upiti, poređenje izvoza iz poslovnih programa sa izvorom i izveštaji u kojima se iznos može pratiti do dokumenta.",
  },
  {
    naziv: "Automatizacija",
    opis:
      "Programi koji sami čitaju PDF, Excel i XML fajlove i povezuju sisteme, umesto ručnog prepisivanja.",
  },
  {
    naziv: "Poslovni procesi",
    opis:
      "Razgovor sa ljudima koji posao rade, pisana specifikacija, poslovna pravila i test plan pre puštanja u rad.",
  },
  {
    naziv: "Sajtovi",
    opis:
      "Brzi i pristupačni sajtovi na jednom ili dva jezika, sa animacijama i 3D prikazom kada imaju svrhu.",
  },
  {
    naziv: "Bezbednost",
    opis:
      "Praćenje bezbednosnih alarma kroz SIEM i XDR alate i pristup podacima po ulogama, zaštićen u samoj bazi.",
  },
];

/** Kratak pregled znanja na početnoj strani. */
export default function KnowledgeOverview() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <SectionHeading eyebrow="Šta znam" title="Oblasti u kojima imam iskustva" />

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
