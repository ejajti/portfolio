import type { Metadata } from "next";
import KontaktStrana from "@/components/strane/KontaktStrana";
import { rute } from "@/lib/i18n";
import { metapodaci } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

const t = tekstovi.sr.kontakt;

export const metadata: Metadata = metapodaci({ jezik: "sr", naslov: t.naslov, opis: t.uvod, putanja: rute.kontakt });

export default function Page() {
  return <KontaktStrana jezik="sr" />;
}
