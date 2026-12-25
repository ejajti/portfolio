import Oznake from "@/components/Oznake";
import type { Jezik } from "@/lib/i18n";
import { iskustvo, obrazovanje } from "@/lib/profil";

/** Osa ide od prvog posla do kraja tekuće godine. */
const POCETAK = Math.min(...iskustvo.map((x) => x.odKad));
const KRAJ = 2027;
const GODINE = [2024, 2025, 2026];
const udeo = (godina: number) => ((Math.max(godina, POCETAK) - POCETAK) / (KRAJ - POCETAK)) * 100;

/** Vremenska osa poslova, pa ispod nje po jedna kolona za svaki posao i za fakultet. */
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
      <Osa />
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
function Osa() {
  return (
    <div aria-hidden="true" className="relative mb-9 hidden pt-8 sm:block">
      {GODINE.map((g) => (
        <span
          key={g}
          className="absolute inset-y-0 border-l border-linija pl-2 text-sm text-tiho"
          style={{ left: `${udeo(g)}%` }}
        >
          {g}
        </span>
      ))}
      <div className="relative grid gap-1.5 pb-1">
        {iskustvo.toReversed().map((x) => (
          <div
            key={x.firma}
            className="traka"
            style={{ marginLeft: `${udeo(x.odKad)}%`, width: `${udeo(x.doKad ?? KRAJ) - udeo(x.odKad)}%` }}
          >
            {x.firma}
          </div>
        ))}
      </div>
    </div>
  );
}
