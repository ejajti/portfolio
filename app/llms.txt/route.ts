import { putanjaOblasti, putanjaProjekta, rute } from "@/lib/i18n";
import { oblasti } from "@/lib/oblasti";
import {
  BASE_URL,
  CV,
  EMAIL,
  GITHUB_URL,
  GRAD,
  IME,
  LINKEDIN_URL,
  OPIS,
  TELEFON,
  iskustvo,
  obrazovanje,
  vestine,
} from "@/lib/profil";
import { projects } from "@/lib/projects-data";

export const dynamic = "force-static";

/**
 * Mašinski čitljiv sažetak sajta (llms.txt konvencija), iz istih podataka koje
 * prikazuju strane.
 */
export function GET() {
  const body = `# ${IME}

> ${OPIS.sr} Otvoren za stalni posao.

## Kontakt

- Email: ${EMAIL}
- Telefon: ${TELEFON}
- LinkedIn: ${LINKEDIN_URL}
- GitHub (studio ejajti): ${GITHUB_URL}
- Lokacija: ${GRAD.sr}

## Stranice

- [Početna](${BASE_URL}${rute.pocetna.sr}): Ko sam, šta znam i šta sam radio.
- [Projekti](${BASE_URL}${rute.projekti.sr}): Svi projekti, sa linkom na detalje svakog.
- [O meni](${BASE_URL}${rute.oMeni.sr}): Iskustvo, obrazovanje, sertifikati, veštine i jezici.
- [Kontakt](${BASE_URL}${rute.kontakt.sr}): Forma i kontakt podaci.
- [CV na srpskom](${BASE_URL}${CV.sr})
- [English version](${BASE_URL}${rute.pocetna.en}): The same site in English.
- [CV in English](${BASE_URL}${CV.en})

## Oblasti

${oblasti.map((o) => `- [${o.naziv.sr}](${BASE_URL}${putanjaOblasti(o.slug).sr}): ${o.kratko.sr}`).join("\n")}

## Iskustvo

${iskustvo.map((p) => `- ${p.firma}, ${p.uloga.sr} (${p.period.sr}): ${p.opis.sr}`).join("\n")}

## Obrazovanje

- ${obrazovanje.skola.sr}: ${obrazovanje.smer.sr}, ${obrazovanje.period.sr}, ${obrazovanje.detalj.sr}

## Znanja i alati

${vestine.map((g) => `- ${g.naziv.sr}: ${g.stavke.sr.join(", ")}`).join("\n")}

## Projekti

${projects.map((p) => `- [${p.naziv.sr}](${BASE_URL}${putanjaProjekta(p.slug).sr}) (${p.kontekst.sr}; ${p.status.sr.toLowerCase()}): ${p.kratko.sr}`).join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
