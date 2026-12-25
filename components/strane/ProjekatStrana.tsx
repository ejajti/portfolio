import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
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
          <ul className="mt-5 flex flex-wrap gap-x-6 text-base">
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

        <Odeljak id="problem" naslov={t.projekat.problem}>
          <p className="max-w-[38rem]">{p.problem[jezik]}</p>
        </Odeljak>
        <Odeljak id="resenje" naslov={t.projekat.resenje}>
          <ul className="grid max-w-[38rem] list-disc gap-2 pl-5 marker:text-tiho">
            {p.resenje[jezik].map((stavka) => (
              <li key={stavka}>{stavka}</li>
            ))}
          </ul>
          {p.slika ? (
            <Image
              src={p.slika}
              alt={`${t.projekat.slikaAlt} ${p.naziv[jezik]}`}
              width={1600}
              height={1000}
              sizes="(min-width: 640px) 608px, 100vw"
              className="mt-8 h-auto w-full max-w-[38rem] rounded-md border border-linija"
            />
          ) : null}
        </Odeljak>
        {p.tok ? (
          <Odeljak id="tok" naslov={t.projekat.tok}>
            <TokPosla tok={p.tok} jezik={jezik} />
          </Odeljak>
        ) : null}
        <Odeljak id="rezultat" naslov={t.projekat.rezultat}>
          <p className="max-w-[38rem] font-medium">{p.rezultat[jezik]}</p>
        </Odeljak>
        <Odeljak id="moj-deo" naslov={t.projekat.mojDeo}>
          <p className="max-w-[38rem]">{p.mojDeo[jezik]}</p>
        </Odeljak>
        <Odeljak id="tehnologije" naslov={t.projekat.tehnologije}>
          <p>{p.stack.join(", ")}</p>
        </Odeljak>
        <Odeljak id="sledeci" naslov={t.projekat.sledeci}>
          <div className="flex flex-wrap justify-between gap-x-7 gap-y-1">
            <Link href={putanjaProjekta(sledeci.slug)[jezik]} className="veza -my-0.5 py-0.5">{sledeci.naziv[jezik]}</Link>
            <Link href={rute.projekti[jezik]} className="veza -my-0.5 py-0.5">{t.projekat.svi}</Link>
          </div>
        </Odeljak>
      </article>
    </Okvir>
  );
}
