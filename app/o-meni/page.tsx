import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "O meni",
  description:
    "Kratka biografija, iskustvo i veštine — upoznajte se sa načinom rada pre nego što se javite.",
};

/**
 * PLACEHOLDER SADRŽAJ: bio, iskustvo i veštine ispod su generički primer
 * teksta. Zameniti stvarnim podacima (godine iskustva, prethodni poslovi,
 * konkretne tehnologije) pre lansiranja sajta.
 */
const iskustva = [
  {
    naziv: "Freelance razvoj web aplikacija",
    period: "2023 — danas",
    opis:
      "Rad sa manjim i srednjim klijentima na razvoju sajtova, internih alata i sistema sa bazama podataka.",
  },
  {
    naziv: "Razvoj internih alata",
    period: "2021 — 2023",
    opis:
      "Izrada alata za praćenje procesa i automatizaciju svakodnevnih zadataka u timu.",
  },
];

const vestine = [
  "TypeScript",
  "React / Next.js",
  "Tailwind CSS",
  "PostgreSQL / Supabase",
  "Pristupačnost (a11y)",
  "Performanse i optimizacija",
];

export default function OMeniPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
      <SectionHeading as="h1" title="O meni" />

      <section aria-labelledby="biografija-naslov" className="mt-8">
        <h2 id="biografija-naslov" className="text-xl font-semibold text-foreground">
          Biografija
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/70">
          {/* PLACEHOLDER tekst — zameniti stvarnom biografijom. */}
          Bavim se razvojem web aplikacija sa fokusom na jasan kod, dobre
          performanse i pristupačnost za sve korisnike. Volim da radim sa
          klijentima koji imaju konkretan problem i žele rešenje koje
          funkcioniše dugoročno, a ne samo &ldquo;za sada&rdquo;.
        </p>
      </section>

      <section aria-labelledby="iskustvo-naslov" className="mt-10">
        <h2 id="iskustvo-naslov" className="text-xl font-semibold text-foreground">
          Iskustvo
        </h2>
        <ul className="mt-4 flex flex-col gap-4">
          {iskustva.map((stavka) => (
            <li key={stavka.naziv}>
              <Card>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-foreground">
                    {stavka.naziv}
                  </h3>
                  <p className="text-sm text-foreground/50">{stavka.period}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {stavka.opis}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="vestine-naslov" className="mt-10">
        <h2 id="vestine-naslov" className="text-xl font-semibold text-foreground">
          Veštine
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {vestine.map((vestina) => (
            <li
              key={vestina}
              className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80"
            >
              {vestina}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
