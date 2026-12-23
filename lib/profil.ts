/**
 * Jedini izvor činjenica o Mihajlu koje se ponavljaju na sajtu (metapodaci,
 * JSON-LD, /o-meni, /kontakt, llms.txt, OG slika). Prati glavni CV, a ne verziju
 * za pojedinačnu poziciju. Kad se promeni glavni CV, menja se ovaj fajl.
 */

export const BASE_URL = "https://stamenkovicc.com";

export const EMAIL = "mihajlo@stamenkovicc.com";
export const LINKEDIN_URL = "https://linkedin.com/in/mihajlo-stamenkovic";
export const GITHUB_URL = "https://github.com/ejajti";
export const STUDIO_URL = "https://www.ejajti.com";

/** Bez titule posla u naslovu: sajt važi za sve pozicije. */
export const NASLOV = "Portfolio";
export const PODNASLOV = "Ko sam, šta znam i šta sam radio";

export const KRATAK_OPIS =
  "Mihajlo Stamenković, diplomirani inženjer organizacionih nauka iz Beograda. Ko sam, šta znam i šta sam radio: aplikacije, podaci, automatizacija i sajtovi.";

export interface GrupaVestina {
  naziv: string;
  stavke: string[];
}

export const vestine: GrupaVestina[] = [
  {
    naziv: "Jezici",
    stavke: ["TypeScript", "JavaScript", "SQL", "Java 17", "Python", "HTML / CSS"],
  },
  {
    naziv: "Frontend",
    stavke: ["React", "Next.js", "Tailwind CSS", "PWA", "Three.js", "GSAP"],
  },
  {
    naziv: "Backend",
    stavke: ["Node.js", "REST API", "SOAP integracija", "JDBC", "Java EE (Plexus)"],
  },
  {
    naziv: "Baze podataka",
    stavke: ["PostgreSQL", "Supabase", "Drizzle ORM", "MySQL", "SQLite"],
  },
  {
    naziv: "Podaci i izveštaji",
    stavke: ["Excel", "Usklađivanje izvoza iz ERP-a", "PDF", "XML", "CSV"],
  },
  {
    naziv: "Testiranje",
    stavke: ["Vitest", "Playwright", "pgTAP"],
  },
  {
    naziv: "Isporuka",
    stavke: ["Git", "GitHub Actions", "Vercel", "Docker", "Cloudflare", "Maven", "Gradle", "Ant"],
  },
  {
    naziv: "Bezbednost",
    stavke: ["Pristup po ulogama", "Row-Level Security", "SIEM", "XDR"],
  },
  {
    naziv: "AI i automatizacija",
    stavke: ["Claude Code", "Claude API", "n8n"],
  },
  {
    naziv: "Način rada",
    stavke: ["Specifikacija", "Poslovna pravila", "Test plan", "Code review", "Scrum"],
  },
];

/** Oblasti znanja za schema.org `knowsAbout`. */
export const OBLASTI_ZNANJA = [
  "Razvoj web aplikacija",
  "Automatizacija poslovnih procesa",
  "Poslovni izveštaji",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "SQL",
  "Java",
  "Python",
  "Microsoft Excel",
  "Playwright",
  "Informaciona bezbednost",
];
