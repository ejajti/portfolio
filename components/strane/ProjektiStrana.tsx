import JsonLd from "@/components/JsonLd";
import DrugeOblasti from "@/components/profil/DrugeOblasti";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import PlociceProjekata from "@/components/projekti/PlociceProjekata";
import { rute, type Jezik } from "@/lib/i18n";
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
          <PlociceProjekata projekti={projects.filter((p) => p.vrsta === v.id)} jezik={jezik} />
        </Odeljak>
      ))}

      <Odeljak id="po-oblasti" naslov={t.poOblasti}>
        <DrugeOblasti jezik={jezik} />
      </Odeljak>
    </Okvir>
  );
}
