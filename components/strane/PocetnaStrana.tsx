import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import KarticaOblasti from "@/components/profil/KarticaOblasti";
import KoSam from "@/components/profil/KoSam";
import VremenskaLinija from "@/components/profil/VremenskaLinija";
import PlociceProjekata from "@/components/projekti/PlociceProjekata";
import { rute, type Jezik } from "@/lib/i18n";
import { oblasti } from "@/lib/oblasti";
import { CV, IME } from "@/lib/profil";
import { projects } from "@/lib/projects-data";
import { sajtJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

/** Ceo pregled na jednoj strani: ko sam, šta umem, gde sam radio i šta sam radio. */
export default function PocetnaStrana({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];
  const p = t.pocetna;
  const izabrani = p.izabrani.flatMap((slug) => projects.find((x) => x.slug.sr === slug) ?? []);

  return (
    <Okvir jezik={jezik} putanja={rute.pocetna} strana="pocetna">
      <JsonLd podaci={sajtJsonLd(jezik)} />

      <div className="flex flex-col items-start gap-x-10 gap-y-6 pt-12 pb-8 sm:flex-row sm:items-center sm:pt-16 sm:pb-10">
        <Image
          src="/slike/portret.jpg"
          alt={IME}
          width={480}
          height={480}
          preload
          sizes="144px"
          className="size-24 shrink-0 rounded-full sm:size-36"
        />
        <div>
          <h1 className="text-[2rem] tracking-tight sm:text-5xl">{IME}</h1>
          <p className="mt-3 max-w-[38rem] text-lg sm:text-xl sm:leading-normal">{p.opis}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 text-tiho">
            {p.cinjenice.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme">
              {t.preuzmiCv}
              <span className="sr-only"> (PDF, {t.noviProzor})</span>
            </a>
            <Link href={rute.kontakt[jezik]} className="veza py-1">{t.kontakt.forma}</Link>
          </div>
        </div>
      </div>

      <Odeljak id="umem" naslov={p.umem}>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {oblasti.map((o, i) => (
            <KarticaOblasti key={o.id} oblast={o} jezik={jezik} istaknuta={i === 0} siroka={i < 2} />
          ))}
        </ul>
      </Odeljak>

      <Odeljak id="gde" naslov={p.gde} link={{ href: rute.oMeni[jezik], tekst: p.viseOMeni }}>
        <VremenskaLinija jezik={jezik} />
      </Odeljak>

      <Odeljak
        id="uradio"
        naslov={p.uradio}
        link={{ href: rute.projekti[jezik], tekst: `${p.sviProjekti} (${projects.length})` }}
      >
        <PlociceProjekata projekti={izabrani} jezik={jezik} />
      </Odeljak>

      <Odeljak id="ko-sam" naslov={p.koSam}>
        <KoSam jezik={jezik} />
      </Odeljak>
    </Okvir>
  );
}
