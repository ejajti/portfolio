/** Dva jezika sajta. Srpski je na korenu (/), engleski pod /en. */
export type Jezik = "sr" | "en";

/** Tekst na oba jezika. Prevod koji nedostaje je greška u tipovima, ne na sajtu. */
export type Tekst = Record<Jezik, string>;
export type Spisak = Record<Jezik, string[]>;

export const jezici: Jezik[] = ["sr", "en"];

export function drugi(jezik: Jezik): Jezik {
  return jezik === "sr" ? "en" : "sr";
}

export const rute = {
  pocetna: { sr: "/", en: "/en" },
  projekti: { sr: "/projekti", en: "/en/projects" },
  oMeni: { sr: "/o-meni", en: "/en/about" },
  kontakt: { sr: "/kontakt", en: "/en/contact" },
} satisfies Record<string, Tekst>;

export type Strana = keyof typeof rute;

export function putanjaProjekta(slug: Tekst): Tekst {
  return { sr: `/projekti/${slug.sr}`, en: `/en/projects/${slug.en}` };
}

export function putanjaOblasti(slug: Tekst): Tekst {
  return { sr: `/oblasti/${slug.sr}`, en: `/en/areas/${slug.en}` };
}
