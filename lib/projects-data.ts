import type { Spisak, Tekst } from "./i18n";
import type { OblastId } from "./oblasti";

/**
 * Svi projekti, sa sadržajem na oba jezika. Svaki ima svoju stranu
 * (/projekti/[slug] i /en/projects/[slug]).
 *
 * Pravila: interni sistemi i projekti u izradi ne navode ime firme; brojevi su
 * iz glavnog CV-ja; AI agent je pisao kod na projektima studija i to se ne krije.
 */

export type Vrsta = "automatizacija" | "aplikacija" | "sajt";

export interface Tok {
  /** Koraci starog, ručnog načina rada. Nema ga kad proces nije postojao. */
  ranije?: Spisak;
  sada: Spisak;
}

export interface Project {
  slug: Tekst;
  naziv: Tekst;
  vrsta: Vrsta;
  oblasti: OblastId[];
  kontekst: Tekst;
  period: Tekst;
  status: Tekst;
  /** Jedna rečenica koja sama objašnjava projekat (liste, metapodaci, llms.txt). */
  kratko: Tekst;
  problem: Tekst;
  resenje: Spisak;
  mojDeo: Tekst;
  rezultat: Tekst;
  stack: string[];
  link?: string;
  /** Snimak početne strane, samo za javne sajtove. */
  slika?: string;
  tok?: Tok;
  /** Šta piše na pločici projekta koji nema javni snimak ekrana. */
  plocica?: { od?: Tekst; do: Tekst };
  uIzradi?: true;
}

const STATUS = {
  uUpotrebi: { sr: "U upotrebi", en: "In use" },
  uzivo: { sr: "Uživo", en: "Live" },
  uIzradi: { sr: "U izradi", en: "In progress" },
} satisfies Record<string, Tekst>;

const DEO_APLIKACIJA: Tekst = {
  sr: "Razgovori sa vlasnikom, specifikacija, vođenje AI agenta koji piše kod, provera, puštanje u rad i obuka. Radili smo kolega i ja, zajedno.",
  en: "Talks with the owner, the specification, leading the AI agent that writes the code, checking, go-live and training. My colleague and I worked on it together.",
};

const DEO_SAJT: Tekst = {
  sr: "Dogovor sa klijentom, vođenje AI agenta koji piše kod, provera i puštanje u rad. Radili smo kolega i ja, zajedno.",
  en: "Agreement with the client, leading the AI agent that writes the code, checking and go-live. My colleague and I worked on it together.",
};

