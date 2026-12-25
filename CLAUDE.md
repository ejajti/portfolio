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
- Imena klijenata internih sistema i nazivi njihovih ERP programa ne idu na sajt ni u repo (repo je javan). Snimci ekrana samo za javne sajtove; interni sistemi dobijaju crtež toka.
- Podaci u prikazu alata na početnoj su izmišljeni i tako moraju da ostanu.

## Stack
- Next.js 16 App Router, TypeScript, Tailwind 4, Resend, Vercel.
- Model za sve AI pozive u projektu: isključivo `claude-sonnet-5`, fiksirano (ne menjati, ne praviti izbor modela konfigurabilnim).

## Struktura
- `lib/profil.ts` (iskustvo, veštine, kontakt), `lib/oblasti.ts`, `lib/projects-data.ts` i `lib/tekstovi.ts` drže sav sadržaj, svaki tekst na oba jezika. Strane, mapa sajta i `/llms.txt` čitaju odatle.
- `app/(sr)` i `app/(en)` su dva korenska layouta sa tankim rutama; same strane su u `components/strane` i primaju `jezik`. Adrese se prave samo kroz `lib/i18n.ts`.
- 404 je `app/global-not-found.tsx`, slika za deljenje je `app/og/[jezik]/route.tsx` (font iz `assets/`).
- Opšti CV za preuzimanje je u `public/cv/`. Kad se glavni CV promeni, menjaju se i ovi PDF-ovi i podaci u `lib/`.

## Dizajn
- Ideja: evidencioni list koji se više ne popunjava ručno. Tamna podloga, listovi boje papira, žad znači „ovo sada radi sistem“ i glavno dugme na tamnoj podlozi.
- Jedan font (Piazzolla), boje i veličine samo iz tokena u `app/globals.css`, oštri uglovi, bez senki, gradijenata, tankih linija i ikonica.
- Pokret je kratak i samo uz `prefers-reduced-motion: no-preference`; tekst nikad ne zavisi od animacije da bi se video.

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
