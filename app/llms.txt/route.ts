import { projects } from "@/lib/projects-data";

const BASE_URL = "https://stamenkovicc.com";

const TEHNOLOGIJE = [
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

/**
 * Dinamička /llms.txt ruta — mašinski čitljiv sažetak sajta za AI asistente
 * i agente koji podržavaju llms.txt konvenciju. Sadržaj se generiše iz istih
 * podataka koji se prikazuju na sajtu (lib/projects-data.ts i statični
 * sadržaj stranica), bez dodatnih ili izmišljenih činjenica.
 */
export async function GET() {
  const projekatLinije = projects
    .map((p) => `- ${p.naziv}: ${p.opis.split(". ")[0]}.`)
    .join("\n");

  const body = `# Mihajlo Stamenković

> Junior full-stack developer iz Beograda, Srbija. Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija. Otvoren za posao i freelance angažmane.

## Kontakt
- Email: mihajlo@stamenkovicc.com
- GitHub: https://github.com/mihajloStamenkovic
- LinkedIn: https://linkedin.com/in/mihajlo-stamenkovic
- Lokacija: Beograd, Srbija (rad na daljinu i lokalno)

## Stranice

- [Početna](${BASE_URL}/): Uvod, pregled usluga i istaknuti projekti.
- [O meni](${BASE_URL}/o-meni): Biografija, iskustvo, veštine, obrazovanje, jezici i FAQ.
- [Projekti](${BASE_URL}/projekti): Pregled svih projekata sa opisima i korišćenim tehnologijama.
- [Kontakt](${BASE_URL}/kontakt): Kontakt forma i kontakt podaci (email, GitHub, LinkedIn).

## Tehnologije

${TEHNOLOGIJE.map((t) => `- ${t}`).join("\n")}

## Projekti

Detaljan opis svakog projekta (uključujući stack i link ka projektu, gde postoji): ${BASE_URL}/projekti

${projekatLinije}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
}
