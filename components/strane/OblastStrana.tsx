import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Okvir from "@/components/okvir/Okvir";
import RedProjekta from "@/components/projekti/RedProjekta";
import { putanjaOblasti, rute, type Jezik } from "@/lib/i18n";
import { oblasti, type Oblast } from "@/lib/oblasti";
import { IME, iskustvo } from "@/lib/profil";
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
      <div className="rub pt-12 lg:pt-20">
        <div className="mreza items-end gap-y-6">
          <h1 className="prvi text-naslov lg:col-span-6!">{oblast.naziv[jezik]}</h1>
          <p className="prvi text-uvod lg:col-start-7! lg:col-span-6!">{oblast.kratko[jezik]}</p>
        </div>

        <div className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-2">
          <section className="papir p-5 sm:p-8 lg:p-10">
            <h2 className="text-uvod">{t.oblast.umem}</h2>
            <ul className="mt-5 grid list-disc gap-3 pl-5">
              {oblast.umem[jezik].map((stavka) => (
                <li key={stavka}>{stavka}</li>
              ))}
            </ul>
            <h2 className="mt-9 text-uvod">{t.oblast.alati}</h2>
            <p className="mt-2">{oblast.alati.join(", ")}</p>
          </section>

          <section className="bg-podloga-2 p-5 sm:p-8 lg:p-10">
            <h2 className="text-uvod">{t.oblast.gde}</h2>
            <ul className="mt-5 grid gap-7">
              {oblast.poslovi.map((firma) => {
                const posao = iskustvo.find((x) => x.firma === firma);
                if (!posao) return null;
                return (
                  <li key={firma}>
                    <h3>{posao.firma}, {posao.uloga[jezik].toLowerCase().replace("soc", "SOC")}</h3>
                    <p className="text-bledo">{posao.period[jezik]}</p>
                    <p className="mt-1">{posao.opis[jezik]}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <section aria-labelledby="projekti-oblasti" className="mt-20 lg:mt-28">
          <h2 id="projekti-oblasti" className="ulaz text-naslov">{t.oblast.projekti}</h2>
          <ul className="mt-8 grid gap-1.5">
            {uOblasti.map((p) => (
              <RedProjekta key={p.slug.sr} projekat={p} jezik={jezik} />
            ))}
          </ul>
        </section>

        <nav aria-labelledby="druge" className="mt-20">
          <h2 id="druge" className="text-uvod">{t.oblast.druge}</h2>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {oblasti
              .filter((o) => o.id !== oblast.id)
              .map((o) => (
                <li key={o.id}>
                  <Link href={putanjaOblasti(o.slug)[jezik]} className="red inline-flex min-h-12 items-center px-5 py-2 font-semibold">
                    {o.naziv[jezik]}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </Okvir>
  );
}

function red(oblast: Oblast, slug: string): number {
  const i = oblast.izdvojeno.indexOf(slug);
  return i === -1 ? oblast.izdvojeno.length : i;
}
