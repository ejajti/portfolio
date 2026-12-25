"use client";

import Link from "next/link";
import { useState } from "react";
import { putanjaOblasti, putanjaProjekta, type Jezik } from "@/lib/i18n";
import type { Oblast } from "@/lib/oblasti";
import type { Project } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

const BOJE = [
  "bg-zad text-mastilo",
  "bg-papir text-mastilo",
  "bg-[#7ba595] text-mastilo",
  "bg-[#c6c8bc] text-mastilo",
  "bg-[#33413c] text-papir",
];

interface FascikleProps {
  jezik: Jezik;
  oblasti: { oblast: Oblast; projekti: Pick<Project, "slug" | "naziv" | "kratko">[] }[];
}

/** Oblasti znanja kao fascikle: jedna je uvek otvorena, jezičak otvara drugu. */
export default function Fascikle({ jezik, oblasti }: FascikleProps) {
  const t = tekstovi[jezik].pocetna.oblasti;
  const [otvorena, setOtvorena] = useState(0);

  function otvori(i: number, dugme: HTMLButtonElement) {
    setOtvorena(i);
    // Na telefonu se fascikla iznad zatvori, pa bi jezičak pobegao van ekrana.
    requestAnimationFrame(() => {
      if (dugme.getBoundingClientRect().top < 0) dugme.scrollIntoView({ block: "start" });
    });
  }

  return (
    <section aria-labelledby="oblasti" className="rub odeljak">
      <h2 id="oblasti" className="ulaz text-naslov">{t.naslov}</h2>

      {/* Bez skripte jezičci ne rade, pa su sve fascikle otvorene. */}
      <noscript>
        <style>{".fascikla-telo[data-zatvorena]{display:grid!important;grid-row:auto!important}"}</style>
      </noscript>

      <div className="fascikle mt-10 lg:mt-14">
        {oblasti.map(({ oblast, projekti }, i) => (
          <Fascikla
            key={oblast.id}
            naziv={oblast.naziv[jezik]}
            id={oblast.id}
            boja={BOJE[i % BOJE.length]}
            otvorena={i === otvorena}
            onOtvori={(dugme) => otvori(i, dugme)}
          >
            <div className="flex flex-col items-start gap-7 lg:col-span-5!">
              <p className="text-uvod">{oblast.kratko[jezik]}</p>
              <Link href={putanjaOblasti(oblast.slug)[jezik]} className="veza font-semibold">
                {t.sve}
                <span className="sr-only">: {oblast.naziv[jezik]}</span>
              </Link>
            </div>

            <div className="lg:col-start-7! lg:col-span-6!">
              <h4 className="font-semibold">{t.gde}</h4>
              <ul className="mt-3 grid gap-4">
                {projekti.map((p) => (
                  <li key={p.slug.sr}>
                    <Link href={putanjaProjekta(p.slug)[jezik]} className="veza font-semibold">
                      {p.naziv[jezik]}
                    </Link>
                    <p>{p.kratko[jezik]}</p>
                  </li>
                ))}
              </ul>
            </div>

            <p className="lg:self-end">
              <span className="font-semibold">{t.alati}: </span>
              {oblast.alati.join(", ")}
            </p>
          </Fascikla>
        ))}
      </div>
    </section>
  );
}

interface FasciklaProps {
  naziv: string;
  id: string;
  boja: string;
  otvorena: boolean;
  onOtvori: (dugme: HTMLButtonElement) => void;
  children: React.ReactNode;
}

function Fascikla({ naziv, id, boja, otvorena, onOtvori, children }: FasciklaProps) {
  return (
    <>
      <h3 className="fascikla-naslov flex items-end">
        <button
          type="button"
          aria-expanded={otvorena}
          aria-controls={`fascikla-${id}`}
          onClick={(e) => onOtvori(e.currentTarget)}
          className={`jezicak w-full px-7 text-left text-uvod font-semibold lg:px-6 lg:text-telo lg:whitespace-nowrap 2xl:px-7 2xl:text-uvod transition-[padding] duration-300 focus-visible:underline focus-visible:decoration-4 focus-visible:underline-offset-4 focus-visible:outline-none ${boja} ${
            otvorena ? "py-4 xl:pb-5" : "cursor-pointer py-3 hover:py-4"
          }`}
        >
          {naziv}
        </button>
      </h3>
      <div
        id={`fascikla-${id}`}
        data-zatvorena={otvorena ? undefined : ""}
        className={`fascikla-telo mreza content-start gap-y-8 p-5 sm:p-8 lg:content-between lg:p-10 ${boja}`}
      >
        {children}
      </div>
    </>
  );
}
