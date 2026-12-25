import Link from "next/link";
import { drugi, rute, type Jezik, type Strana, type Tekst } from "@/lib/i18n";
import { CV, IME } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

interface ZaglavljeProps {
  jezik: Jezik;
  putanja: Tekst;
  strana?: Strana;
}

/** Ime, tri linka, drugi jezik i CV. Sve stane i na telefon, pa nema menija. */
export default function Zaglavlje({ jezik, putanja, strana }: ZaglavljeProps) {
  const t = tekstovi[jezik];
  const linkovi: { id: Strana; tekst: string }[] = [
    { id: "projekti", tekst: t.nav.projekti },
    { id: "oMeni", tekst: t.nav.oMeni },
    { id: "kontakt", tekst: t.nav.kontakt },
  ];

  return (
    <header className="rub grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-3 lg:grid-cols-[1fr_auto_auto] lg:gap-x-10">
      <Link href={rute.pocetna[jezik]} className="py-2 text-uvod font-semibold tracking-tight">
        {IME}
      </Link>

      <nav
        aria-label={t.nav.glavna}
        className="order-last col-span-2 lg:order-none lg:col-span-1"
      >
        <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-8">
          {linkovi.map(({ id, tekst }) => (
            <li key={id}>
              <Link
                href={rute[id][jezik]}
                aria-current={strana === id ? "page" : undefined}
                className="veza inline-block py-2.5 decoration-transparent hover:decoration-current aria-[current=page]:decoration-current"
              >
                {tekst}
              </Link>
            </li>
          ))}
          <li>
            {/* Drugi jezik ima svoj korenski layout, pa je ovo običan link. */}
            <a
              href={putanja[drugi(jezik)]}
              hrefLang={drugi(jezik)}
              lang={drugi(jezik)}
              title={t.jezik.opis}
              className="veza inline-block py-2.5 text-bledo decoration-transparent hover:decoration-current"
            >
              {t.jezik.naziv}
            </a>
          </li>
        </ul>
      </nav>

      <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme min-h-11! px-4! py-2!">
        {t.preuzmiCv}
        <span className="sr-only"> (PDF, {t.noviProzor})</span>
      </a>
    </header>
  );
}
