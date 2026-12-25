import JsonLd from "@/components/JsonLd";
import KakoRadim from "@/components/KakoRadim";
import Okvir from "@/components/okvir/Okvir";
import Fascikle from "@/components/pocetna/Fascikle";
import PrikazAlata from "@/components/pocetna/PrikazAlata";
import PutDovde from "@/components/pocetna/PutDovde";
import RucniPosao from "@/components/pocetna/RucniPosao";
import Sajtovi from "@/components/pocetna/Sajtovi";
import Uvod from "@/components/pocetna/Uvod";
import { rute, type Jezik } from "@/lib/i18n";
import { oblasti } from "@/lib/oblasti";
import { projects } from "@/lib/projects-data";
import { sajtJsonLd } from "@/lib/seo";

export default function PocetnaStrana({ jezik }: { jezik: Jezik }) {
  const javniSajtovi = projects.filter((p) => p.slika && p.slug.sr !== "sajt-za-ordinaciju");

  // U browser ide samo ono što fascikle prikazuju, a ne svi podaci o projektima.
  const fascikle = oblasti.map((oblast) => ({
    oblast,
    projekti: oblast.izdvojeno.flatMap((slug) =>
      projects
        .filter((p) => p.slug.sr === slug)
        .map(({ slug, naziv, kratko }) => ({ slug, naziv, kratko }))
    ),
  }));

  return (
    <Okvir jezik={jezik} putanja={rute.pocetna} strana="pocetna">
      <JsonLd podaci={sajtJsonLd(jezik)} />
      <Uvod jezik={jezik} />
      <RucniPosao jezik={jezik} />
      <PrikazAlata jezik={jezik} />
      <Fascikle jezik={jezik} oblasti={fascikle} />
      <Sajtovi jezik={jezik} sajtovi={javniSajtovi.map(({ slug, naziv, kontekst, slika }) => ({ slug, naziv, kontekst, slika }))} />
      <PutDovde jezik={jezik} />
      <KakoRadim jezik={jezik} />
    </Okvir>
  );
}
