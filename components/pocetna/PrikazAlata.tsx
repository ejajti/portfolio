"use client";

import { useEffect, useRef, useState } from "react";
import type { Jezik } from "@/lib/i18n";
import { tekstovi } from "@/lib/tekstovi";

/** Izmišljena imena i vremena; prikaz ne sadrži podatke nijednog klijenta. */
const REDOVI: [ime: string, dolazak: string, odlazak: string | null][] = [
  ["Ana Ilić", "07:56", "16:02"],
  ["Bojan Savić", "08:01", "16:04"],
  ["Vesna Đurić", "07:48", "15:58"],
  ["Goran Pešić", "08:12", "16:15"],
  ["Dejan Lukić", "07:59", null],
  ["Jelena Marić", "07:52", "16:00"],
  ["Luka Tomić", "08:05", "16:10"],
  ["Nada Kostić", "07:55", "16:01"],
];

const KORAK_MS = 340;

function sati(od: string, doVremena: string): string {
  const uMinute = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3));
  const m = uMinute(doVremena) - uMinute(od);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}

/**
 * Jedina stvar na sajtu koju posetilac može da pokrene: alat koji popunjava
 * tabelu. Bez JavaScript-a i uz „manje pokreta“ tabela je odmah popunjena.
 */
export default function PrikazAlata({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].pocetna.demo;
  const [upisano, setUpisano] = useState(REDOVI.length);
  const sekcija = useRef<HTMLDivElement>(null);
  const tajmer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const radi = upisano < REDOVI.length;

  function pokreni() {
    clearInterval(tajmer.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    setUpisano(0);
    tajmer.current = setInterval(() => {
      n += 1;
      setUpisano(n);
      if (n >= REDOVI.length) clearInterval(tajmer.current);
    }, KORAK_MS);
  }

  useEffect(() => {
    const el = sekcija.current;
    if (!el) return;
    const posmatrac = new IntersectionObserver(
      ([unos]) => {
        if (!unos.isIntersecting) return;
        posmatrac.disconnect();
        pokreni();
      },
      { threshold: 0.6 }
    );
    posmatrac.observe(el);
    return () => {
      posmatrac.disconnect();
      clearInterval(tajmer.current);
    };
  }, []);

  return (
    <section aria-labelledby="demo" className="rub odeljak">
      <div className="mreza items-center gap-y-10">
        <div className="lg:col-span-5! xl:col-span-4!">
          <h2 id="demo" className="ulaz text-naslov">{t.naslov}</h2>
          <p className="ulaz mt-5">{t.opis}</p>

          <p className="ulaz mt-8 font-semibold">{t.zaSto}</p>
          <div className="ulaz mt-3 grid gap-1.5">
            <p className="bg-papir px-4 py-3 font-semibold text-mastilo">{t.rucno}</p>
            <p className="flex items-center gap-3 font-semibold">
              <span aria-hidden="true" className="h-12 w-[6.67%] shrink-0 bg-zad" />
              {t.alat}
            </p>
          </div>

          <button type="button" onClick={pokreni} disabled={radi} className="dugme mt-8 min-w-44">
            {radi ? t.radi : t.pokreni}
          </button>
        </div>

        <div ref={sekcija} data-ui className="papir p-3 sm:p-6 lg:col-start-6! lg:col-span-7! xl:col-start-6! xl:col-span-7!">
          <table className="w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-1 tabular-nums">
            <caption className="pb-3 text-left text-uvod font-semibold">{t.tabela}</caption>
            <thead>
              <tr className="text-left">
                {t.kolone.map((kolona, i) => (
                  <th key={kolona} scope="col" className={`px-2 pb-1 sm:px-4 ${i === 0 ? "w-[42%] sm:w-[37%]" : ""} ${i === 3 ? "hidden sm:table-cell" : ""}`}>
                    {kolona}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REDOVI.map(([ime, dolazak, odlazak], i) => {
                const gotov = i < upisano;
                const vidljivo = `transition-opacity duration-200 ${gotov ? "" : "opacity-0"}`;
                const sporno = gotov && !odlazak ? "bg-mastilo font-semibold text-papir" : "";
                return (
                  <tr key={ime} className={`transition-colors duration-300 ${gotov ? "bg-zad" : "bg-papir-2"}`}>
                    <th scope="row" className="truncate px-2 py-2.5 text-left sm:px-4">{ime}</th>
                    <td className="px-2 sm:px-4"><span className={vidljivo}>{dolazak}</span></td>
                    <td className={`px-2 sm:px-4 ${sporno}`}>
                      <span className={vidljivo}>{odlazak ?? t.zaProveru}</span>
                    </td>
                    <td className={`hidden px-2 sm:table-cell sm:px-4 ${sporno}`}>
                      <span className={vidljivo}>{odlazak ? sati(dolazak, odlazak) : null}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p role="status" className="mt-3 min-h-[3.1em] px-1 sm:min-h-[1.6em]">
            {radi ? `${t.uToku} ${upisano} ${t.od} ${REDOVI.length}` : t.gotovo}
          </p>
        </div>
      </div>
    </section>
  );
}
