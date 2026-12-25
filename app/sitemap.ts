import type { MetadataRoute } from "next";
import { jezici, putanjaOblasti, putanjaProjekta, rute, type Tekst } from "@/lib/i18n";
import { oblasti } from "@/lib/oblasti";
import { BASE_URL } from "@/lib/profil";
import { projects } from "@/lib/projects-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const strane: { putanja: Tekst; priority: number }[] = [
    { putanja: rute.pocetna, priority: 1 },
    { putanja: rute.projekti, priority: 0.8 },
    { putanja: rute.oMeni, priority: 0.8 },
    { putanja: rute.kontakt, priority: 0.5 },
    ...oblasti.map((o) => ({ putanja: putanjaOblasti(o.slug), priority: 0.7 })),
    ...projects.map((p) => ({ putanja: putanjaProjekta(p.slug), priority: 0.6 })),
  ];
  const lastModified = new Date();

  return strane.flatMap(({ putanja, priority }) =>
    jezici.map((jezik) => ({
      url: `${BASE_URL}${putanja[jezik]}`,
      lastModified,
      priority,
      alternates: {
        languages: { sr: `${BASE_URL}${putanja.sr}`, en: `${BASE_URL}${putanja.en}` },
      },
    }))
  );
}
