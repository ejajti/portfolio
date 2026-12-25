import type { Metadata } from "next";
import PocetnaStrana from "@/components/strane/PocetnaStrana";
import { rute } from "@/lib/i18n";
import { OPIS } from "@/lib/profil";
import { metapodaci } from "@/lib/seo";

export const metadata: Metadata = metapodaci({ jezik: "en", opis: OPIS.en, putanja: rute.pocetna });

export default function Page() {
  return <PocetnaStrana jezik="en" />;
}
