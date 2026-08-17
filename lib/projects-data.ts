/**
 * Statička lista projekata prikazanih na sajtu (Početna — istaknuti projekti,
 * i stranica /projekti — svi projekti).
 *
 * Nema dinamičkih [slug] stranica — svaki projekat vodi na spoljašnji
 * link (live sajt ili GitHub repo) ili je bez linka dok se ne doda.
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
    slug: "euro-travel",
    naziv: "Euro Travel",
    opis:
      "Produkcioni sajt za prevoz putnika kombi vozilima, sa linijama između Srbije i pet susednih zemalja. Umesto klasične kontakt forme predložio sam i implementirao WhatsApp i Viber linkove sa unapred popunjenom porukom — brže i jednostavnije rešenje za korisnike koji rezervišu prevoz. Sadržaj ponude (linije, cene) izdvojen je u jedan izvorni fajl kako bi klijent bez tehničkog predznanja sam mogao da ga ažurira. Sajt danas donosi oko 15 rezervacija dnevno.",
    stack: ["React 19", "Vite", "React Router", "Tailwind CSS", "Framer Motion", "Vercel"],
    link: "https://eurotravel.rs",
    vizualOpis: "Ilustracija kombi vozila na putu između gradova",
  },
  {
    slug: "automatizacija-evidencije-radnog-vremena",
    naziv: "Automatizacija evidencije radnog vremena",
    opis:
      "Desktop alat koji iz višestraničnih PDF izveštaja automatski upisuje dolaske i odlaske zaposlenih u Excel radnu svesku preko nativnog COM interfejsa, uz očuvanje postojećeg formatiranja i formula. Koristi se svakodnevno u produkciji i skratio je dnevni posao evidencije za 100 zaposlenih sa 45 na 3 minuta.",
    stack: ["Python", "PySide6", "pywin32"],
    link: null,
    vizualOpis: "Ilustracija PDF izveštaja koji se automatski prepisuje u Excel tabelu",
  },
  {
    slug: "training-pal",
    naziv: "Training Pal",
    opis:
      "Offline-first PWA aplikacija za praćenje treninga u teretani. Tipizirani model podataka osmišljen je tako da izmena šablona treninga ne utiče na već zabeleženu istoriju. Aplikacija ima režim treninga uživo sa tajmerom, praćenje RIR vrednosti (mera intenziteta seta) i predloge za progresivno opterećenje.",
    stack: ["React 19", "TypeScript", "Vite", "Dexie (IndexedDB)", "Workbox"],
    link: "https://github.com/mihajloStamenkovic/Training-pal",
    vizualOpis: "Ilustracija mobilnog telefona sa tajmerom treninga i listom setova",
  },
];
