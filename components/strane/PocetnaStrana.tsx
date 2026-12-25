import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Vestine from "@/components/Vestine";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import SpisakProjekata from "@/components/projekti/SpisakProjekata";
import { rute, type Jezik } from "@/lib/i18n";
import { CV, EMAIL, IME, iskustvo, obrazovanje } from "@/lib/profil";
import { projects } from "@/lib/projects-data";
import { sajtJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

export default function PocetnaStrana({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];
  const p = t.pocetna;
  const izabrani = p.izabrani.flatMap(({ slug, opis }) => {
    const projekat = projects.find((x) => x.slug.sr === slug);
    return projekat ? [{ slug: projekat.slug, naziv: projekat.naziv[jezik], opis }] : [];
  });
  const put = [
    ...iskustvo.map((x) => ({ naziv: x.firma, uloga: x.uloga[jezik], period: x.period[jezik] })),
    { naziv: p.fon, uloga: p.fonSmer, period: obrazovanje.period[jezik] },
  ];

  return (
    <Okvir jezik={jezik} putanja={rute.pocetna} strana="pocetna">
      <JsonLd podaci={sajtJsonLd(jezik)} />

      <div className="grid gap-x-10 gap-y-5 py-12 sm:grid-cols-[10rem_minmax(0,1fr)] sm:py-20">
        <Image
          src="/slike/portret.jpg"
          alt={IME}
          width={480}
          height={480}
          preload
          sizes="112px"
          className="size-24 rounded-full sm:size-28"
        />
        <div>
          <h1 className="text-3xl tracking-tight sm:text-[2.75rem] sm:leading-[1.1]">{IME}</h1>
          <p className="mt-4 max-w-[36rem] text-lg text-tiho sm:text-xl sm:leading-relaxed">{p.opis}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme">
              {t.preuzmiCv}
              <span className="sr-only"> (PDF, {t.noviProzor})</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="veza py-1">{EMAIL}</a>
          </div>
        </div>
      </div>

      <Odeljak id="projekti" naslov={p.projekti}>
        <SpisakProjekata jezik={jezik} stavke={izabrani} />
        <p className="mt-6">
          <Link href={rute.projekti[jezik]} className="veza inline-block py-1 font-medium">
            {p.sviProjekti} ({projects.length})
          </Link>
        </p>
      </Odeljak>

      <Odeljak id="iskustvo" naslov={p.iskustvo}>
        <ul className="grid gap-4">
          {put.map((x) => (
            <li key={x.naziv} className="flex flex-wrap items-baseline justify-between gap-x-6">
              <h3 className="font-medium">
                {x.naziv}{" "}
                <span className="ml-1 font-normal text-tiho">{x.uloga}</span>
              </h3>
              <p className="text-sm text-tiho">{x.period}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href={rute.oMeni[jezik]} className="veza inline-block py-1 font-medium">{p.viseOMeni}</Link>
        </p>
      </Odeljak>

      <Odeljak id="vestine" naslov={p.vestine}>
        <Vestine jezik={jezik} />
      </Odeljak>
    </Okvir>
  );
}
