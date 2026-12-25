import Podnozje from "./Podnozje";
import Zaglavlje from "./Zaglavlje";
import type { Jezik, Strana, Tekst } from "@/lib/i18n";
import { tekstovi } from "@/lib/tekstovi";

interface OkvirProps {
  jezik: Jezik;
  /** Adresa ove strane na oba jezika, za prelazak sa jezika na jezik. */
  putanja: Tekst;
  strana?: Strana;
  children: React.ReactNode;
}

/** Zajednički okvir svake strane: zaglavlje, sadržaj i kontakt na dnu. */
export default function Okvir({ jezik, putanja, strana, children }: OkvirProps) {
  return (
    <>
      <a
        href="#sadrzaj"
        className="dugme sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
      >
        {tekstovi[jezik].nav.preskoci}
      </a>
      <Zaglavlje jezik={jezik} putanja={putanja} strana={strana} />
      <main id="sadrzaj" tabIndex={-1} className="okvir outline-none">
        {children}
      </main>
      <Podnozje jezik={jezik} />
    </>
  );
}