export const projects: Project[] = [
  {
    slug: { sr: "automatizacija-evidencije-prisustva", en: "attendance-automation" },
    naziv: { sr: "Automatizacija evidencije prisustva", en: "Attendance automation" },
    vrsta: "automatizacija",
    oblasti: ["automatizacija", "procesi", "podaci"],
    kontekst: { sr: "Velika firma, Beograd", en: "Large company, Belgrade" },
    period: { sr: "2026.", en: "2026" },
    status: { sr: "U svakodnevnoj upotrebi", en: "In daily use" },
    plocica: { od: { sr: "45 minuta dnevno", en: "45 minutes a day" }, do: { sr: "3 minuta", en: "3 minutes" } },
    kratko: {
      sr: "Alat čita PDF izveštaje o prisustvu i sam upisuje dolaske i odlaske u mesečnu Excel tabelu.",
      en: "A tool that reads PDF attendance reports and fills in arrivals and departures in the monthly Excel sheet.",
    },
    problem: {
      sr: "Neko je svakog dana otvarao PDF izveštaj sa jednom stranom po zaposlenom i prepisivao vremena u mesečnu Excel tabelu. Za 100 zaposlenih to je trajalo 45 minuta dnevno.",
      en: "Every day someone opened a PDF report with one page per employee and retyped the times into a monthly Excel sheet. For 100 employees that took 45 minutes a day.",
    },
    resenje: {
      sr: [
        "Alat čita PDF izveštaj, prepoznaje zaposlenog po imenu ili nadimku i upisuje dolazak i odlazak na pravo mesto.",
        "Formule, komentari i izgled postojeće Excel tabele ostaju netaknuti.",
        "Mesečni PDF pregled sabira radne dane, odmore, bolovanja i praznike i izdvaja stavke koje treba proveriti.",
        "Isporučen je kao jedan program sa uputstvom i probnim podacima, pa su ga ljudi bez tehničkog znanja sami instalirali.",
      ],
      en: [
        "The tool reads the PDF report, recognises the employee by name or nickname and enters arrival and departure in the right place.",
        "Formulas, comments and formatting in the existing Excel sheet stay untouched.",
        "A monthly PDF overview adds up working days, holidays and sick leave and lists the items that need checking.",
        "It was delivered as a single program with a guide and sample data, so people without technical knowledge installed it themselves.",
      ],
    },
    mojDeo: {
      sr: "Upoznavanje ručnog procesa i dogovor šta alat sme da menja u tabeli, vođenje AI agenta koji piše kod, provera upisanih podataka i puštanje u rad. Radili smo kolega i ja, zajedno.",
      en: "Learning the manual process and agreeing what the tool may change in the sheet, leading the AI agent that writes the code, checking the entered data and go-live. My colleague and I worked on it together.",
    },
    rezultat: {
      sr: "Dnevni unos za 100 zaposlenih skraćen je sa 45 na 3 minuta. Timu se vratilo oko 3,5 sata nedeljno.",
      en: "Daily entry for 100 employees went from 45 to 3 minutes. The team got back about 3.5 hours a week.",
    },
    stack: ["Python", "Excel", "PDF"],
    tok: {
      ranije: {
        sr: ["Otvori PDF izveštaj", "Nađi zaposlenog u tabeli", "Prepiši dolazak i odlazak", "Ponovi 100 puta"],
        en: ["Open the PDF report", "Find the employee in the sheet", "Retype arrival and departure", "Repeat 100 times"],
      },
      sada: {
        sr: ["Izaberi PDF", "Alat prepoznaje zaposlene", "Alat upisuje vremena", "Čovek gleda samo sporne stavke"],
        en: ["Pick the PDF", "The tool recognises employees", "The tool enters the times", "A person checks only the exceptions"],
      },
    },
  },
  {
    slug: { sr: "n8n-prikupljanje-podataka", en: "n8n-data-collection" },
    naziv: { sr: "n8n tok za prikupljanje podataka", en: "n8n data collection workflow" },
    vrsta: "automatizacija",
    oblasti: ["automatizacija", "podaci"],
    kontekst: { sr: "Interni alat studija", en: "Internal studio tool" },
    period: { sr: "novembar 2026.", en: "November 2026" },
    status: { sr: "Interni alat", en: "Internal tool" },
    plocica: { od: { sr: "Grad i delatnost", en: "City and trade" }, do: { sr: "Popunjena tabela", en: "A filled sheet" } },
    kratko: {
      sr: "Za izabrani grad i delatnost tok sam prikuplja javne podatke o firmama i upisuje ih u Google tabelu.",
      en: "For a chosen city and trade, the workflow collects public data on companies and writes it to a Google Sheet.",
    },
    problem: {
      sr: "Spisak firmi iz jedne delatnosti u nekom gradu ručno se pravi tako što se svaka firma traži na mapi, otvara joj se sajt i prepisuju se kontakt podaci. Lako se propusti neka firma ili upiše dvaput.",
      en: "Listing companies of one trade in a city by hand means finding each one on the map, opening its website and copying the contact details. It is easy to miss a company or enter it twice.",
    },
    resenje: {
      sr: [
        "Grad, delatnost i fraze za pretragu upisuju se na jednom mestu, a ostalo radi tok.",
        "Firme koje su već u tabeli preskače, pa se nijedna ne upisuje dvaput.",
        "Za svaku novu firmu otvara sajt i beleži javno objavljen email, društvene mreže i da li sajt uopšte radi.",
        "Vodi dnevnik svakog pokretanja, nastavlja gde je stao i staje kad dostigne zadatu granicu troška.",
      ],
      en: [
        "City, trade and search phrases are entered in one place and the workflow does the rest.",
        "Companies already in the sheet are skipped, so none is entered twice.",
        "For every new company it opens the website and records the published email, social profiles and whether the site works at all.",
        "It logs every run, continues where it stopped and halts when it reaches the set spending limit.",
      ],
    },
    mojDeo: {
      sr: "Interni alat, napravljen za potrebe studija, uz pomoć AI agenta. Radili smo kolega i ja, zajedno.",
      en: "An internal tool built for the studio’s own needs with the help of an AI agent. My colleague and I worked on it together.",
    },
    rezultat: {
      sr: "Tabela se puni sama, bez duplih redova i uz poznat trošak svakog pokretanja.",
      en: "The sheet fills itself, without duplicate rows and with a known cost for every run.",
    },
    stack: ["n8n", "JavaScript", "Google Sheets", "Google Places API", "Docker"],
    tok: {
      sada: {
        sr: ["Grad i delatnost", "Pretraga mape", "Izbaci već upisane", "Otvori sajt firme", "Upiši u Google tabelu", "Zabeleži trošak"],
        en: ["City and trade", "Search the map", "Drop existing entries", "Open the company site", "Write to Google Sheets", "Log the cost"],
      },
    },
  },
  {
    slug: { sr: "uvoz-xml-podataka-u-javi", en: "xml-import-in-java" },
    naziv: { sr: "Uvoz XML podataka u bazu", en: "XML data import" },
    vrsta: "automatizacija",
    oblasti: ["automatizacija", "podaci", "razvoj"],
    kontekst: { sr: "XBP Global, praksa", en: "XBP Global, internship" },
    period: { sr: "2025 – 2026.", en: "2025 – 2026" },
    status: { sr: "Završeno na praksi", en: "Completed during internship" },
    plocica: { od: { sr: "XML fajl u folderu", en: "XML file in a folder" }, do: { sr: "Baza, CSV i PDF", en: "Database, CSV and PDF" } },
    kratko: {
      sr: "Program u Javi prati folder, svaki novi XML fajl upisuje u bazu i odmah pravi CSV, PDF i ZIP izlaz.",
      en: "A Java program that watches a folder, loads every new XML file into a database and produces CSV, PDF and ZIP output.",
    },
    problem: {
      sr: "Podaci stižu kao XML fajlovi u folder. Treba ih upisati u bazu i od njih napraviti dokumente, a da niko ne mora da otvara fajl po fajl i da se u svakom trenutku vidi dokle se stiglo.",
      en: "Data arrives as XML files in a folder. It has to be loaded into a database and turned into documents without anyone opening files one by one, and with progress visible at any moment.",
    },
    resenje: {
      sr: [
        "Program radi u pozadini i sam primećuje svaki novi XML fajl u folderu.",
        "Zapise upisuje u MySQL bazu, sa unapred pripremljenim upitima.",
        "Stanje se vidi po imenu fajla: jedan nastavak dok se obrađuje, drugi kada je gotov.",
        "U istom prolazu nastaju CSV fajl, PDF za svaki zapis i ZIP arhiva svega toga.",
      ],
      en: [
        "The program runs in the background and notices every new XML file in the folder.",
        "It writes the records to a MySQL database with prepared statements.",
        "Progress shows in the file name: one extension while it is processed, another when it is done.",
        "The same pass produces a CSV file, a PDF for each record and a ZIP archive of everything.",
      ],
    },
    mojDeo: {
      sr: "Program sam napisao sam, tokom prakse u XBP Global-u.",
      en: "I wrote the program on my own during my internship at XBP Global.",
    },
    rezultat: {
      sr: "Od fajla u folderu do zapisa u bazi i gotovih dokumenata nema nijednog ručnog koraka.",
      en: "There is no manual step between a file in the folder and a record in the database with finished documents.",
    },
    stack: ["Java 17", "MySQL", "JDBC", "XML", "Apache PDFBox"],
    tok: {
      sada: {
        sr: ["XML stiže u folder", "Program čita fajl", "Upis u MySQL", "CSV i PDF", "ZIP arhiva"],
        en: ["XML lands in the folder", "The program reads it", "Written to MySQL", "CSV and PDF", "ZIP archive"],
      },
    },
  },
  {
    slug: { sr: "bankovni-izvodi-u-excel", en: "bank-statements-to-excel" },
    naziv: { sr: "Bankovni izvodi u Excel", en: "Bank statements to Excel" },
    vrsta: "automatizacija",
    oblasti: ["automatizacija", "podaci"],
    kontekst: { sr: "Upravnik stambenih zgrada, Beograd", en: "Building management company, Belgrade" },
    period: { sr: "novembar 2026 – danas", en: "November 2026 – present" },
    status: { sr: "U izradi, prva verzija", en: "In progress, first version" },
    plocica: { od: { sr: "PDF izvod iz banke", en: "PDF bank statement" }, do: { sr: "Excel tabela", en: "Excel sheet" } },
    uIzradi: true,
    kratko: {
      sr: "Alat čita PDF izvode iz banke i svaku stavku upisuje u Excel tabelu zgrade.",
      en: "A tool that reads PDF bank statements and writes every item into the building’s Excel sheet.",
    },
    problem: {
      sr: "Upravnik za svaku zgradu vodi Excel tabelu, a banka šalje izvode kao PDF. Stavke iz izvoda treba da stignu u pravu tabelu, bez preskočenih i bez duplih.",
      en: "The company keeps an Excel sheet for each building, while the bank sends statements as PDF. The items have to reach the right sheet with none skipped and none entered twice.",
    },
    resenje: {
      sr: [
        "Alat čita PDF izvod i svaku stavku upisuje u tabelu zgrade.",
        "Već unete izvode preskače, a zakasnele ubacuje po datumu.",
        "Odbija izvod drugog računa i izvod čiji se iznosi ne slažu.",
        "Pre svakog upisa pravi rezervnu kopiju tabele.",
      ],
      en: [
        "The tool reads the PDF statement and writes every item into the building’s sheet.",
        "It skips statements already entered and inserts late ones by date.",
        "It refuses a statement from another account or one whose amounts do not add up.",
        "It makes a backup copy of the sheet before every write.",
      ],
    },
    mojDeo: DEO_APLIKACIJA,
    rezultat: {
      sr: "Prva verzija je gotova i čeka podatke klijenta.",
      en: "The first version is ready and is waiting for the client’s data.",
    },
    stack: ["Python", "Excel", "PDF"],
    tok: {
      sada: {
        sr: ["PDF izvod iz banke", "Provera računa i iznosa", "Rezervna kopija tabele", "Upis stavki po datumu"],
        en: ["PDF bank statement", "Check account and amounts", "Back up the sheet", "Write items by date"],
      },
    },
  },
  {
    slug: { sr: "aplikacija-za-komercijaliste", en: "field-sales-app" },
    naziv: { sr: "Aplikacija za komercijaliste", en: "Field sales app" },
    vrsta: "aplikacija",
    oblasti: ["automatizacija", "procesi", "razvoj", "bezbednost"],
    kontekst: { sr: "Firma iz Srbije", en: "Company in Serbia" },
    period: { sr: "oktobar 2026 – danas", en: "October 2026 – present" },
    status: STATUS.uUpotrebi,
    plocica: { od: { sr: "Poziv kancelariji", en: "A call to the office" }, do: { sr: "Ponuda sa telefona", en: "A quote from the phone" } },
    kratko: {
      sr: "Komercijalisti sa telefona planiraju posete i izdaju ponude pravo u poslovni program firme.",
      en: "Sales reps plan visits and issue quotes from the phone, straight into the company’s business software.",
    },
    problem: {
      sr: "Komercijalista je za svaku ponudu zvao kancelariju, a neko je ponudu ručno kucao u poslovni program (ERP). Vlasnik nije video koje kupce komercijalisti stvarno obilaze.",
      en: "A rep had to phone the office for every quote, and someone typed it into the business software (ERP) by hand. The owner could not see which customers the reps actually visited.",
    },
    resenje: {
      sr: [
        "Ponuda i profaktura izdaju se sa telefona pravo u ERP, pod brojevima kancelarije, a PDF može odmah da se pošalje kupcu.",
        "Ista ponuda ne može da se izda dvaput, ni kada je veza loša.",
        "Komercijalista vidi stanje, ranije cene i saldo kupca uživo iz ERP-a.",
        "Nedeljni plan poseta se zaključava, a vlasnik dobija plan i ostvareno po danu, kupcu i kilometraži.",
        "Svako vidi samo ono što sme: komercijalisti ne vide nabavne cene i marže.",
      ],
      en: [
        "Quotes and proformas are issued from the phone straight into the ERP under the office’s numbering, and the PDF can be sent to the customer at once.",
        "The same quote cannot be issued twice, even on a bad connection.",
        "The rep sees stock, past prices and the customer’s balance live from the ERP.",
        "The weekly visit plan is locked, and the owner gets planned against actual by day, customer and mileage.",
        "Everyone sees only what they may: reps do not see purchase prices or margins.",
      ],
    },
    mojDeo: DEO_APLIKACIJA,
    rezultat: {
      sr: "Aplikacija od 17. decembra 2026. radi na pravim podacima firme. Dogovoreno merilo uspeha: nijedan poziv kancelariji za ponudu ili profakturu.",
      en: "The app has been running on the company’s real data since 17 December 2026. The agreed measure of success: no calls to the office for a quote or proforma.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "SOAP", "Cloudflare"],
    tok: {
      ranije: {
        sr: ["Komercijalista kod kupca", "Poziv kancelariji", "Ručno kucanje u ERP", "Ponuda za kupca"],
        en: ["Rep at the customer", "Phone call to the office", "Typed into the ERP by hand", "Quote for the customer"],
      },
      sada: {
        sr: ["Komercijalista kod kupca", "Ponuda na telefonu", "Upis pravo u ERP", "PDF odmah kod kupca"],
        en: ["Rep at the customer", "Quote on the phone", "Written straight to the ERP", "PDF with the customer at once"],
      },
    },
  },
  {
    slug: { sr: "izvestaji-iz-erp-podataka", en: "reports-from-erp-data" },
    naziv: { sr: "Izveštaji za vlasnika iz ERP podataka", en: "Owner reports from ERP data" },
    vrsta: "aplikacija",
    oblasti: ["podaci", "procesi", "automatizacija", "razvoj"],
    kontekst: { sr: "Trgovinska firma, Crna Gora", en: "Trading company, Montenegro" },
    period: { sr: "oktobar 2026 – danas", en: "October 2026 – present" },
    status: { sr: "U izradi, delovi u upotrebi", en: "In progress, parts in use" },
    plocica: { od: { sr: "Oko 10 Excel izveštaja", en: "About 10 Excel reports" }, do: { sr: "Jedna aplikacija", en: "One application" } },
    uIzradi: true,
    kratko: {
      sr: "Aplikacija korak po korak zamenjuje oko 10 ručno pravljenih Excel izveštaja o prodaji, cenama, nabavci i novcu.",
      en: "An application that is replacing, step by step, about 10 hand-made Excel reports on sales, prices, purchasing and cash.",
    },
    problem: {
      sr: "Vlasnik je dobijao oko 10 Excel izveštaja koji su se pravili ručno, od podataka iz poslovnog programa (ERP). Iz takve tabele ne vidi se iz kog dokumenta je neki iznos nastao.",
      en: "The owner received about 10 Excel reports made by hand from data in the business software (ERP). A sheet like that does not show which document an amount came from.",
    },
    resenje: {
      sr: [
        "Podaci se uvoze iz ERP-a, a uvoz se odbija ako se kontrolni zbirovi ne slažu sa izvorom.",
        "Klik na iznos u glavnim izveštajima otvara dokumente iz kojih je nastao.",
        "Izveštaj je gotov tek kada se u cent slaže sa kontrolnim izveštajem ERP-a.",
        "Napomene na ekranu govore koji su podaci u ERP-u nepotpuni i izlistavaju te stavke.",
      ],
      en: [
        "Data is imported from the ERP, and the import is refused if the control totals do not match the source.",
        "Clicking an amount in the main reports opens the documents behind it.",
        "A report is done only when it matches the ERP’s control report to the cent.",
        "Notes on the screen say which data in the ERP is incomplete and list those items.",
      ],
    },
    mojDeo: {
      sr: "Pregledao sam izvoze iz ERP-a i proveravao da li se brojevi slažu i da li je izveštaj ono što klijent traži. Pre izrade smo sastavili 60 pitanja za proizvođača programa, umesto da nagađamo šta koje polje znači. SQL upite i kod pisao je AI agent, po našoj specifikaciji. Radimo kolega i ja, zajedno.",
      en: "I reviewed the ERP exports and checked that the numbers match and that each report is what the client asked for. Before the build we put together 60 questions for the software vendor instead of guessing what each field means. The SQL queries and code were written by an AI agent to our specification. My colleague and I work on it together.",
    },
    rezultat: {
      sr: "Klijent već koristi delove aplikacije. Pregled izvoza je pokazao da su iznosi bez PDV-a i da jedna kolona sa popustom ima pogrešne vrednosti, pre nego što je napravljen ijedan izveštaj.",
      en: "The client already uses parts of the application. The review of exports showed that amounts are net of VAT and that one discount column holds wrong values, before a single report was built.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Excel", "Docker"],
    tok: {
      ranije: {
        sr: ["Podaci iz ERP-a", "Ručni rad u Excelu", "Oko 10 izveštaja"],
        en: ["Data from the ERP", "Manual work in Excel", "About 10 reports"],
      },
      sada: {
        sr: ["Uvoz iz ERP-a", "Provera kontrolnih zbirova", "Izveštaj u aplikaciji", "Klik do dokumenta"],
        en: ["Import from the ERP", "Control totals checked", "Report in the app", "Click through to the document"],
      },
    },
  },
  {
    slug: { sr: "sistem-za-teretanu", en: "gym-management-system" },
    naziv: { sr: "Sistem za upravljanje teretanom", en: "Gym management system" },
    vrsta: "aplikacija",
    oblasti: ["procesi", "razvoj", "podaci", "bezbednost"],
    kontekst: { sr: "Teretana, Crna Gora", en: "Gym, Montenegro" },
    period: { sr: "septembar 2026 – danas", en: "September 2026 – present" },
    status: STATUS.uUpotrebi,
    plocica: { od: { sr: "Papir i četiri Excel tabele", en: "Paper and four Excel files" }, do: { sr: "Jedan sistem", en: "One system" } },
    kratko: {
      sr: "Jedan sistem za članarine, dolaske, kasu, zalihe i finansije zamenio je papir i četiri Excel tabele.",
      en: "One system for memberships, visits, till, stock and finance replaced paper and four Excel files.",
    },
    problem: {
      sr: "Teretana je radila na papiru i u četiri Excel tabele. Brojevi članova su se ponavljali, uplate su unošene dvaput i nije moglo pouzdano da se vidi da li je član platio.",
      en: "The gym ran on paper and four Excel files. Member numbers repeated, payments were entered twice, and it was not possible to tell reliably whether a member had paid.",
    },
    resenje: {
      sr: [
        "Član se prijavljuje QR karticom, a recepcija dobija upozorenje ako članarina nije plaćena.",
        "Smena recepcionera se otvara i zatvara u sistemu, a izveštaj sam stiže vlasniku na mejl.",
        "Vlasnik vidi troškove, zalihe, bilans uspeha i tok novca.",
        "Četiri uloge imaju različita prava: recepcija ne vidi prihode, a zabrana važi u samoj bazi.",
      ],
      en: [
        "Members check in with a QR card, and reception gets a warning if the membership is unpaid.",
        "Reception shifts are opened and closed in the system, and the report reaches the owner by email on its own.",
        "The owner sees costs, stock, income statement and cash flow.",
        "Four roles have different rights: reception does not see revenue, and the restriction is enforced in the database itself.",
      ],
    },
    mojDeo: DEO_APLIKACIJA,
    rezultat: {
      sr: "Sistem je u upotrebi od septembra 2026. Napravljen je po specifikaciji sa 104 poslovna pravila, a 108 zabeleženih odluka pokazuje šta je dogovoreno i zašto.",
      en: "The system has been in use since September 2026. It was built to a specification with 104 business rules, and 108 recorded decisions show what was agreed and why.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase"],
    tok: {
      ranije: {
        sr: ["Papir na recepciji", "Četiri Excel tabele", "Uplate unete dvaput", "Nejasno ko je platio"],
        en: ["Paper at reception", "Four Excel files", "Payments entered twice", "Unclear who had paid"],
      },
      sada: {
        sr: ["Skeniranje QR kartice", "Provera članarine", "Uplata u jednom sistemu", "Izveštaj na mejl vlasniku"],
        en: ["QR card scanned", "Membership checked", "Payment in one system", "Report emailed to the owner"],
      },
    },
  },
  {
    slug: { sr: "knjiga-rezervacija", en: "booking-app" },
    naziv: { sr: "Knjiga rezervacija za prevoznika", en: "Booking app for a van company" },
    vrsta: "aplikacija",
    oblasti: ["procesi", "razvoj", "automatizacija"],
    kontekst: { sr: "Kombi prevoz putnika, Beograd", en: "Passenger van company, Belgrade" },
    period: { sr: "avgust – novembar 2026.", en: "August – November 2026" },
    status: STATUS.uUpotrebi,
    plocica: { od: { sr: "Viber grupa", en: "A Viber group" }, do: { sr: "Zajednička knjiga", en: "One shared book" } },
    kratko: {
      sr: "Zajednička knjiga rezervacija na telefonu zamenila je slanje svake rezervacije u Viber grupu.",
      en: "A shared booking book on the phone replaced posting every booking into a Viber group.",
    },
    problem: {
      sr: "Svaka rezervacija slala se kao poruka u Viber grupu. Nije postojalo jedno mesto na kome se vide sve vožnje.",
      en: "Every booking was posted as a message in a Viber group. There was no single place that showed all the trips.",
    },
    resenje: {
      sr: [
        "Vlasnici unose rezervaciju jednom, a pravi tim vozača je odmah vidi.",
        "Svaki tim vidi samo svoje vožnje, po datumu i odredištu.",
        "Spisak se čita i kada nema signala.",
        "Rezervna kopija podataka pravi se sama svake noći.",
      ],
      en: [
        "Owners enter a booking once, and the right team of drivers sees it immediately.",
        "Each team sees only its own trips, by date and destination.",
        "The list can be read without a signal.",
        "A backup of the data is made automatically every night.",
      ],
    },
    mojDeo: DEO_APLIKACIJA,
    rezultat: {
      sr: "Aplikacija je u upotrebi od 5. septembra 2026, a mesečni trošak rada je 0 €.",
      en: "The app has been in use since 5 September 2026, and its monthly running cost is €0.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "GitHub Actions"],
    tok: {
      ranije: {
        sr: ["Poziv putnika", "Poruka u Viber grupi", "Vozači čitaju grupu"],
        en: ["Passenger calls", "Message in a Viber group", "Drivers read the group"],
      },
      sada: {
        sr: ["Poziv putnika", "Jedan unos u knjigu", "Vozač vidi svoje vožnje"],
        en: ["Passenger calls", "One entry in the book", "Driver sees own trips"],
      },
    },
  },
  {
    slug: { sr: "maxval", en: "maxval" },
    naziv: { sr: "MaxVal", en: "MaxVal" },
    vrsta: "sajt",
    oblasti: ["razvoj", "procesi"],
    kontekst: { sr: "Naplata štete od osiguranja, Beograd", en: "Insurance claims agency, Belgrade" },
    period: { sr: "oktobar 2026.", en: "October 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Sajt na kom vozač označi oštećene delove na 3D automobilu, dobije okvirnu cenu i štetu prijavi online.",
      en: "A website where a driver marks damaged parts on a 3D car, gets a price range and files the claim online.",
    },
    problem: {
      sr: "Posle udesa čovek ne zna koliko šteta vredi ni kako da je prijavi. Agenciji je trebao sajt koji mu to pokaže odmah i primi prijavu zajedno sa fotografijama.",
      en: "After an accident people do not know what the damage is worth or how to report it. The agency needed a site that shows this at once and takes the claim together with photos.",
    },
    resenje: {
      sr: [
        "Vozač na 3D modelu označi oštećene delove i vidi okvirnu cenu popravke.",
        "Prijava štete ima pet koraka i prima fotografije sa telefona.",
        "Fotografije se smanjuju pre slanja, a posle isporuke se brišu.",
        "Cene u kalkulatoru čitaju se iz Excel tabele klijenta.",
      ],
      en: [
        "The driver marks damaged parts on a 3D model and sees a repair price range.",
        "The claim form has five steps and accepts photos from the phone.",
        "Photos are made smaller before sending and deleted after delivery.",
        "Calculator prices are read from the client’s Excel sheet.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Sajt je pušten petog dana izrade i ima 13 strana.",
      en: "The site went live on the fifth day of the build and has 13 pages.",
    },
    stack: ["Next.js", "TypeScript", "Three.js", "Vercel"],
    link: "https://maxval.rs",
    slika: "/slike/maxval.jpg",
  },
  {
    slug: { sr: "euro-travel", en: "euro-travel" },
    naziv: { sr: "Euro Travel", en: "Euro Travel" },
    vrsta: "sajt",
    oblasti: ["razvoj", "procesi"],
    kontekst: { sr: "Kombi prevoz putnika, Beograd", en: "Passenger van company, Belgrade" },
    period: { sr: "jun – septembar 2026.", en: "June – September 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Sajt za kombi prevoz iz Srbije ka šest zemalja, sa javljanjem kroz WhatsApp i Viber umesto forme.",
      en: "A website for van transport from Serbia to six countries, with WhatsApp and Viber contact in place of a form.",
    },
    problem: {
      sr: "Putnici rezervišu telefonom i porukama, pa im kontakt forma ne znači mnogo. Sajt je trebalo prilagoditi načinu na koji se ljudi zaista javljaju.",
      en: "Passengers book by phone and by message, so a contact form is of little use to them. The site had to fit the way people actually get in touch.",
    },
    resenje: {
      sr: [
        "Predložili smo da dugmad za WhatsApp i Viber zamene kontakt formu; WhatsApp poruka je već napisana.",
        "Odredišta i cene su u jednom fajlu, pa nova linija ne traži izmenu ostatka sajta.",
        "Prva poseta učitava 5,8 MB slika i videa umesto 55,7 MB.",
      ],
      en: [
        "We proposed WhatsApp and Viber buttons in place of the contact form; the WhatsApp message is already written.",
        "Destinations and prices live in one file, so a new route needs no change to the rest of the site.",
        "A first visit loads 5.8 MB of images and video instead of 55.7 MB.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Prema podacima firme, sajt donosi oko 15 rezervacija dnevno.",
      en: "According to the company, the site brings in about 15 bookings a day.",
    },
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    link: "https://eurotravel.rs",
    slika: "/slike/euro-travel.jpg",
  },
  {
    slug: { sr: "vip-bogic", en: "vip-bogic" },
    naziv: { sr: "VIP Bogić apartmani", en: "VIP Bogić apartments" },
    vrsta: "sajt",
    oblasti: ["razvoj"],
    kontekst: { sr: "Prodaja stanova, Zlatibor", en: "Apartment sales, Zlatibor" },
    period: { sr: "novembar – decembar 2026.", en: "November – December 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Sajt na kom kupac na fotografiji zgrade izabere sprat i vidi koji su stanovi slobodni.",
      en: "A website where a buyer picks a floor on a photo of the building and sees which apartments are available.",
    },
    problem: {
      sr: "Stari sajt je bio namenjen izdavanju, a zgrada je prešla na prodaju stanova. Stanovi se prodaju dok sajt radi, pa ponuda mora stalno da bude tačna.",
      en: "The old site was made for rentals, but the building moved to selling apartments. Apartments sell while the site is running, so the offer has to stay accurate.",
    },
    resenje: {
      sr: [
        "Kupac bira sprat na fotografiji zgrade ili filtrira spisak.",
        "Svaki od 32 stana ima svoju stranu sa osnovom, fotografijama i 3D modelom.",
        "Kad se stan označi kao prodat, sam nestaje sa svih spiskova i strana.",
      ],
      en: [
        "The buyer picks a floor on a photo of the building or filters the list.",
        "Each of the 32 apartments has its own page with a floor plan, photos and a 3D model.",
        "Once an apartment is marked as sold, it disappears from every list and page on its own.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Sajt je uživo od 19. novembra 2026, a stare adrese vode na nove strane.",
      en: "The site has been live since 19 November 2026, and old addresses lead to the new pages.",
    },
    stack: ["Next.js", "TypeScript", "Three.js", "Vercel"],
    link: "https://vipbogicapartmani.rs",
    slika: "/slike/vip-bogic.jpg",
  },
  {
    slug: { sr: "herosa", en: "herosa" },
    naziv: { sr: "HEROSA", en: "HEROSA" },
    vrsta: "sajt",
    oblasti: ["razvoj", "bezbednost"],
    kontekst: { sr: "Konsalting za bezbednost i AI, Paraćin", en: "Security and AI consulting, Paraćin" },
    period: { sr: "oktobar – decembar 2026.", en: "October – December 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Dvojezični sajt i blog koji jasno objašnjavaju informacionu bezbednost, propise i upravljanje AI-jem.",
      en: "A bilingual website and blog that explain information security, regulation and AI governance in plain words.",
    },
    problem: {
      sr: "Konsultanti za bezbednost govore o standardima i propisima koje klijent često prvi put čuje. Sajt je trebalo da ih objasni jasno, na srpskom i na engleskom.",
      en: "Security consultants talk about standards and regulations their clients often hear of for the first time. The site had to explain them clearly, in Serbian and in English.",
    },
    resenje: {
      sr: [
        "Šest strana i blog sa 11 članaka, svaki na oba jezika.",
        "Objava se zaustavlja ako članak nedostaje na jednom od jezika.",
        "Sajt radi i bez JavaScript-a, uključujući formu i izbor jezika.",
      ],
      en: [
        "Six pages and a blog with 11 articles, each in both languages.",
        "Publishing stops if an article is missing in one of the languages.",
        "The site works without JavaScript, including the form and language menu.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Sajt je zamenio stari i uživo je na oba jezika. Održavamo ga i dalje.",
      en: "The site replaced the old one and is live in both languages. We still maintain it.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://herosa.consulting/sr",
    slika: "/slike/herosa.jpg",
  },
  {
    slug: { sr: "autoinspektor", en: "autoinspektor" },
    naziv: { sr: "Autoinspektor", en: "Autoinspektor" },
    vrsta: "sajt",
    oblasti: ["razvoj"],
    kontekst: { sr: "Provera polovnih automobila, Beograd i Novi Sad", en: "Used car inspection, Belgrade and Novi Sad" },
    period: { sr: "oktobar 2026.", en: "October 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Sajt koji kupcu polovnog auta pokazuje šta oglas ne govori, od gita ispod laka do grešaka u elektronici.",
      en: "A website that shows used car buyers what the ad leaves out, from filler under the paint to electronic faults.",
    },
    problem: {
      sr: "Kupac polovnog automobila ne zna šta sve može da bude sakriveno, a uslugu traži sa telefona, često dok već gleda oglas.",
      en: "A used car buyer does not know what can be hidden, and looks for the service on the phone, often while already viewing the ad.",
    },
    resenje: {
      sr: [
        "Tehnički crteži pokazuju gde se kriju kvarovi i kako se meri debljina laka.",
        "Ceo sajt vodi ka jednom koraku: pozivu sa telefona.",
        "Viber i WhatsApp su na istom broju, za one kojima je lakše da pišu.",
      ],
      en: [
        "Technical drawings show where faults hide and how paint thickness is measured.",
        "The whole site leads to one step: a call from the phone.",
        "Viber and WhatsApp use the same number, for those who prefer to write.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Sajt je uživo i pokriva Beograd i Novi Sad.",
      en: "The site is live and covers Belgrade and Novi Sad.",
    },
    stack: ["Next.js", "TypeScript", "GSAP", "Vercel"],
    link: "https://autoinspektor.rs",
    slika: "/slike/autoinspektor.jpg",
  },
  {
    slug: { sr: "ejajti", en: "ejajti" },
    naziv: { sr: "ejajti.com", en: "ejajti.com" },
    vrsta: "sajt",
    oblasti: ["razvoj"],
    kontekst: { sr: "Sajt studija", en: "Studio website" },
    period: { sr: "april – novembar 2026.", en: "April – November 2026" },
    status: STATUS.uzivo,
    kratko: {
      sr: "Sajt studija na srpskom i engleskom, sa 3D scenom na početnoj strani.",
      en: "The studio’s website in Serbian and English, with a 3D scene on the home page.",
    },
    problem: {
      sr: "Studio je trebalo da pokaže šta radi i koliko to košta, a 3D scena na početnoj strani usporavala je učitavanje na telefonu.",
      en: "The studio needed to show what it does and what it costs, but the 3D scene on the home page slowed loading on phones.",
    },
    resenje: {
      sr: [
        "Usluge, radovi i cene su na jednom mestu, a sve cene dolaze iz jednog fajla.",
        "3D scena je izdvojena od ostatka strane, pa je više ne usporava.",
        "Svaka izmena prolazi automatsku proveru pre objave.",
      ],
      en: [
        "Services, work and prices are in one place, and all prices come from a single file.",
        "The 3D scene is separated from the rest of the page, so it no longer slows it down.",
        "Every change goes through an automatic check before release.",
      ],
    },
    mojDeo: {
      sr: "Sadržaj, cene i izgled dogovorili smo kolega i ja, a kod je pisao AI agent koga smo vodili.",
      en: "My colleague and I agreed the content, prices and design, and the code was written by the AI agent we led.",
    },
    rezultat: {
      sr: "Zastoj pri učitavanju na telefonu spušten je sa više od 7 sekundi na manje od 0,1.",
      en: "Blocking time while loading on a phone went from more than 7 seconds to under 0.1.",
    },
    stack: ["Next.js", "Three.js", "Framer Motion", "GitHub Actions"],
    link: "https://www.ejajti.com",
    slika: "/slike/ejajti.jpg",
  },
  {
    slug: { sr: "sajt-za-ordinaciju", en: "dental-practice-site" },
    naziv: { sr: "Sajt za stomatološku ordinaciju", en: "Dental practice website" },
    vrsta: "sajt",
    oblasti: ["razvoj"],
    kontekst: { sr: "Šablon, ordinacija je izmišljena", en: "Template, the practice is fictional" },
    period: { sr: "oktobar – novembar 2026.", en: "October – November 2026" },
    status: { sr: "Demo", en: "Demo" },
    kratko: {
      sr: "Šablon sajta na kom 3D zub pokazuje šta se radi za svaku stavku cenovnika.",
      en: "A website template where a 3D tooth shows what is done for each item on the price list.",
    },
    problem: {
      sr: "Pacijent iz cenovnika ne može da vidi šta neka usluga zapravo znači, a svaka ordinacija traži svoj sajt od nule.",
      en: "A price list does not tell a patient what a treatment actually involves, and every practice needs its own site from scratch.",
    },
    resenje: {
      sr: [
        "Za svaku od 21 usluge 3D zub pokazuje postupak.",
        "Sajt nove ordinacije nastaje izmenom jednog fajla i zamenom fotografija.",
        "Ako 3D prikaz ne radi na uređaju, ostaje običan cenovnik.",
      ],
      en: [
        "For each of 21 treatments a 3D tooth shows the procedure.",
        "A new practice gets its site by editing one file and replacing the photos.",
        "If 3D does not work on a device, the plain price list remains.",
      ],
    },
    mojDeo: {
      sr: "Ideja i sadržaj su naši, a kod je pisao AI agent koga smo vodili. Radili smo kolega i ja, zajedno.",
      en: "The idea and content are ours, and the code was written by the AI agent we led. My colleague and I worked on it together.",
    },
    rezultat: {
      sr: "Demo je javan i može da se isproba.",
      en: "The demo is public and can be tried out.",
    },
    stack: ["Next.js", "TypeScript", "Three.js"],
    link: "https://zubar-bay.vercel.app",
    slika: "/slike/sajt-za-ordinaciju.jpg",
  },
  {
    slug: { sr: "sajt-upravnika-zgrada", en: "building-management-site" },
    naziv: { sr: "Sajt za upravnika zgrada", en: "Building management website" },
    vrsta: "sajt",
    oblasti: ["razvoj", "procesi"],
    kontekst: { sr: "Upravnik stambenih zgrada, Beograd", en: "Building management company, Belgrade" },
    period: { sr: "novembar 2026 – danas", en: "November 2026 – present" },
    status: STATUS.uIzradi,
    plocica: { do: { sr: "Kalkulator cene i prijava kvara", en: "Price calculator and fault reports" } },
    uIzradi: true,
    kratko: {
      sr: "Sajt sa kalkulatorom okvirne cene, prijavom kvara za stanare i vodičima kroz Zakon o stanovanju.",
      en: "A website with a price calculator, fault reporting for residents and guides to the housing law.",
    },
    problem: {
      sr: "Stanari ne znaju koliko upravljanje zgradom košta, kome da prijave kvar ni kako se menja upravnik.",
      en: "Residents do not know what building management costs, whom to tell about a fault, or how to change the manager.",
    },
    resenje: {
      sr: [
        "Kalkulator daje okvirnu cenu i ne traži mejl.",
        "Stanar prijavljuje kvar sa telefona, uz fotografije.",
        "Vodiči korak po korak objašnjavaju Zakon o stanovanju i promenu upravnika.",
      ],
      en: [
        "The calculator gives a price range without asking for an email.",
        "A resident reports a fault from the phone, with photos.",
        "Step-by-step guides explain the housing law and how to change the manager.",
      ],
    },
    mojDeo: DEO_SAJT,
    rezultat: {
      sr: "Pregledna verzija je gotova i čeka podatke klijenta.",
      en: "A preview version is ready and is waiting for the client’s data.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const vrste: { id: Vrsta; naslov: Tekst }[] = [
  { id: "automatizacija", naslov: { sr: "Automatizacija", en: "Automation" } },
  { id: "aplikacija", naslov: { sr: "Poslovne aplikacije", en: "Business applications" } },
  { id: "sajt", naslov: { sr: "Sajtovi", en: "Websites" } },
];

export function projekatPoSlugu(jezik: keyof Tekst, slug: string): Project | undefined {
  return projects.find((p) => p.slug[jezik] === slug);
}
