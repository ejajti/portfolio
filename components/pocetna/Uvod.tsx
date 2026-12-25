import Image from "next/image";
import Link from "next/link";
import TrakaMeseca from "./TrakaMeseca";
import { rute, type Jezik } from "@/lib/i18n";
import { CV, EMAIL, GITHUB_URL, LINKEDIN_URL, TELEFON, TELEFON_LINK } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

/** Prvi ekran: list sa imenom levo, fotografija preko cele visine desno. */
export default function Uvod({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];
  const p = t.pocetna;

  return (
    <section className="rub grid lg:min-h-[max(38rem,calc(100svh-5.5rem))] lg:grid-cols-2 lg:gap-3">
      <div className="relative h-[42svh] min-h-72 overflow-hidden lg:order-last lg:h-auto">
        <Image
          src="/slike/mihajlo-stamenkovic.jpg"
          alt={p.slikaAlt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="prva-slika object-cover object-[50%_38%] lg:object-[50%_70%]"
        />
      </div>

      <div className="papir relative mx-3 -mt-10 flex flex-col p-5 sm:p-8 lg:mx-0 lg:mt-0 lg:p-10">
        <div className="my-auto pb-8 pt-2 lg:py-6">
          <h1 className="prvi text-[clamp(2.6rem,13.2vw,5.5rem)] leading-[0.95] tracking-[-0.035em] lg:text-[clamp(3.5rem,7.3vw,8.25rem)]">
            Mihajlo
            <br />
            Stamenković
          </h1>
          <p className="prvi mt-7 max-w-[34ch] text-uvod font-semibold" style={{ "--k": 1 } as React.CSSProperties}>
            {p.izjava}
          </p>
          <p className="prvi mt-4 max-w-[58ch]" style={{ "--k": 2 } as React.CSSProperties}>
            {p.opis}
          </p>
          <div className="prvi mt-7 flex flex-wrap items-center gap-x-7 gap-y-3" style={{ "--k": 3 } as React.CSSProperties}>
            <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme">
              {t.preuzmiCv}
              <span className="sr-only"> (PDF, {t.noviProzor})</span>
            </a>
            <Link href={rute.projekti[jezik]} className="veza py-2 font-semibold">
              {p.projekti}
            </Link>
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>
            <a href={TELEFON_LINK} className="veza inline-block py-1.5">{TELEFON}</a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`} className="veza inline-block py-1.5">{EMAIL}</a>
          </li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="veza inline-block py-1.5">LinkedIn</a>
          </li>
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener" className="veza inline-block py-1.5">GitHub</a>
          </li>
        </ul>
        <div className="mt-6">
          <TrakaMeseca />
        </div>
      </div>
    </section>
  );
}
