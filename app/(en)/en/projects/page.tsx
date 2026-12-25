import type { Metadata } from "next";
import ProjektiStrana from "@/components/strane/ProjektiStrana";
import { rute } from "@/lib/i18n";
import { metapodaci } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

const t = tekstovi.en.projekti;

export const metadata: Metadata = metapodaci({ jezik: "en", naslov: t.naslov, opis: t.opis, putanja: rute.projekti });

export default function Page() {
  return <ProjektiStrana jezik="en" />;
}
