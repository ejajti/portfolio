@AGENTS.md

# Portfolio sajt — pravila projekta

## Publika i ton
- Sajt je na srpskom (`/`) i engleskom (`/en`). Ciljna publika: poslodavci, za sve pozicije. Sajt je portfolio (ko sam, šta znam, šta sam radio): bez titule posla u naslovu i bez ponude usluga.
- Glavna nit: izbacivanje ručnog rada (automatizacija procesa i rad sa AI-jem). Projekat se opisuje kroz „ranije / sada“.
- Uz svaki prilagođen CV može da se pošalje link na oblast koja odgovara oglasu (`/oblasti/...`, `/en/areas/...`).
- Ton: jasan, profesionalan, bez žargona. Piši tako da netehnička osoba (klijent, HR) razume vrednost, bez žrtvovanja preciznosti za tehničku publiku.

## Šta sme da piše
- Sve činjenice su iz glavnog CV-ja. Ništa se ne dodaje, ne zaokružuje i ne pojačava.
- Projekte studija ejajti Mihajlo i kolega rade zajedno, a kod piše AI agent. `mojDeo` kaže šta je radio Mihajlo: razgovori i specifikacija, vođenje agenta, provera brojeva i rešenja, puštanje u rad i obuka.
- Imena klijenata internih sistema i nazivi njihovih ERP programa ne idu na sajt ni u repo (repo je javan). Snimci ekrana samo za javne sajtove; interni sistemi dobijaju tok posla rečima.

## Stack
- Next.js 16 App Router, TypeScript, Tailwind 4, Resend, Vercel.
- Model za sve AI pozive u projektu: isključivo `claude-sonnet-5`, fiksirano (ne menjati, ne praviti izbor modela konfigurabilnim).

## Struktura
- `lib/profil.ts` (iskustvo, veštine, kontakt), `lib/oblasti.ts`, `lib/projects-data.ts` i `lib/tekstovi.ts` drže sav sadržaj, svaki tekst na oba jezika. Strane, mapa sajta i `/llms.txt` čitaju odatle.
- `app/(sr)` i `app/(en)` su dva korenska layouta sa tankim rutama; same strane su u `components/strane` i primaju `jezik`. Adrese se prave samo kroz `lib/i18n.ts`.
- 404 je `app/global-not-found.tsx`, slika za deljenje je `app/og/[jezik]/route.tsx` (font iz `assets/`).
- Opšti CV za preuzimanje je u `public/cv/`. Kad se glavni CV promeni, menjaju se i ovi PDF-ovi i podaci u `lib/`.

## Dizajn
- Minimalistički, koncizan i jasan. Dve verzije su odbijene 25.12.2026. i ne vraćaju se: papiri i fascikle sa velikom fotografijom i animacijama, i raspored „naziv levo, tekst desno“ (ličio je na CV i imao previše teksta).
- Sajt je pregled, ne CV: veštine su kartice sa oznakama, poslovi su vremenska osa, a projekti pločice. Tekst je najviše jedna do dve kratke rečenice po stavci; pojedinosti idu na podstrane.
- Početna redom: ko sam, šta umem, gde sam radio, šta sam radio, ko sam kao osoba, kontakt.
- Pločica projekta (`PlociceProjekata`): snimak javnog sajta ili „pre → posle“ (`plocica` u `projects-data.ts`) za interne sisteme.
- Bela podloga, jedan font (Instrument Sans), jedna zelena za ono što je najvažnije, boje samo iz `app/globals.css`. Bez ukrasnih slika, senki i animacija. Portret je mali.
- Veštine su samo u `vestine` u `lib/oblasti.ts`. Ne prikazuju se procentima ni ocenama.
- Prekidač SR | EN je u zaglavlju svake strane i vodi na istu stranu na drugom jeziku.

## Arhitektura komponenti
- Server components su podrazumevani izbor. `"use client"` koristi se samo kada je zaista neophodno (interaktivnost, browser API-jevi, state, event handleri).
- Forme se obrađuju kroz Server Actions, ne kroz API rute.

## UI i pristupačnost
- Mobile-first pristup dizajnu i implementaciji.
- Semantički HTML (odgovarajući tagovi, heading hijerarhija, landmark elementi).
- Accessibility (a11y) je obavezan: fokus stanja, alt tekst, kontrast, tastatura-friendly navigacija, ARIA samo kada semantički HTML nije dovoljan.

## Git
- Format commit poruka: `[agent-ime] opis promene`.

## Van obima (ne raditi)
- Blog / MDX
- Chatbot
- Konfigurator
- Auth / admin panel
