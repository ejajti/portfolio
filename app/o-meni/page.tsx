import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { EMAIL, STUDIO_URL, vestine } from "@/lib/profil";

export const metadata: Metadata = {
  title: "O meni",
  description:
    "Mihajlo Stamenković, full-stack software engineer iz Beograda i suosnivač studija ejajti. Iskustvo, znanja i alati, obrazovanje i sertifikati.",
  alternates: {
    canonical: "/o-meni",
  },
};

const faq = [
  {
    pitanje: "Ko je Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković je full-stack software engineer iz Beograda i suosnivač studija ejajti. Diplomirao je na Fakultetu organizacionih nauka (FON), na programu Informacioni sistemi i tehnologije.",
  },
  {
    pitanje: "Čime se bavi Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković izrađuje web aplikacije, izveštaje, automatizacije i sajtove za firme iz Srbije i Crne Gore. Sa kolegom vodi ceo posao: razgovor sa vlasnikom, specifikaciju, izradu, testiranje, puštanje u rad i održavanje.",
  },
  {
    pitanje: "Koje tehnologije koristi Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković najviše radi u TypeScript-u, React-u, Next.js-u i PostgreSQL-u, a u Javi i Python-u kada posao to traži. Razvija uz AI alate, pre svega Claude Code, po pisanim pravilima i uz automatske testove.",
  },
  {
    pitanje: "Kakvo iskustvo ima Mihajlo Stamenković?",
    odgovor:
      "Mihajlo Stamenković od 2026. vodi studio ejajti, sa devet klijentskih projekata u upotrebi. Godinu dana bio je na praksi kao softverski developer u XBP Global-u, u timu od sedam programera, a pre toga junior SOC analitičar u NovaDefense-u.",
  },
  {
    pitanje: "Da li je Mihajlo Stamenković dostupan za posao?",
    odgovor:
      "Da, Mihajlo Stamenković je otvoren za stalni posao. Izradu sajtova i aplikacija za klijente radi kroz studio ejajti (ejajti.com).",
  },
  {
    pitanje: "Kako se stupa u kontakt sa Mihajlom Stamenkovićem?",
    odgovor:
      `Mihajlo Stamenković se najlakše kontaktira putem email adrese ${EMAIL} ili kontakt forme na stranici Kontakt. Dostupan je i na LinkedIn-u, a odgovara u roku od 1–2 radna dana.`,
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
    naziv: "ejajti — suosnivač i full-stack developer",
    period: "2026 — danas",
    stavke: [
      "Posao sam počeo kao freelancer, a prerastao je u dvočlani studio. Vodim ceo posao: razgovor sa vlasnikom, pisanu specifikaciju, izradu, puštanje u rad, uputstva i održavanje.",
      "Devet klijentskih projekata je u upotrebi, a tri su u izradi. Na svakom radimo zajedno kolega i ja.",
    ],
  },
  {
    naziv: "XBP Global — softverski developer (praksa)",
    period: "avgust 2025 — avgust 2026",
    stavke: [
      "Izradio sam program u Javi 17 koji prati folder, čita nove XML fajlove, upisuje podatke u MySQL bazu i od njih pravi CSV i PDF.",
      "Automatizovao sam build dva povezana projekta i radio sa alatima Ant, Maven i Gradle. Tim je imao sedam programera i radio po Scrum-u, uz code review.",
      "Prošao sam obuku za Plexus, platformu firme za poslovne procese: model podataka, tokovi rada, pravila i rokovi.",
    ],
  },
  {
    naziv: "NovaDefense — junior SOC analitičar",
    period: "oktobar 2024 — maj 2025",
    stavke: [
      "U timu koji je obrađivao oko 30 bezbednosnih alarma dnevno, na oko 1.000 uređaja, pregledao sam logove kroz SIEM i XDR platforme i procenjivao šta treba proslediti dalje.",
      "Istraživao sam sumnjive adrese, fajlove i mejlove i dokumentovao nalaze za starije kolege.",
    ],
  },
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
        <div className="mt-3 flex flex-col gap-4 text-base leading-relaxed text-foreground/70">
          <p>
            Ja sam Mihajlo Stamenković, full-stack software engineer iz
            Beograda. Izrađujem web aplikacije od početka do kraja: od prvog
            razgovora sa vlasnikom firme, preko specifikacije, baze i
            interfejsa, do testiranja, puštanja u rad i održavanja.
          </p>
          <p>
            Sa kolegom vodim studio{" "}
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ejajti
              <span className="sr-only"> (otvara se u novoj kartici)</span>
            </a>
            , u kom pravimo poslovne aplikacije, automatizacije i sajtove za
            firme iz Srbije i Crne Gore. Razvijam uz AI alate, po pisanim
            pravilima projekta i uz automatske testove pre svake isporuke.
          </p>
          <p>
            Iza mene je i godina rada u Javi, na praksi u XBP Global-u, a pre
            toga rad na poziciji junior SOC analitičara, pa mi je bezbednost deo
            posla od početka projekta. Otvoren sam za stalni posao.
          </p>
        </div>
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
                <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-foreground/70">
                  {stavka.stavke.map((tekst) => (
                    <li key={tekst}>{tekst}</li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="vestine-naslov" className="mt-10">
        <h2 id="vestine-naslov" className="text-xl font-semibold text-foreground">
          Znanja i alati
        </h2>
        <dl className="mt-4 flex flex-col gap-4">
          {vestine.map((grupa) => (
            <div
              key={grupa.naziv}
              className="flex flex-col gap-2 sm:grid sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-4"
            >
              <dt className="text-sm font-semibold text-foreground">
                {grupa.naziv}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {grupa.stavke.map((vestina) => (
                    <li
                      key={vestina}
                      className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80"
                    >
                      {vestina}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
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
            <p className="text-sm text-foreground/50">2021 — 2026</p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            Osnovne akademske studije, Informacioni sistemi i tehnologije, 240
            ESPB. Diplomirao sam u septembru 2026.
          </p>
        </Card>
      </section>

      <section aria-labelledby="jezici-naslov" className="mt-10">
        <h2 id="jezici-naslov" className="text-xl font-semibold text-foreground">
          Jezici i sertifikati
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          <li className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80">
            Srpski (maternji)
          </li>
          <li className="rounded-full bg-surface border border-border px-3 py-1.5 text-sm font-medium text-foreground/80">
            Engleski (C1)
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-foreground/70">
          Trend Vision One: Platform Advanced i XDR Advanced (Trend Micro,
          decembar 2024).
        </p>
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
