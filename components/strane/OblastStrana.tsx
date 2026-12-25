import JsonLd from "@/components/JsonLd";
import Oznake from "@/components/Oznake";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import DrugeOblasti from "@/components/profil/DrugeOblasti";
import PlociceProjekata from "@/components/projekti/PlociceProjekata";
import { putanjaOblasti, rute, type Jezik } from "@/lib/i18n";
import type { Oblast } from "@/lib/oblasti";
import { CV, IME, iskustvo } from "@/lib/profil";
import { projects } from "@/lib/projects-data";
import { putanjaJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

interface OblastStranaProps {
  oblast: Oblast;
  jezik: Jezik;
}

export default function OblastStrana({ oblast, jezik }: OblastStranaProps) {
  const t = tekstovi[jezik];
  const putanja = putanjaOblasti(oblast.slug);
  // Prvo projekti koji oblast najbolje pokazuju, pa ostali.
  const uOblasti = projects
    .filter((p) => p.oblasti.includes(oblast.id))
    .sort((a, b) => red(oblast, a.slug.sr) - red(oblast, b.slug.sr));

  return (
    <Okvir jezik={jezik} putanja={putanja}>
      <JsonLd
        podaci={putanjaJsonLd([
          { naziv: IME, putanja: rute.pocetna[jezik] },
          { naziv: oblast.naziv[jezik], putanja: putanja[jezik] },
        ])}
      />
      <NaslovStrane naslov={oblast.naziv[jezik]}>
        <p>{oblast.kratko[jezik]}</p>
        <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme mt-6 text-base">
          {t.preuzmiCv}
          <span className="sr-only"> (PDF, {t.noviProzor})</span>
        </a>
      </NaslovStrane>

      <Odeljak id="umem" naslov={t.oblast.umem}>
        <ul className="mb-6 grid max-w-[62rem] list-disc gap-x-12 gap-y-3 pl-5 marker:text-tiho md:grid-cols-2">
          {oblast.umem[jezik].map((stavka) => (
            <li key={stavka}>{stavka}</li>
          ))}
        </ul>
        <Oznake stavke={oblast.vestine[jezik]} />
      </Odeljak>
      <Odeljak id="projekti" naslov={t.oblast.projekti}>
        <PlociceProjekata projekti={uOblasti} jezik={jezik} />
      </Odeljak>
      <Odeljak id="gde" naslov={t.oblast.gde}>
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {oblast.poslovi.map((firma) => {
            const posao = iskustvo.find((x) => x.firma === firma);
            if (!posao) return null;
            return (
              <li key={firma}>
                <h3>{posao.firma}</h3>
                <p>{posao.uloga[jezik]}</p>
                <p className="text-sm text-tiho">{posao.period[jezik]}</p>
              </li>
            );
          })}
        </ul>
      </Odeljak>
      <Odeljak id="druge" naslov={t.oblast.druge}>
        <DrugeOblasti jezik={jezik} bez={oblast.id} />
      </Odeljak>
    </Okvir>
  );
}

function red(oblast: Oblast, slug: string): number {
  const i = oblast.izdvojeno.indexOf(slug);
  return i === -1 ? oblast.izdvojeno.length : i;
}
