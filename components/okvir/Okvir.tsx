import Podnozje from "./Podnozje";
import Zaglavlje from "./Zaglavlje";
import type { Jezik, Strana, Tekst } from "@/lib/i18n";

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
      <Zaglavlje jezik={jezik} putanja={putanja} strana={strana} />
      <main className="okvir">
        {children}
      </main>
      <Podnozje jezik={jezik} />
    </>
  );
}
