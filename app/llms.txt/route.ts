import { projects } from "@/lib/projects-data";
import {
  BASE_URL,
  EMAIL,
  GITHUB_URL,
  KRATAK_OPIS,
  LINKEDIN_URL,
  STUDIO_URL,
  vestine,
} from "@/lib/profil";

/**
 * Dinamička /llms.txt ruta — mašinski čitljiv sažetak sajta za AI asistente
 * i agente koji podržavaju llms.txt konvenciju. Sadržaj se generiše iz istih
 * podataka koji se prikazuju na sajtu (lib/projects-data.ts i lib/profil.ts),
 * bez dodatnih ili izmišljenih činjenica.
 */
export async function GET() {
  const projekatLinije = projects
    .map((p) => `- ${p.naziv} (${p.kontekst}; ${p.status.toLowerCase()}): ${p.opis.split(". ")[0]}.`)
    .join("\n");

  const body = `# Mihajlo Stamenković

> ${KRATAK_OPIS} Suosnivač studija ejajti. Otvoren za stalni posao.

## Kontakt
- Email: ${EMAIL}
- GitHub (studio ejajti): ${GITHUB_URL}
- LinkedIn: ${LINKEDIN_URL}
- Izrada sajtova i aplikacija: ${STUDIO_URL}
- Lokacija: Beograd, Srbija (rad na daljinu i lokalno)

## Stranice

- [Početna](${BASE_URL}/): Uvod, čime se bavim i istaknuti projekti.
- [O meni](${BASE_URL}/o-meni): Biografija, iskustvo, veštine, obrazovanje, jezici i FAQ.
- [Projekti](${BASE_URL}/projekti): Pregled svih projekata sa opisima i korišćenim tehnologijama.
- [Kontakt](${BASE_URL}/kontakt): Kontakt forma i kontakt podaci (email, GitHub, LinkedIn).

## Znanja i alati

${vestine.map((g) => `- ${g.naziv}: ${g.stavke.join(", ")}`).join("\n")}

## Projekti

Detaljan opis svakog projekta (tehnologije, status i link, gde postoji): ${BASE_URL}/projekti

${projekatLinije}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
