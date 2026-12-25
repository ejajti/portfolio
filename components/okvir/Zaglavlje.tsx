import Link from "next/link";
import JezikPrekidac from "./JezikPrekidac";
import { rute, type Jezik, type Strana, type Tekst } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

interface ZaglavljeProps {
  jezik: Jezik;
  putanja: Tekst;
  strana?: Strana;
}

/** Ime, tri linka i prekidač jezika. Na telefonu linkovi idu u drugi red. */
export default function Zaglavlje({ jezik, putanja, strana }: ZaglavljeProps) {
  const t = tekstovi[jezik].nav;
  const linkovi: { id: Strana; tekst: string }[] = [
    { id: "projekti", tekst: t.projekti },
    { id: "oMeni", tekst: t.oMeni },
    { id: "kontakt", tekst: t.kontakt },
  ];

  return (
    <header className="okvir flex flex-wrap items-center justify-between gap-x-8 pt-5 sm:flex-nowrap">
      <Link href={rute.pocetna[jezik]} className="py-2 font-semibold sm:mr-auto">
        {IME}
      </Link>
      <nav aria-label={t.glavna} className="order-last w-full sm:order-none sm:w-auto">
        <ul className="flex gap-x-6">
          {linkovi.map(({ id, tekst }) => (
            <li key={id}>
              <Link
                href={rute[id][jezik]}
                aria-current={strana === id ? "page" : undefined}
                className="inline-block py-2 text-tiho transition-colors hover:text-mastilo aria-[current=page]:font-medium aria-[current=page]:text-mastilo"
              >
                {tekst}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <JezikPrekidac jezik={jezik} putanja={putanja} />
    </header>
  );
}
