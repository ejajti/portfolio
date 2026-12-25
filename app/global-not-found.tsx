import type { Metadata } from "next";
import Link from "next/link";
import { piazzolla } from "@/lib/fontovi";
import { jezici, rute } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";
import "./globals.css";

export const metadata: Metadata = {
  title: `${tekstovi.sr.nema.naslov} | ${IME}`,
  robots: { index: false },
};

/** 404 za obe jezičke verzije: jezik posetioca se ovde ne zna, pa stoje oba. */
export default function GlobalNotFound() {
  return (
    <html lang="sr" className={piazzolla.variable}>
      <body className="rub grid min-h-svh content-center gap-3 py-8 lg:grid-cols-2">
        {jezici.map((jezik, i) => {
          const t = tekstovi[jezik].nema;
          const Naslov = i === 0 ? "h1" : "h2";
          return (
            <section key={jezik} lang={jezik} className="papir p-6 sm:p-12">
              <Naslov className="text-naslov">{t.naslov}</Naslov>
              <p className="mt-5">{t.opis}</p>
              <Link href={rute.pocetna[jezik]} className="dugme mt-8">{t.nazad}</Link>
            </section>
          );
        })}
      </body>
    </html>
  );
}
