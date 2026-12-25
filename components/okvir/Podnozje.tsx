import type { Jezik } from "@/lib/i18n";
import {
  CV,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  TELEFON,
  TELEFON_LINK,
} from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

/** Kontakt podaci, isti na dnu svake strane. */
export default function Podnozje({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];
  const nova = { target: "_blank", rel: "noopener" };

  return (
    <footer className="mt-10 bg-podloga">
      <div className="okvir grid gap-x-12 gap-y-6 py-12 sm:grid-cols-[1fr_auto] sm:py-14">
        <div>
          <h2 className="text-2xl tracking-tight sm:text-[1.75rem]">{t.podnozje.naslov}</h2>
          <ul className="mt-3 text-lg">
            <li><a href={`mailto:${EMAIL}`} className="veza inline-block py-1">{EMAIL}</a></li>
            <li><a href={TELEFON_LINK} className="veza inline-block py-1">{TELEFON}</a></li>
          </ul>
        </div>
        <ul className="grid content-end gap-x-10 sm:grid-cols-2">
          <li><a href={LINKEDIN_URL} {...nova} className="veza inline-block py-1">LinkedIn</a></li>
          <li><a href={CV.sr} {...nova} className="veza inline-block py-1">{t.podnozje.cvSr}</a></li>
          <li><a href={GITHUB_URL} {...nova} className="veza inline-block py-1">GitHub</a></li>
          <li><a href={CV.en} {...nova} className="veza inline-block py-1">{t.podnozje.cvEn}</a></li>
        </ul>
      </div>
    </footer>
  );
}
