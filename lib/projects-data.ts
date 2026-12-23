/**
 * Statička lista svih projekata studija ejajti (stranica /projekti, po
 * oblastima, i po jedan istaknut iz svake oblasti na početnoj).
 *
 * Nema dinamičkih [slug] stranica — projekat vodi na javni sajt ili javni kod,
 * a interni sistemi i projekti u izradi nemaju link i ne navode ime klijenta.
 */

export type Oblast = "aplikacije" | "automatizacija" | "sajtovi";

export interface Project {
  slug: string;
  naziv: string;
  oblast: Oblast;
  /** Prikazuje se na početnoj strani. */
  istaknut?: boolean;
  /** Za koga je rađeno, bez imena klijenta kad je sistem interni. */
  kontekst: string;
  status: string;
  /** Prva rečenica mora sama da objasni projekat — koristi je i /llms.txt. */
  opis: string;
  stack: string[];
  link: { href: string; tekst: string } | null;
}

export const oblasti: { id: Oblast; naslov: string }[] = [
  { id: "aplikacije", naslov: "Poslovne aplikacije" },
  { id: "automatizacija", naslov: "Automatizacija" },
  { id: "sajtovi", naslov: "Sajtovi" },
];

export const projects: Project[] = [
  {
    slug: "sistem-za-teretanu",
    naziv: "Sistem za upravljanje teretanom",
    oblast: "aplikacije",
    istaknut: true,
    kontekst: "Teretana, Crna Gora",
    status: "U upotrebi",
    opis:
      "Jedan sistem za članarine, dolaske, kasu, zalihe i finansije zamenio je papir i četiri Excel tabele. Članovi se prijavljuju QR karticom, a svaka od četiri uloge vidi samo ono što sme. Izrađen je po specifikaciji sa 104 poslovna pravila, a brojanje poseta za mesec dana ubrzano je sa 557 na 1,6 ms.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Playwright"],
    link: null,
  },
  {
    slug: "aplikacija-za-komercijaliste",
    naziv: "Aplikacija za komercijaliste",
    oblast: "aplikacije",
    kontekst: "Firma iz Srbije",
    status: "U upotrebi",
    opis:
      "Komercijalisti sa telefona planiraju posete i izdaju ponude pravo u poslovni program firme (ERP). Ranije su za svaku ponudu zvali kancelariju, gde se ručno kucala. Ista ponuda ne može da se izda dvaput ni kada je veza loša, a vlasnik vidi plan i ostvareno.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "SOAP", "PWA"],
    link: null,
  },
  {
    slug: "izvestaji-iz-erp-podataka",
    naziv: "Izveštaji za vlasnika iz ERP podataka",
    oblast: "aplikacije",
    kontekst: "Trgovinska firma, Crna Gora",
    status: "U izradi, delovi su u upotrebi",
    opis:
      "Aplikacija korak po korak zamenjuje oko 10 ručno pravljenih Excel izveštaja o prodaji, cenama, nabavci, novcu i rezultatu. Podaci se uvoze iz poslovnog programa firme (ERP), a uvoz se odbija ako se kontrolni zbirovi ne slažu sa izvorom. Klik na iznos u glavnim izveštajima otvara dokumente iz kojih je nastao.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Excel", "Docker"],
    link: null,
  },
  {
    slug: "knjiga-rezervacija",
    naziv: "Knjiga rezervacija za prevoznika",
    oblast: "aplikacije",
    kontekst: "Kombi prevoz putnika, Beograd",
    status: "U upotrebi",
    opis:
      "Zajednička knjiga rezervacija na telefonu zamenila je slanje svake rezervacije u Viber grupu. Vlasnici unose vožnje, svaki tim vozača vidi samo svoje, a spisak se čita i bez signala.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "PWA", "GitHub Actions"],
    link: null,
  },
  {
    slug: "automatizacija-evidencije-prisustva",
    naziv: "Automatizacija evidencije prisustva",
    oblast: "automatizacija",
    istaknut: true,
    kontekst: "Velika firma, Beograd",
    status: "U svakodnevnoj upotrebi",
    opis:
      "Alat čita PDF izveštaje o prisustvu i sam upisuje dolaske i odlaske u mesečnu Excel tabelu, bez diranja formula. Zaposlenog prepoznaje po imenu ili nadimku, a mesečni pregled izdvaja stavke koje treba proveriti. Dnevni unos za 100 zaposlenih skraćen je sa 45 na 3 minuta.",
    stack: ["Python", "Excel", "PySide6"],
    link: { href: "https://github.com/ejajti/Evidencija", tekst: "Pogledajte kod" },
  },
  {
    slug: "bankovni-izvodi-u-excel",
    naziv: "Bankovni izvodi u Excel",
    oblast: "automatizacija",
    kontekst: "Upravnik stambenih zgrada, Beograd",
    status: "U izradi, prva verzija",
    opis:
      "Alat čita PDF izvode iz banke i upisuje stavke u Excel tabelu zgrade. Već unete izvode preskače, a odbija one čiji se iznosi ne slažu.",
    stack: ["Python", "Excel"],
    link: null,
  },
  {
    slug: "maxval",
    naziv: "MaxVal",
    oblast: "sajtovi",
    istaknut: true,
    kontekst: "Naplata štete od osiguranja, Beograd",
    status: "Uživo",
    opis:
      "Sajt na kom vozač na 3D modelu automobila označi oštećene delove i dobije okvirnu cenu popravke. Štetu zatim prijavi online, u pet koraka, zajedno sa fotografijama. 3D prikaz je izdvojen od ostatka strane, da je ne bi usporavao na slabijim telefonima.",
    stack: ["Next.js", "TypeScript", "Three.js", "GSAP"],
    link: { href: "https://maxval.rs", tekst: "Pogledajte sajt" },
  },
  {
    slug: "euro-travel",
    naziv: "Euro Travel",
    oblast: "sajtovi",
    kontekst: "Kombi prevoz putnika, Beograd",
    status: "Uživo",
    opis:
      "Sajt za kombi prevoz putnika iz Srbije ka šest zemalja. Umesto kontakt forme predložili smo dugmad koja otvaraju WhatsApp ili Viber, jer se putnici tako i javljaju. Prema podacima klijenta, sajt donosi oko 15 rezervacija dnevno.",
    stack: ["React", "Vite", "Tailwind CSS"],
    link: { href: "https://eurotravel.rs", tekst: "Pogledajte sajt" },
  },
  {
    slug: "vip-bogic",
    naziv: "VIP Bogić apartmani",
    oblast: "sajtovi",
    kontekst: "Prodaja stanova, Zlatibor",
    status: "Uživo",
    opis:
      "Sajt na kom kupac na fotografiji zgrade izabere sprat i vidi koji su stanovi slobodni. Svaki stan ima svoju stranicu sa osnovom, fotografijama i 3D modelom, a prodat stan sam nestaje sa svih spiskova.",
    stack: ["Next.js", "TypeScript", "Three.js"],
    link: { href: "https://vipbogicapartmani.rs", tekst: "Pogledajte sajt" },
  },
  {
    slug: "herosa",
    naziv: "HEROSA",
    oblast: "sajtovi",
    kontekst: "Konsalting za bezbednost i AI, Paraćin",
    status: "Uživo",
    opis:
      "Sajt i blog na srpskom i engleskom koji jasno objašnjavaju informacionu bezbednost, propise i AI. Radi i bez JavaScript-a, a objava se zaustavlja ako članak nedostaje na jednom od jezika.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: { href: "https://herosa.consulting/sr", tekst: "Pogledajte sajt" },
  },
  {
    slug: "autoinspektor",
    naziv: "Autoinspektor",
    oblast: "sajtovi",
    kontekst: "Provera polovnih automobila, Beograd i Novi Sad",
    status: "Uživo",
    opis:
      "Sajt koji kupcu polovnog auta pokazuje šta oglas ne govori, od gita ispod laka do grešaka u elektronici. Sve je podređeno jednom koraku: pozivu sa telefona.",
    stack: ["Next.js", "TypeScript", "GSAP"],
    link: { href: "https://autoinspektor.rs", tekst: "Pogledajte sajt" },
  },
  {
    slug: "ejajti",
    naziv: "ejajti.com",
    oblast: "sajtovi",
    kontekst: "Sajt našeg studija",
    status: "Uživo",
    opis:
      "Sajt studija na srpskom i engleskom, sa javnim cenama i formom za ponudu u dva koraka. Početna strana ima 3D scenu, a zastoj pri učitavanju na telefonu spušten je sa više od 7 sekundi na manje od 0,1.",
    stack: ["Next.js", "Three.js", "Framer Motion", "GitHub Actions"],
    link: { href: "https://www.ejajti.com", tekst: "Pogledajte sajt" },
  },
  {
    slug: "sajt-za-ordinaciju",
    naziv: "Sajt za stomatološku ordinaciju",
    oblast: "sajtovi",
    kontekst: "Šablon, ordinacija je izmišljena",
    status: "Demo",
    opis:
      "Šablon sajta na kom 3D zub pokazuje šta se radi za svaku stavku cenovnika. Sajt za novu ordinaciju nastaje izmenom jednog fajla i zamenom fotografija.",
    stack: ["Next.js", "TypeScript", "Three.js"],
    link: { href: "https://zubar-bay.vercel.app", tekst: "Pogledajte demo" },
  },
  {
    slug: "sajt-upravnika-zgrada",
    naziv: "Sajt za upravnika zgrada",
    oblast: "sajtovi",
    kontekst: "Upravnik stambenih zgrada, Beograd",
    status: "U izradi",
    opis:
      "Sajt sa kalkulatorom okvirne cene i prijavom kvara za stanare, uz fotografije. Vodiči objašnjavaju Zakon o stanovanju i promenu upravnika, korak po korak.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: null,
  },
];
