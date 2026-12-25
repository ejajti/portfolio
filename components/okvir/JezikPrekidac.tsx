import { jezici, type Jezik, type Tekst } from "@/lib/i18n";
import { tekstovi } from "@/lib/tekstovi";

interface JezikPrekidacProps {
  jezik: Jezik;
  /** Adresa iste strane na oba jezika. */
  putanja: Tekst;
}

/** SR | EN: vodi na istu stranu na drugom jeziku. */
export default function JezikPrekidac({ jezik, putanja }: JezikPrekidacProps) {
  const izgled = "flex min-h-9 min-w-11 items-center justify-center px-2.5 text-sm font-medium";

  return (
    <ul
      aria-label={tekstovi[jezik].nav.jezik}
      className="flex overflow-hidden rounded-md border border-mastilo"
    >
      {jezici.map((j) => (
        <li key={j}>
          {j === jezik ? (
            <span aria-current="true" className={`${izgled} bg-mastilo text-white`}>
              {j.toUpperCase()}
              <span className="sr-only"> ({tekstovi[j].naziv})</span>
            </span>
          ) : (
            // Svaki jezik ima svoj korenski layout, pa je ovo običan link.
            <a
              href={putanja[j]}
              hrefLang={j}
              lang={j}
              className={`${izgled} hover:bg-linija focus-visible:-outline-offset-2`}
            >
              {j.toUpperCase()}
              <span className="sr-only"> ({tekstovi[j].naziv})</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
