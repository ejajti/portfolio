import type { Metadata } from "next";
import OMeniStrana from "@/components/strane/OMeniStrana";
import { rute } from "@/lib/i18n";
import { metapodaci } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

const t = tekstovi.sr.oMeni;

export const metadata: Metadata = metapodaci({ jezik: "sr", naslov: t.naslov, opis: tekstovi.sr.pocetna.opis, putanja: rute.oMeni });

export default function Page() {
  return <OMeniStrana jezik="sr" />;
}
