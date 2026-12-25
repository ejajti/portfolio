import type { Spisak, Tekst } from "./i18n";

/**
 * Oblasti znanja. Svaka ima svoju stranu (/oblasti/[slug], /en/areas/[slug]),
 * pa CV za određenu poziciju može da vodi pravo na onu koja je za nju važna.
 */
export type OblastId = "automatizacija" | "procesi" | "podaci" | "razvoj" | "bezbednost";

export interface Oblast {
  id: OblastId;
  slug: Tekst;
  naziv: Tekst;
  /** Jedna rečenica za karticu na početnoj strani. */
  radim: Tekst;
  kratko: Tekst;
  /** Šta konkretno umem u ovoj oblasti. */
  umem: Spisak;
  /** Veštine i alati. Jedini spisak veština na sajtu. */
  vestine: Spisak;
  /** Firme iz lib/profil.ts u kojima sam to radio. */
  poslovi: string[];
  /** Redni izbor projekata za početnu stranu (srpski slug). */
  izdvojeno: string[];
}

export const oblasti: Oblast[] = [
  {
    id: "automatizacija",
    slug: { sr: "automatizacija-i-ai", en: "automation-and-ai" },
    naziv: { sr: "Automatizacija i AI", en: "Automation and AI" },
    radim: {
      sr: "Nađem korak koji ljudi ponavljaju ručno i prebacim ga u program.",
      en: "I find the step people repeat by hand and move it into software.",
    },
    kratko: {
      sr: "Ovo me najviše zanima: da posao koji ljudi ponavljaju ručno radi program.",
      en: "This is what interests me most: letting software do the work people repeat by hand.",
    },
    umem: {
      sr: [
        "Da nađem gde u procesu odlazi vreme i šta od toga može da radi program.",
        "Da povežem PDF, Excel, XML i poslovni program tako da niko ne prepisuje podatke.",
        "Da vodim AI agenta kroz veći projekat: pravila, faze, provere i dnevnik odluka.",
        "Da složim tok u n8n-u koji sam prikuplja, proverava i upisuje podatke.",
      ],
      en: [
        "Finding where time goes in a process and which part of it software can do.",
        "Connecting PDF, Excel, XML and business software so that nobody retypes data.",
        "Leading an AI agent through a larger project: rules, phases, checks and a decision log.",
        "Putting together an n8n workflow that collects, checks and records data on its own.",
      ],
    },
    vestine: {
      sr: ["Claude Code", "Claude API", "n8n", "Python"],
      en: ["Claude Code", "Claude API", "n8n", "Python"],
    },
    poslovi: ["ejajti", "XBP Global"],
    izdvojeno: ["automatizacija-evidencije-prisustva", "aplikacija-za-komercijaliste", "n8n-prikupljanje-podataka", "uvoz-xml-podataka-u-javi"],
  },
  {
    id: "procesi",
    slug: { sr: "poslovni-procesi", en: "business-processes" },
    naziv: { sr: "Poslovni procesi", en: "Business processes" },
    radim: {
      sr: "Razgovaram sa ljudima koji posao rade, zapišem dogovor i obučim korisnike.",
      en: "I talk to the people who do the work, write down what was agreed and train the users.",
    },
    kratko: {
      sr: "Prvo razgovaram sa ljudima koji posao rade. Rešenje dolazi tek posle toga.",
      en: "I start by talking to the people who do the work. The solution comes only after that.",
    },
    umem: {
      sr: [
        "Da razgovaram sa vlasnicima i zaposlenima jednostavnim jezikom.",
        "Da dogovoreno zapišem kao poslovna pravila, prava pristupa i merila uspeha.",
        "Da rešenje pustim u rad i obučim ljude koji će ga koristiti.",
        "Da vodim dnevnik odluka, pa se i kasnije zna šta je dogovoreno i zašto.",
      ],
      en: [
        "Talking to owners and employees in plain language.",
        "Writing down what was agreed as business rules, access rights and measures of success.",
        "Putting a solution into use and training the people who will work with it.",
        "Keeping a decision log, so it stays clear what was agreed and why.",
      ],
    },
    vestine: {
      sr: ["Specifikacija", "Poslovna pravila", "Obuka korisnika", "ERP", "Plexus"],
      en: ["Specification", "Business rules", "User training", "ERP", "Plexus"],
    },
    poslovi: ["ejajti", "XBP Global"],
    izdvojeno: ["sistem-za-teretanu", "aplikacija-za-komercijaliste", "izvestaji-iz-erp-podataka", "knjiga-rezervacija"],
  },
  {
    id: "podaci",
    slug: { sr: "podaci-i-sql", en: "data-and-sql" },
    naziv: { sr: "Podaci i SQL", en: "Data and SQL" },
    radim: {
      sr: "Proveravam da li se broj u izveštaju slaže sa izvorom.",
      en: "I check that the number in a report matches its source.",
    },
    kratko: {
      sr: "Broj u izveštaju vredi samo ako se slaže sa izvorom.",
      en: "A number in a report is worth something only if it matches its source.",
    },
    umem: {
      sr: [
        "Da pregledam izvoz iz ERP-a i utvrdim šta koja kolona zaista znači.",
        "Da uporedim izveštaj sa izvorom i nađem gde se brojevi razilaze.",
        "Da čitam i pišem SQL i radim sa PostgreSQL i MySQL bazama.",
        "Da podatke iz PDF, XML, CSV i Excel fajlova dovedem u jednu tabelu.",
      ],
      en: [
        "Reviewing an ERP export and working out what each column really means.",
        "Comparing a report with its source and finding where the numbers part ways.",
        "Reading and writing SQL and working with PostgreSQL and MySQL databases.",
        "Bringing data from PDF, XML, CSV and Excel files into one table.",
      ],
    },
    vestine: {
      sr: ["SQL", "PostgreSQL", "MySQL", "Supabase", "Excel", "XML i CSV"],
      en: ["SQL", "PostgreSQL", "MySQL", "Supabase", "Excel", "XML and CSV"],
    },
    poslovi: ["ejajti", "XBP Global"],
    izdvojeno: ["izvestaji-iz-erp-podataka", "automatizacija-evidencije-prisustva", "uvoz-xml-podataka-u-javi", "bankovni-izvodi-u-excel"],
  },
  {
    id: "razvoj",
    slug: { sr: "razvoj-softvera", en: "software-development" },
    naziv: { sr: "Razvoj softvera", en: "Software development" },
    radim: {
      sr: "Vodim aplikaciju ili sajt od ideje do puštanja u rad.",
      en: "I take an application or a website from idea to go-live.",
    },
    kratko: {
      sr: "Kod sam učio ručno i godinu dana radio u Java timu. Danas aplikacije pravim uz AI agenta, pa kod čitam, usmeravam i proveravam.",
      en: "I learned to code by hand and spent a year in a Java team. Today I build applications with an AI agent, so I read, direct and check the code.",
    },
    umem: {
      sr: [
        "Da pravim aplikacije i sajtove: JavaScript, TypeScript, React, Next.js i Node.js.",
        "Da u Python-u obrađujem fajlove i automatizujem ponavljanje.",
        "Da radim u Javi 17, sa JDBC-om i alatima Ant, Maven i Gradle, kao na praksi u XBP Global-u.",
        "Da projekat vodim kroz Git i Docker, objavim ga i održavam.",
      ],
      en: [
        "Building applications and websites with JavaScript, TypeScript, React, Next.js and Node.js.",
        "Processing files and automating repetition in Python.",
        "Working in Java 17 with JDBC, Ant, Maven and Gradle, as during my internship at XBP Global.",
        "Running a project through Git and Docker, releasing it and maintaining it.",
      ],
    },
    vestine: {
      sr: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Java", "Python", "Git", "Docker"],
      en: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Java", "Python", "Git", "Docker"],
    },
    poslovi: ["ejajti", "XBP Global"],
    izdvojeno: ["maxval", "sistem-za-teretanu", "vip-bogic", "uvoz-xml-podataka-u-javi"],
  },
  {
    id: "bezbednost",
    slug: { sr: "bezbednost-i-cloud", en: "security-and-cloud" },
    naziv: { sr: "Bezbednost i cloud", en: "Security and cloud" },
    radim: {
      sr: "Pregledam bezbednosne alarme i uređujem ko šta sme da vidi.",
      en: "I review security alerts and set who may see what.",
    },
    kratko: {
      sr: "Iskustvo iz NovaDefense-a prenosim u aplikacije: svako vidi samo ono što sme.",
      en: "I carry my NovaDefense experience into applications: everyone sees only what they may.",
    },
    umem: {
      sr: [
        "Da radim u alatima Microsoft Sentinel, Microsoft Defender i Entra ID.",
        "Da pregledam alarm, procenim koliko je ozbiljan i istražim phishing mejl.",
        "Da dogovorim prava pristupa po ulogama pre nego što se aplikacija napravi.",
        "Da objavim i zaštitim aplikaciju na platformama Vercel i Cloudflare.",
      ],
      en: [
        "Working in Microsoft Sentinel, Microsoft Defender and Entra ID.",
        "Reviewing alerts, judging severity and investigating phishing emails.",
        "Agreeing access rights by role before an application is built.",
        "Releasing and protecting applications on Vercel and Cloudflare.",
      ],
    },
    vestine: {
      sr: ["Microsoft Azure", "Sentinel", "Defender", "Entra ID", "SIEM i XDR", "Cloudflare", "Vercel"],
      en: ["Microsoft Azure", "Sentinel", "Defender", "Entra ID", "SIEM and XDR", "Cloudflare", "Vercel"],
    },
    poslovi: ["NovaDefense", "ejajti"],
    izdvojeno: ["sistem-za-teretanu", "aplikacija-za-komercijaliste", "herosa"],
  },
];

export function oblastPoSlugu(jezik: keyof Tekst, slug: string): Oblast | undefined {
  return oblasti.find((o) => o.slug[jezik] === slug);
}

export function oblastPoId(id: OblastId): Oblast {
  const oblast = oblasti.find((o) => o.id === id);
  if (!oblast) throw new Error(`Nepoznata oblast: ${id}`);
  return oblast;
}
