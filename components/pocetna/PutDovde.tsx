import Link from "next/link";
import { rute, type Jezik } from "@/lib/i18n";
import { iskustvo, obrazovanje } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

/** Put od fakulteta do danas, odštampan kao otcepljen list. */
export default function PutDovde({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].pocetna.put;
  const stanice = [
    { naziv: t.fonNaziv, opis: t.fon, period: obrazovanje.period[jezik] },
    ...[...iskustvo].reverse().map((p) => ({
      naziv: p.firma,
      opis: p.uloga[jezik],
      period: p.period[jezik],
    })),
  ];

  return (
    <section aria-labelledby="put" className="rub odeljak">
      <div className="mreza gap-y-10">
        <div className="lg:col-span-5!">
          <h2 id="put" className="ulaz text-naslov">{t.naslov}</h2>
          <p className="ulaz mt-6 max-w-[44ch] text-uvod">{t.opis}</p>
          <p className="ulaz mt-6">
            <Link href={rute.oMeni[jezik]} className="veza font-semibold">{t.sve}</Link>
          </p>
        </div>

        <div className="papir cik-cak p-5 sm:p-8 lg:col-start-7! lg:col-span-6!">
          <ol className="grid gap-7">
            {stanice.map((s) => (
              <li key={s.naziv} className="ulaz grid gap-x-6 sm:grid-cols-[1fr_auto]">
                <h3 className="text-uvod">{s.naziv}</h3>
                <p className="sm:row-span-2 sm:text-right">{s.period}</p>
                <p>{s.opis}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex flex-wrap justify-between gap-x-6 bg-mastilo px-4 py-3 font-semibold text-papir">
            <span>{t.zavrsni}</span>
            <span>{t.zavrsniTekst}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
