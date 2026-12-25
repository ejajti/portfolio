import Odeljak from "./Odeljak";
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
    <footer className="okvir pb-10">
      <Odeljak id="podaci" naslov={t.podnozje.naslov}>
        <ul className="-mt-1 flex flex-wrap gap-x-7 gap-y-1">
          <li><a href={`mailto:${EMAIL}`} className="veza inline-block py-1">{EMAIL}</a></li>
          <li><a href={TELEFON_LINK} className="veza inline-block py-1">{TELEFON}</a></li>
          <li><a href={LINKEDIN_URL} {...nova} className="veza inline-block py-1">LinkedIn</a></li>
          <li><a href={GITHUB_URL} {...nova} className="veza inline-block py-1">GitHub</a></li>
          <li><a href={CV.sr} {...nova} className="veza inline-block py-1">{t.podnozje.cvSr}</a></li>
          <li><a href={CV.en} {...nova} className="veza inline-block py-1">{t.podnozje.cvEn}</a></li>
        </ul>
      </Odeljak>
    </footer>
  );
}
