import Oznake from "@/components/Oznake";
import type { Jezik } from "@/lib/i18n";
import { iskustvo, obrazovanje } from "@/lib/profil";

/** Osa ide od godine upisa fakulteta do kraja tekuće godine. */
const GODINE = [2021, 2022, 2023, 2024, 2025, 2026];
const POCETAK = GODINE[0];
const udeo = (godina: number) => ((godina - POCETAK) / GODINE.length) * 100;

/** Tri posla i fakultet: vremenska osa, pa ispod nje po jedna kolona za svako mesto. */
export default function VremenskaLinija({ jezik }: { jezik: Jezik }) {
  const mesta = [
    ...iskustvo.map((x) => ({
      naziv: x.firma,
      uloga: x.uloga[jezik],
      period: x.period[jezik],
      opis: x.opis[jezik],
      alati: x.alati,
    })),
    {
      naziv: obrazovanje.kratko[jezik],
      uloga: obrazovanje.smer[jezik],
      period: obrazovanje.period[jezik],
      opis: undefined,
      alati: [],
    },
  ];

  return (
    <>
      <Osa jezik={jezik} />
      <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {mesta.map((m) => (
          <li key={m.naziv}>
            <h3 className="text-xl">{m.naziv}</h3>
            <p className="font-medium">{m.uloga}</p>
            <p className="text-sm text-tiho">{m.period}</p>
            {m.opis ? <p className="mt-2 mb-4">{m.opis}</p> : null}
            <Oznake stavke={m.alati} />
          </li>
        ))}
      </ol>
    </>
  );
}

/** Slika istih perioda koji pišu ispod, pa je čitači ekrana preskaču. Na telefonu je nema. */
function Osa({ jezik }: { jezik: Jezik }) {
  const trake = [
    { naziv: `${obrazovanje.kratko[jezik]}, ${obrazovanje.smer[jezik]}`, odKad: obrazovanje.odKad, doKad: obrazovanje.doKad },
    ...iskustvo.toReversed().map((x) => ({ naziv: x.firma, odKad: x.odKad, doKad: x.doKad ?? POCETAK + GODINE.length })),
  ];

  return (
    <div aria-hidden="true" className="relative mb-9 hidden pt-8 sm:block">
      <div className="absolute inset-0 grid grid-cols-6 text-sm text-tiho">
        {GODINE.map((g) => (
          <span key={g} className="border-l border-linija pl-2">{g}</span>
        ))}
      </div>
      <div className="relative grid gap-1.5 pb-1">
        {trake.map((t, i) => (
          <div
            key={t.naziv}
            className={`traka ${i === 0 ? "bg-svetlo" : "bg-akcenat text-white"}`}
            style={{ marginLeft: `${udeo(t.odKad)}%`, width: `${udeo(t.doKad) - udeo(t.odKad)}%` }}
          >
            {t.naziv}
          </div>
        ))}
      </div>
    </div>
  );
}
