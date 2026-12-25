import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Okvir from "@/components/okvir/Okvir";
import RedProjekta from "@/components/projekti/RedProjekta";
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
      <div className="rub pt-12 lg:pt-20">
        <div className="mreza items-end gap-y-6">
          <h1 className="prvi text-naslov lg:col-span-6!">{t.naslov}</h1>
          <p className="prvi text-uvod lg:col-start-7! lg:col-span-6!">{t.opis}</p>
        </div>

        <nav aria-label={t.poOblasti} className="mt-12">
          <p className="font-semibold">{t.poOblasti}</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {oblasti.map((o) => (
              <li key={o.id}>
                <Link href={putanjaOblasti(o.slug)[jezik]} className="red inline-flex min-h-12 items-center px-5 py-2 font-semibold">
                  {o.naziv[jezik]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {vrste.map((v) => (
          <section key={v.id} aria-labelledby={`vrsta-${v.id}`} className="mt-20 lg:mt-28">
            <h2 id={`vrsta-${v.id}`} className="ulaz text-naslov">{v.naslov[jezik]}</h2>
            <ul className="mt-8 grid gap-1.5">
              {projects
                .filter((p) => p.vrsta === v.id)
                .map((p) => (
                  <RedProjekta key={p.slug.sr} projekat={p} jezik={jezik} />
                ))}
            </ul>
          </section>
        ))}
      </div>
    </Okvir>
  );
}
