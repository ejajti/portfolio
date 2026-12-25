import type { Spisak, Tekst } from "./i18n";

/**
 * Jedini izvor činjenica o Mihajlu (metapodaci, JSON-LD, O meni, kontakt,
 * llms.txt, OG slika). Prati glavni CV, a ne verziju za pojedinačnu poziciju:
 * kad se promeni glavni CV, menja se ovaj fajl.
 */

export const BASE_URL = "https://stamenkovicc.com";
export const IME = "Mihajlo Stamenković";
export const EMAIL = "mihajlo@stamenkovicc.com";
export const TELEFON = "+381 69 281 2200";
export const TELEFON_LINK = "tel:+381692812200";
export const LINKEDIN_URL = "https://linkedin.com/in/mihajlo-stamenkovic";
export const GITHUB_URL = "https://github.com/ejajti";
export const STUDIO_URL = "https://www.ejajti.com";

/** Opšti CV od jedne strane, bez naziva pozicije. */
export const CV: Tekst = {
  sr: "/cv/Mihajlo-Stamenkovic-CV-SR.pdf",
  en: "/cv/Mihajlo-Stamenkovic-CV-EN.pdf",
};

export const GRAD: Tekst = { sr: "Beograd, Srbija", en: "Belgrade, Serbia" };

export const OPIS: Tekst = {
  sr: "Mihajlo Stamenković, diplomirani inženjer organizacionih nauka iz Beograda. Automatizacija procesa, rad sa AI alatima, poslovne aplikacije, podaci i bezbednost.",
  en: "Mihajlo Stamenković, information systems graduate from Belgrade. Process automation, work with AI tools, business applications, data and security.",
};

export interface Posao {
  firma: string;
  uloga: Tekst;
  period: Tekst;
  /** Godine kao decimalni broj, za crtu na vremenskoj osi. Bez `doKad`: traje i danas. */
  odKad: number;
  doKad?: number;
  /** Jedna do dve kratke rečenice: šta sam tamo radio. */
  opis: Tekst;
  alati: string[];
  /** Pojedinosti za stranu O meni. */
  stavke: Spisak;
}

/** Od najnovijeg ka najstarijem. */
export const iskustvo: Posao[] = [
  {
    firma: "ejajti",
    uloga: { sr: "Suosnivač", en: "Co-founder" },
    period: { sr: "2026 – danas", en: "2026 – present" },
    odKad: 2026,
    opis: {
      sr: "Studio koji vodim sa kolegom. Devet projekata u upotrebi, tri u izradi.",
      en: "A studio I run with a colleague. Nine projects in use, three in progress.",
    },
    alati: ["Claude Code", "Next.js", "PostgreSQL", "n8n"],
    stavke: {
      sr: [
        "Razgovaram sa klijentima i pišem specifikaciju.",
        "Vodim AI agenta (Claude Code) koji piše kod.",
        "Proveravam brojeve u izveštajima prema izvozu iz ERP-a.",
        "Puštam rešenje u rad i obučavam ljude.",
      ],
      en: [
        "I talk to clients and write the specification.",
        "I lead the AI agent (Claude Code) that writes the code.",
        "I check the numbers in reports against the ERP export.",
        "I put the solution into use and train people.",
      ],
    },
  },
  {
    firma: "XBP Global",
    uloga: { sr: "Softverski developer, praksa", en: "Software Developer Intern" },
    period: { sr: "avgust 2025 – avgust 2026", en: "August 2025 – August 2026" },
    odKad: 2025.58,
    doKad: 2026.67,
    opis: {
      sr: "Program u Javi koji XML fajlove automatski upisuje u bazu.",
      en: "A Java program that loads XML files into a database automatically.",
    },
    alati: ["Java", "MySQL", "PostgreSQL", "Docker"],
    stavke: {
      sr: [
        "Program u Javi 17: prati folder, upisuje XML u MySQL i pravi CSV, PDF i ZIP.",
        "Build dva povezana projekta jednom komandom, kroz Ant.",
        "Rad sa PostgreSQL bazama, Docker-om, Maven-om i Gradle-om.",
        "Obuka za Plexus, platformu firme za poslovne procese.",
      ],
      en: [
        "A Java 17 program: watches a folder, loads XML into MySQL and produces CSV, PDF and ZIP.",
        "The build of two linked projects with one command, using Ant.",
        "Work with PostgreSQL databases, Docker, Maven and Gradle.",
        "Training on Plexus, the company’s business process platform.",
      ],
    },
  },
  {
    firma: "NovaDefense",
    uloga: { sr: "Junior SOC analitičar", en: "Junior SOC Analyst" },
    period: { sr: "oktobar 2024 – maj 2025", en: "October 2024 – May 2025" },
    odKad: 2024.75,
    doKad: 2025.42,
    opis: {
      sr: "Bezbednosni alarmi, oko 30 dnevno u timu.",
      en: "Security alerts, about 30 a day in a team.",
    },
    alati: ["Microsoft Azure", "Sentinel", "Defender", "Entra ID"],
    stavke: {
      sr: [
        "Nadzor oko 1.000 uređaja velikih firmi, na platformi Microsoft Azure.",
        "Istraživanje sumnjivih adresa, fajlova i phishing mejlova.",
        "Procena koje slučajeve treba proslediti starijim kolegama.",
        "Dokumentovanje nalaza.",
      ],
      en: [
        "Monitoring about 1,000 devices of large companies, in Microsoft Azure.",
        "Investigating suspicious addresses, files and phishing emails.",
        "Judging which cases to pass on to senior colleagues.",
        "Documenting the findings.",
      ],
    },
  },
];

export const obrazovanje = {
  kratko: { sr: "FON", en: "FON" },
  skola: {
    sr: "Fakultet organizacionih nauka, Univerzitet u Beogradu",
    en: "Faculty of Organisational Sciences, University of Belgrade",
  },
  smer: { sr: "Informacioni sistemi i tehnologije", en: "Information Systems and Technologies" },
  period: { sr: "2021 – 2026", en: "2021 – 2026" },
  odKad: 2021.75,
  doKad: 2026.7,
} satisfies Record<string, Tekst | number>;

export const sertifikati: { naziv: string; izdavac: string; datum: Tekst }[] = [
  {
    naziv: "Trend Vision One: Platform Advanced",
    izdavac: "Trend Micro",
    datum: { sr: "decembar 2024.", en: "December 2024" },
  },
  {
    naziv: "Trend Vision One: XDR Advanced",
    izdavac: "Trend Micro",
    datum: { sr: "decembar 2024.", en: "December 2024" },
  },
];

export const govorniJezici: { jezik: Tekst; nivo: Tekst }[] = [
  { jezik: { sr: "Srpski", en: "Serbian" }, nivo: { sr: "maternji", en: "native" } },
  { jezik: { sr: "Engleski", en: "English" }, nivo: { sr: "C1", en: "C1" } },
];

/** Za schema.org `knowsAbout`. */
export const OBLASTI_ZNANJA: Spisak = {
  sr: [
    "Automatizacija poslovnih procesa",
    "Rad sa AI agentima",
    "Poslovne aplikacije",
    "Poslovni izveštaji",
    "SQL",
    "PostgreSQL",
    "TypeScript",
    "React",
    "Next.js",
    "Java",
    "Python",
    "Microsoft Azure",
    "Informaciona bezbednost",
  ],
  en: [
    "Business process automation",
    "Working with AI agents",
    "Business applications",
    "Business reporting",
    "SQL",
    "PostgreSQL",
    "TypeScript",
    "React",
    "Next.js",
    "Java",
    "Python",
    "Microsoft Azure",
    "Information security",
  ],
};
