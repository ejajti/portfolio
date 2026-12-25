import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Oznake from "@/components/Oznake";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import TokPosla from "@/components/projekti/TokPosla";
import { putanjaProjekta, rute, type Jezik } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { projects, type Project } from "@/lib/projects-data";
import { putanjaJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

interface ProjekatStranaProps {
  projekat: Project;
  jezik: Jezik;
}

export default function ProjekatStrana({ projekat: p, jezik }: ProjekatStranaProps) {
  const t = tekstovi[jezik];
  const putanja = putanjaProjekta(p.slug);
  const sledeci = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <Okvir jezik={jezik} putanja={putanja} strana="projekti">
      <JsonLd
        podaci={putanjaJsonLd([
          { naziv: IME, putanja: rute.pocetna[jezik] },
          { naziv: t.projekti.naslov, putanja: rute.projekti[jezik] },
          { naziv: p.naziv[jezik], putanja: putanja[jezik] },
        ])}
      />

      <article>
        <NaslovStrane naslov={p.naziv[jezik]}>
          <p>{p.kratko[jezik]}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 text-base text-tiho">
            <li>{p.kontekst[jezik]}</li>
            <li>{p.period[jezik]}</li>
            <li>{p.status[jezik]}</li>
          </ul>
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener" className="dugme mt-6 text-base">
              {t.projekat.otvori}
              <span className="sr-only"> ({t.noviProzor})</span>
            </a>
          ) : null}
        </NaslovStrane>

        {p.tok ? <TokPosla tok={p.tok} jezik={jezik} /> : null}
        {p.slika ? (
          <Image
            src={p.slika}
            alt={`${t.projekat.slikaAlt} ${p.naziv[jezik]}`}
            width={1600}
            height={1000}
            preload
            sizes="(min-width: 768px) 720px, 100vw"
            className="h-auto w-full max-w-[45rem] rounded-lg border border-linija"
          />
        ) : null}

        <Odeljak id="rezultat" naslov={t.projekat.rezultat}>
          <p className="max-w-[42rem] text-xl leading-normal">{p.rezultat[jezik]}</p>
        </Odeljak>
        <Odeljak id="resenje" naslov={t.projekat.resenje}>
          <ul className="grid max-w-[62rem] list-disc gap-x-12 gap-y-3 pl-5 marker:text-tiho md:grid-cols-2">
            {p.resenje[jezik].map((stavka) => (
              <li key={stavka}>{stavka}</li>
            ))}
          </ul>
        </Odeljak>
        <Odeljak id="moj-deo" naslov={t.projekat.mojDeo}>
          <p className="mb-5 max-w-[42rem]">{p.mojDeo[jezik]}</p>
          <Oznake stavke={p.stack} />
        </Odeljak>

        <nav aria-label={t.projekti.naslov} className="flex flex-wrap justify-between gap-x-7 gap-y-1 py-6">
          <Link href={rute.projekti[jezik]} className="veza py-1">{t.projekat.svi}</Link>
          <Link href={putanjaProjekta(sledeci.slug)[jezik]} className="veza py-1">
            {t.projekat.sledeci}: {sledeci.naziv[jezik]}
          </Link>
        </nav>
      </article>
    </Okvir>
  );
}
