/**
 * PLACEHOLDER PODACI — statička lista primera projekata.
 *
 * Ovo su izmišljeni, ilustrativni projekti napravljeni da pokažu kako
 * izgleda grid/kartice na sajtu. Zameniti sa stvarnim projektima
 * (naziv, opis, stack, link) pre lansiranja sajta.
 *
 * Nema dinamičkih [slug] stranica — svaki projekat vodi na spoljašnji
 * link (npr. live sajt ili GitHub repo) ili je bez linka dok se ne doda.
 */

export interface Project {
  slug: string;
  naziv: string;
  opis: string;
  stack: string[];
  link: string | null;
  /** Tekstualni opis za placeholder vizual kartice (koristi se kao aria-label). */
  vizualOpis: string;
}

export const projects: Project[] = [
  {
    slug: "sistem-za-rezervacije",
    naziv: "Sistem za rezervacije termina",
    opis:
      "Web aplikacija koja malim uslužnim biznisima (frizerski saloni, ordinacije) omogućava da klijenti sami zakazuju termine online, uz automatske email podsetnike.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    link: null,
    vizualOpis: "Ilustracija kalendara sa terminima za zakazivanje",
  },
  {
    slug: "interni-alat-za-zalihe",
    naziv: "Interni alat za praćenje zaliha",
    opis:
      "Interna aplikacija za manje magacine koja prati stanje zaliha u realnom vremenu, šalje upozorenja kada zalihe padnu ispod praga i generiše mesečne izveštaje.",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    link: null,
    vizualOpis: "Ilustracija tabele sa stanjem zaliha na magacinu",
  },
  {
    slug: "landing-stranica-lokalni-biznis",
    naziv: "Landing stranica za lokalni biznis",
    opis:
      "Brza, optimizovana landing stranica za lokalni restoran sa fokusom na performanse, SEO i konverziju posetilaca u rezervacije stola.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    link: null,
    vizualOpis: "Ilustracija landing stranice restorana na mobilnom telefonu",
  },
  {
    slug: "kontakt-i-crm-integracija",
    naziv: "Kontakt forma sa CRM integracijom",
    opis:
      "Kontakt forma povezana sa bazom podataka i email notifikacijama, napravljena tako da tim za prodaju odmah dobije strukturisane upite sa sajta.",
    stack: ["Next.js", "Supabase", "Resend"],
    link: null,
    vizualOpis: "Ilustracija forme za kontakt koja šalje poruku u bazu podataka",
  },
];
