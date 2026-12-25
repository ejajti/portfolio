import type { Spisak, Tekst } from "./i18n";
import type { OblastId } from "./oblasti";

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
  opis: Tekst;
  stavke: Spisak;
}

/** Od najnovijeg ka najstarijem. */
export const iskustvo: Posao[] = [
  {
    firma: "ejajti",
    uloga: { sr: "Suosnivač", en: "Co-founder" },
    period: { sr: "2026 – danas", en: "2026 – present" },
    opis: {
      sr: "Dvočlani studio za poslovne aplikacije, automatizaciju i sajtove. Na svakom projektu radimo kolega i ja zajedno. Devet projekata je u upotrebi, a tri su u izradi.",
      en: "A two-person studio for business applications, automation and websites. My colleague and I work on every project together. Nine projects are in use and three are in progress.",
    },
    stavke: {
      sr: [
        "Razgovaram sa klijentima i sa ljudima koji posao rade, pa od toga pišemo specifikaciju i poslovna pravila.",
        "Vodim AI agenta (Claude Code) koji piše kod: šta se pravi, kojim redom i po kojim pravilima.",
        "Pregledam izvoze iz poslovnog programa klijenta (ERP) i proveravam da li se brojevi u izveštajima slažu sa izvorom.",
        "Proveravam da li je rešenje ono što je klijent tražio, puštam ga u rad i obučavam ljude koji ga koriste.",
      ],
      en: [
        "I talk to clients and to the people who do the work, and we turn that into a specification and business rules.",
        "I lead the AI agent (Claude Code) that writes the code: what gets built, in what order and by which rules.",
        "I review exports from the client’s business software (ERP) and check that the numbers in reports match the source.",
        "I check that the solution is what the client asked for, put it into use and train the people who work with it.",
      ],
    },
  },
  {
    firma: "XBP Global",
    uloga: { sr: "Softverski developer, praksa", en: "Software Developer Intern" },
    period: { sr: "avgust 2025 – avgust 2026", en: "August 2025 – August 2026" },
    opis: {
      sr: "Godinu dana u Java timu od sedam programera, u Beogradu.",
      en: "One year in a Java team of seven developers in Belgrade.",
    },
    stavke: {
      sr: [
        "Napisao sam program u Javi 17 koji prati folder, nove XML fajlove upisuje u MySQL bazu i pravi CSV, PDF i ZIP izlaz.",
        "Automatizovao sam build dva povezana projekta kroz Ant, tako da jedna komanda radi sve, od prevođenja do pokretanja.",
        "Radio sam sa PostgreSQL bazama, Docker-om i alatima Maven i Gradle.",
        "Prošao sam obuku za Plexus, platformu firme za poslovne procese: model podataka, tokovi rada, pravila i rokovi.",
      ],
      en: [
        "I wrote a Java 17 program that watches a folder, loads new XML files into a MySQL database and produces CSV, PDF and ZIP output.",
        "I automated the build of two linked projects with Ant, so that one command does everything from compiling to running.",
        "I worked with PostgreSQL databases, Docker, Maven and Gradle.",
        "I completed training on Plexus, the company’s business process platform: data model, workflows, rules and deadlines.",
      ],
    },
  },
  {
    firma: "NovaDefense",
    uloga: { sr: "Junior SOC analitičar", en: "Junior SOC Analyst" },
    period: { sr: "oktobar 2024 – maj 2025", en: "October 2024 – May 2025" },
    opis: {
      sr: "Centar za bezbednosni nadzor (SOC), koji prati oko 1.000 uređaja velikih firmi.",
      en: "A security operations centre (SOC) that monitors about 1,000 devices of large companies.",
    },
    stavke: {
      sr: [
        "Radio sam na platformi Microsoft Azure, sa alatima Microsoft Sentinel, Microsoft Defender i Entra ID.",
        "Pregledao sam bezbednosne alarme u timu koji je obrađivao oko 30 alarma dnevno.",
        "Istraživao sam sumnjive adrese, fajlove i phishing mejlove i procenjivao koje slučajeve treba proslediti starijim kolegama.",
        "Nalaze sam dokumentovao tako da kolege mogu odmah da postupe.",
      ],
      en: [
        "I worked in Microsoft Azure with Microsoft Sentinel, Microsoft Defender and Entra ID.",
        "I reviewed security alerts in a team that handled about 30 alerts a day.",
        "I investigated suspicious addresses, files and phishing emails and judged which cases to pass on to senior colleagues.",
        "I documented findings so that colleagues could act on them straight away.",
      ],
    },
  },
];

export const obrazovanje = {
  skola: {
    sr: "Fakultet organizacionih nauka (FON), Univerzitet u Beogradu",
    en: "Faculty of Organisational Sciences (FON), University of Belgrade",
  },
  smer: {
    sr: "Osnovne akademske studije, Informacioni sistemi i tehnologije",
    en: "BSc, Information Systems and Technologies",
  },
  period: { sr: "2021 – 2026", en: "2021 – 2026" },
  detalj: {
    sr: "240 ESPB, diplomirao u septembru 2026.",
    en: "240 ECTS, graduated in September 2026",
  },
} satisfies Record<string, Tekst>;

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

/** `oblast` je strana na kojoj se vidi više o toj grupi veština. */
export const vestine: { naziv: Tekst; oblast?: OblastId; stavke: Spisak }[] = [
  {
    naziv: { sr: "Automatizacija i AI", en: "Automation and AI" },
    oblast: "automatizacija",
    stavke: {
      sr: ["Claude Code", "Claude API", "n8n", "Python"],
      en: ["Claude Code", "Claude API", "n8n", "Python"],
    },
  },
  {
    naziv: { sr: "Poslovni procesi", en: "Business processes" },
    oblast: "procesi",
    stavke: {
      sr: ["Razgovor sa korisnicima", "specifikacija", "poslovna pravila", "puštanje u rad", "obuka"],
      en: ["User interviews", "specification", "business rules", "go-live", "training"],
    },
  },
  {
    naziv: { sr: "Podaci", en: "Data" },
    oblast: "podaci",
    stavke: {
      sr: ["SQL", "PostgreSQL", "MySQL", "Supabase", "Excel", "XML, CSV i PDF", "izvozi iz ERP-a"],
      en: ["SQL", "PostgreSQL", "MySQL", "Supabase", "Excel", "XML, CSV and PDF", "ERP exports"],
    },
  },
  {
    naziv: { sr: "Programiranje", en: "Programming" },
    oblast: "razvoj",
    stavke: {
      sr: ["JavaScript", "TypeScript", "Python", "Java", "React", "Next.js", "Node.js", "HTML i CSS"],
      en: ["JavaScript", "TypeScript", "Python", "Java", "React", "Next.js", "Node.js", "HTML and CSS"],
    },
  },
  {
    naziv: { sr: "Bezbednost i cloud", en: "Security and cloud" },
    oblast: "bezbednost",
    stavke: {
      sr: ["Microsoft Azure", "Microsoft Sentinel", "Microsoft Defender", "Entra ID", "SIEM i XDR", "Cloudflare", "Vercel"],
      en: ["Microsoft Azure", "Microsoft Sentinel", "Microsoft Defender", "Entra ID", "SIEM and XDR", "Cloudflare", "Vercel"],
    },
  },
  {
    naziv: { sr: "Alati za razvoj", en: "Development tools" },
    stavke: {
      sr: ["Git", "GitHub Actions", "Docker", "Maven", "Gradle", "Ant"],
      en: ["Git", "GitHub Actions", "Docker", "Maven", "Gradle", "Ant"],
    },
  },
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
