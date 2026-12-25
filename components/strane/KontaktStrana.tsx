import JsonLd from "@/components/JsonLd";
import KontaktForma from "@/components/kontakt/KontaktForma";
import Okvir from "@/components/okvir/Okvir";
import { rute, type Jezik } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { putanjaJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

/** Telefon, email i CV su u podnožju, odmah ispod forme. */
export default function KontaktStrana({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].kontakt;

  return (
    <Okvir jezik={jezik} putanja={rute.kontakt} strana="kontakt">
      <JsonLd
        podaci={putanjaJsonLd([
          { naziv: IME, putanja: rute.pocetna[jezik] },
          { naziv: t.naslov, putanja: rute.kontakt[jezik] },
        ])}
      />
      <div className="rub mreza gap-y-10 pt-12 lg:pt-20">
        <div className="lg:col-span-5!">
          <h1 className="prvi text-naslov">{t.naslov}</h1>
          <p className="prvi mt-6 max-w-[40ch] text-uvod">{t.uvod}</p>
        </div>
        <section aria-labelledby="forma" className="papir p-5 sm:p-8 lg:col-start-7! lg:col-span-6! lg:p-10">
          <h2 id="forma" className="mb-6 text-uvod">{t.forma}</h2>
          <KontaktForma jezik={jezik} />
        </section>
      </div>
    </Okvir>
  );
}
