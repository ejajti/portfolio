import JsonLd from "@/components/JsonLd";
import KontaktForma from "@/components/kontakt/KontaktForma";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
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
      <NaslovStrane naslov={t.naslov}>
        <p>{t.uvod}</p>
      </NaslovStrane>
      <Odeljak id="forma" naslov={t.forma}>
        <div className="max-w-[32rem]">
          <KontaktForma jezik={jezik} />
        </div>
      </Odeljak>
    </Okvir>
  );
}
