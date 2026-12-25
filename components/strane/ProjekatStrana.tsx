import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Okvir from "@/components/okvir/Okvir";
import TokPosla from "@/components/projekti/TokPosla";
import { putanjaOblasti, putanjaProjekta, rute, type Jezik } from "@/lib/i18n";
import { oblastPoId } from "@/lib/oblasti";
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

      <article className="rub pt-12 lg:pt-20">
        <div className="mreza items-end gap-y-6">
          <h1 className="prvi text-naslov lg:col-span-7!">{p.naziv[jezik]}</h1>
          <p className="prvi text-uvod lg:col-start-8! lg:col-span-5!">{p.kratko[jezik]}</p>
        </div>

        <div className="mt-10 lg:mt-14">
          {p.slika ? (
            <Image
              src={p.slika}
              alt={`${t.projekat.slikaAlt} ${p.naziv[jezik]}`}
              width={1600}
              height={1000}
              preload
              sizes="100vw"
              className="h-auto max-h-[44rem] w-full object-cover object-top"
            />
          ) : null}
          {p.tok ? <TokPosla tok={p.tok} jezik={jezik} /> : null}
        </div>

        <div className="mreza mt-14 gap-y-12 lg:mt-20">
          <div className="self-start bg-podloga-2 p-5 sm:p-8 lg:sticky lg:top-6 lg:col-span-4!">
            <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <Podatak naziv={t.projekat.zaKoga}>{p.kontekst[jezik]}</Podatak>
              <Podatak naziv={t.projekat.period}>{p.period[jezik]}</Podatak>
              <Podatak naziv={t.projekat.status}>{p.status[jezik]}</Podatak>
              <Podatak naziv={t.projekat.tehnologije}>{p.stack.join(", ")}</Podatak>
              <Podatak naziv={t.projekat.oblasti}>
                <ul>
                  {p.oblasti.map((id) => {
                    const o = oblastPoId(id);
                    return (
                      <li key={id}>
                        <Link href={putanjaOblasti(o.slug)[jezik]} className="veza inline-block py-0.5">
                          {o.naziv[jezik]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </Podatak>
            </dl>
            {p.link ? (
              <a href={p.link} target="_blank" rel="noopener" className="dugme mt-7">
                {t.projekat.otvori}
                <span className="sr-only"> ({t.noviProzor})</span>
              </a>
            ) : null}
          </div>

          <div className="grid gap-12 lg:col-start-6! lg:col-span-7!">
            <section>
              <h2 className="text-uvod">{t.projekat.problem}</h2>
              <p className="mt-3 max-w-[64ch]">{p.problem[jezik]}</p>
            </section>
            <section>
              <h2 className="text-uvod">{t.projekat.resenje}</h2>
              <ul className="mt-3 grid max-w-[64ch] list-disc gap-2.5 pl-5 marker:text-zad">
                {p.resenje[jezik].map((stavka) => (
                  <li key={stavka}>{stavka}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-uvod">{t.projekat.mojDeo}</h2>
              <p className="mt-3 max-w-[64ch]">{p.mojDeo[jezik]}</p>
            </section>
            <section className="bg-zad p-5 text-mastilo sm:p-8">
              <h2 className="text-uvod">{t.projekat.rezultat}</h2>
              <p className="mt-3 text-uvod">{p.rezultat[jezik]}</p>
            </section>
          </div>
        </div>

        <nav aria-label={t.projekat.svi} className="mt-20 grid gap-1.5 lg:mt-28 lg:grid-cols-[1fr_auto]">
          <Link href={putanjaProjekta(sledeci.slug)[jezik]} className="red grid gap-1 p-5 sm:p-8">
            <span className="red-tiho">{t.projekat.sledeci}</span>
            <span className="text-uvod font-semibold">{sledeci.naziv[jezik]}</span>
          </Link>
          <Link href={rute.projekti[jezik]} className="red flex items-center p-5 font-semibold sm:p-8">
            {t.projekat.svi}
          </Link>
        </nav>
      </article>
    </Okvir>
  );
}

function Podatak({ naziv, children }: { naziv: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-bledo">{naziv}</dt>
      <dd>{children}</dd>
    </div>
  );
}
