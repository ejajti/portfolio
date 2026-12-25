import type { Metadata } from "next";
import Link from "next/link";
import { font } from "@/lib/fontovi";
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
    <html lang="sr" className={font.variable}>
      <body>
        <main className="okvir grid min-h-svh content-center gap-14 py-10">
          {jezici.map((jezik, i) => {
            const t = tekstovi[jezik].nema;
            const Naslov = i === 0 ? "h1" : "h2";
            return (
              <section key={jezik} lang={jezik}>
                <Naslov className="text-3xl tracking-tight">{t.naslov}</Naslov>
                <p className="mt-3 text-tiho">{t.opis}</p>
                <Link href={rute.pocetna[jezik]} className="veza mt-3 inline-block py-1">{t.nazad}</Link>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
