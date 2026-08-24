import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "O meni",
  description:
    "Mihajlo Stamenković — junior full-stack developer iz Beograda. Iskustvo, obrazovanje i veštine.",
  alternates: {
    canonical: "/o-meni",
  },
};

const faq = [
  {
    pitanje: "Ko je Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković je junior full-stack developer iz Beograda. Samostalno vodi projekte od dogovora oko zahteva do puštanja aplikacije u rad i redovno komunicira direktno sa klijentima bez tehničkog predznanja.",
  },
  {
    pitanje: "Čime se bavi Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković se bavi izradom web sajtova i aplikacija u React-u i Next.js-u, kao i automatizacijom poslovnih procesa i održavanjem postojećih aplikacija. Trenutno kombinuje freelance angažmane sa traženjem junior pozicije u timu gde postoji code review.",
  },
  {
    pitanje: "Koje tehnologije koristi Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković koristi TypeScript, JavaScript, React 19 i Next.js (App Router) kao osnovu za frontend razvoj, uz Tailwind CSS i Framer Motion za dizajn i animacije. Takođe radi sa Java-om, Java EE, Python-om, Node.js-om, PostgreSQL bazom i REST API-jima.",
  },
  {
    pitanje: "Kakvo iskustvo ima Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković trenutno radi kao freelance developer u Beogradu, gde samostalno vodi razvoj web aplikacija za klijente. Ranije je radio kao softverski developer na praksi u XBP Global-u, na produkcionoj Java/Java EE aplikaciji u timu od sedam programera, a pre toga kao junior SOC analitičar u NovaDefense-u.",
  },
  {
    pitanje: "Da li je Mihajlo Stamenković dostupan za posao ili freelance?",
    odgovor:
      "Mihajlo Stamenković je dostupan i za posao i za freelance angažmane. Trenutno traži junior poziciju u timu gde postoji code review, uz freelance projekte koje već vodi.",
  },
  {
    pitanje: "Kako se stupa u kontakt sa Mihajlom Stamenkovićem?",
    odgovor:
      "Mihajlo Stamenković se najlakše kontaktira putem email adrese mihajlo@stamenkovicc.com ili kontakt forme na stranici Kontakt. Dostupan je i na GitHub-u i LinkedIn-u, a odgovara u roku od 1–2 radna dana.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((stavka) => ({
    "@type": "Question",
    name: stavka.pitanje,
    acceptedAnswer: {
      "@type": "Answer",
      text: stavka.odgovor,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Početna",
      item: "https://stamenkovicc.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "O meni",
      item: "https://stamenkovicc.com/o-meni",
    },
  ],
};

const iskustva = [
  {
    naziv: "Freelance developer",
    period: "2026 — danas",
    opis:
      "Samostalna delatnost u Beogradu. Razvoj web aplikacija za klijente, od dogovora oko zahteva do postavljanja aplikacije u produkciju.",
  },
  {
    naziv: "XBP Global — softverski developer (praksa)",
    period: "avgust 2025 — avgust 2026",
    opis:
      "Razvoj i održavanje produkcione Java/Java EE aplikacije u timu od sedam programera. Dijagnostika grešaka, učešće u code review-u, Maven/Gradle build i tehnička dokumentacija.",
  },
  {
    naziv: "NovaDefense — junior SOC analitičar",
    period: "oktobar 2024 — maj 2025",
    opis:
      "Trijaža bezbednosnih alarma na infrastrukturi od 1.000 uređaja, u proseku oko 30 alarma dnevno.",
  },
];

const vestine = [
  "TypeScript",
  "JavaScript (ES6+)",
  "Java",
  "Python",
  "SQL",
  "HTML5 / CSS3",
  "React 19 / Next.js (App Router)",
  "React Router",
  "Tailwind CSS",
  "Framer Motion",
  "PWA / Service Workers",
  "Java EE",
  "Node.js",
  "PostgreSQL",
  "IndexedDB (Dexie)",
  "REST API",
  "Git / GitHub Actions",
  "Vite",
  "Maven / Gradle",
  "ESLint",
  "Claude Code",
  "Vercel / Netlify",
];

export default function OMeniPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SectionHeading as="h1" title="O meni" />

      <section aria-labelledby="biografija-naslov" className="mt-8">
        <h2 id="biografija-naslov" className="text-xl font-semibold text-foreground">
          Biografija
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/70">
          Ja sam Mihajlo Stamenković, junior full-stack developer iz
          Beograda. Samostalno vodim projekte od dogovora oko zahteva do
          puštanja aplikacije u rad, i redovno komuniciram direktno sa
          klijentima koji nemaju tehničko predznanje — trudim se da im
          objasnim rešenje jasno, bez žargona. Trenutno tražim junior poziciju
          u timu gde postoji code review, uz freelance angažmane koje već
          vodim.
        </p>
      </section>

      <section aria-labelledby="iskustvo-naslov" className="mt-10">
        <h2 id="iskustvo-naslov" className="text-xl font-semibold text-foreground">
          Iskustvo
        </h2>
        <ul className="mt-4 flex flex-col gap-4">
          {iskustva.map((stavka) => (
            <li key={stavka.naziv}>
              <Card>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-semibold text-foreground">
                    {stavka.naziv}
                  </h3>
                  <p className="text-sm text-foreground/50">{stavka.period}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {stavka.opis}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="vestine-naslov" className="mt-10">
        <h2 id="vestine-naslov" className="text-xl font-semibold text-foreground">
          Veštine
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {vestine.map((vestina) => (
            <li
              key={vestina}
              className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80"
            >
              {vestina}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="obrazovanje-naslov" className="mt-10">
        <h2 id="obrazovanje-naslov" className="text-xl font-semibold text-foreground">
          Obrazovanje
        </h2>
        <Card className="mt-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base font-semibold text-foreground">
              Fakultet organizacionih nauka, Univerzitet u Beogradu
            </h3>
            <p className="text-sm text-foreground/50">diplomiram 2026.</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            Osnovne akademske studije, smer Informacioni sistemi i
            tehnologije.
          </p>
        </Card>
      </section>

      <section aria-labelledby="jezici-naslov" className="mt-10">
        <h2 id="jezici-naslov" className="text-xl font-semibold text-foreground">
          Jezici
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          <li className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80">
            Srpski (maternji)
          </li>
          <li className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80">
            Engleski (C1)
          </li>
        </ul>
      </section>

      <section aria-labelledby="faq-naslov" className="mt-10">
        <h2 id="faq-naslov" className="text-xl font-semibold text-foreground">
          Često postavljana pitanja
        </h2>
        <dl className="mt-4 flex flex-col gap-4">
          {faq.map((stavka) => (
            <Card key={stavka.pitanje}>
              <dt className="text-base font-semibold text-foreground">
                {stavka.pitanje}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-foreground/70">
                {stavka.odgovor}
              </dd>
            </Card>
          ))}
        </dl>
      </section>
    </div>
  );
}
