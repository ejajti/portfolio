@AGENTS.md

# Portfolio sajt — pravila projekta

## Publika i ton
- Sajt je na srpskom jeziku. Ciljna publika: poslodavci i klijenti za freelance angažmane.
- Ton: jasan, profesionalan, bez žargona. Piši tako da netehnička osoba (klijent, HR) razume vrednost, bez žrtvovanja preciznosti za tehničku publiku.

## Stack
- Next.js 14+ App Router, TypeScript, Tailwind, Supabase, Resend, Vercel.
- Model za sve AI pozive u projektu: isključivo `claude-sonnet-5`, fiksirano (ne menjati, ne praviti izbor modela konfigurabilnim).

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
