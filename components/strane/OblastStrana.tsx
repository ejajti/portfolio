import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import SpisakProjekata from "@/components/projekti/SpisakProjekata";
import { putanjaOblasti, rute, type Jezik } from "@/lib/i18n";
import { oblasti, type Oblast } from "@/lib/oblasti";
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
        <ul className="grid max-w-[38rem] list-disc gap-2 pl-5 marker:text-tiho">
          {oblast.umem[jezik].map((stavka) => (
            <li key={stavka}>{stavka}</li>
          ))}
        </ul>
      </Odeljak>
      <Odeljak id="alati" naslov={t.oblast.alati}>
        <p>{oblast.alati.join(", ")}</p>
      </Odeljak>
      <Odeljak id="projekti" naslov={t.oblast.projekti}>
        <SpisakProjekata
          jezik={jezik}
          stavke={uOblasti.map((p) => ({ slug: p.slug, naziv: p.naziv[jezik], opis: p.kratko[jezik], status: p.status[jezik] }))}
        />
      </Odeljak>
      <Odeljak id="gde" naslov={t.oblast.gde}>
        <ul className="grid gap-4">
          {oblast.poslovi.map((firma) => {
            const posao = iskustvo.find((x) => x.firma === firma);
            if (!posao) return null;
            return (
              <li key={firma} className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="font-medium">
                  {posao.firma}{" "}
                  <span className="ml-1 font-normal text-tiho">{posao.uloga[jezik]}</span>
                </h3>
                <p className="text-sm text-tiho">{posao.period[jezik]}</p>
              </li>
            );
          })}
        </ul>
      </Odeljak>
      <Odeljak id="druge" naslov={t.oblast.druge}>
        <ul className="-mt-1 flex flex-wrap gap-x-7 gap-y-1">
          {oblasti
            .filter((o) => o.id !== oblast.id)
            .map((o) => (
              <li key={o.id}>
                <Link href={putanjaOblasti(o.slug)[jezik]} className="veza inline-block py-1">{o.naziv[jezik]}</Link>
              </li>
            ))}
        </ul>
      </Odeljak>
    </Okvir>
  );
}

function red(oblast: Oblast, slug: string): number {
  const i = oblast.izdvojeno.indexOf(slug);
  return i === -1 ? oblast.izdvojeno.length : i;
}
