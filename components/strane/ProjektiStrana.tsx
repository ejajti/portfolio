import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import SpisakProjekata from "@/components/projekti/SpisakProjekata";
import { putanjaOblasti, rute, type Jezik } from "@/lib/i18n";
import { oblasti } from "@/lib/oblasti";
import { IME } from "@/lib/profil";
import { projects, vrste } from "@/lib/projects-data";
import { putanjaJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

export default function ProjektiStrana({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].projekti;

  return (
    <Okvir jezik={jezik} putanja={rute.projekti} strana="projekti">
      <JsonLd
        podaci={putanjaJsonLd([
          { naziv: IME, putanja: rute.pocetna[jezik] },
          { naziv: t.naslov, putanja: rute.projekti[jezik] },
        ])}
      />
      <NaslovStrane naslov={t.naslov}>
        <p>{t.opis}</p>
      </NaslovStrane>

      {vrste.map((v) => (
        <Odeljak key={v.id} id={`vrsta-${v.id}`} naslov={v.naslov[jezik]}>
          <SpisakProjekata
            jezik={jezik}
            stavke={projects
              .filter((p) => p.vrsta === v.id)
              .map((p) => ({ slug: p.slug, naziv: p.naziv[jezik], opis: p.kratko[jezik], status: p.status[jezik] }))}
          />
        </Odeljak>
      ))}

      <Odeljak id="po-oblasti" naslov={t.poOblasti}>
        <ul className="-mt-1 flex flex-wrap gap-x-7 gap-y-1">
          {oblasti.map((o) => (
            <li key={o.id}>
              <Link href={putanjaOblasti(o.slug)[jezik]} className="veza inline-block py-1">{o.naziv[jezik]}</Link>
            </li>
          ))}
        </ul>
      </Odeljak>
    </Okvir>
  );
}
