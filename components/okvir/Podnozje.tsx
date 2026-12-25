import Image from "next/image";
import Link from "next/link";
import { rute, type Jezik } from "@/lib/i18n";
import {
  CV,
  EMAIL,
  GITHUB_URL,
  GRAD,
  IME,
  LINKEDIN_URL,
  TELEFON,
  TELEFON_LINK,
} from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

/** Poleđina lista: kontakt na svakoj strani, sa slikom kao markicom u uglu. */
export default function Podnozje({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];

  return (
    <footer className="rub odeljak pb-[var(--rub)]">
      <div className="papir p-5 sm:p-8 lg:p-12">
        <div className="mreza gap-y-10">
          <div className="lg:col-span-6!">
            <h2 className="text-naslov">{t.podnozje.naslov}</h2>
            <p className="mt-4">{t.podnozje.opis}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CV.sr} target="_blank" rel="noopener" className="dugme">
                {t.podnozje.cvSr}
              </a>
              <a href={CV.en} target="_blank" rel="noopener" className="dugme">
                {t.podnozje.cvEn}
              </a>
            </div>
          </div>

          <div className="flex items-start justify-between gap-6 lg:col-span-6!">
            <address className="not-italic">
              <ul className="space-y-2 text-uvod">
                <li>
                  <a href={TELEFON_LINK} className="veza">
                    {TELEFON}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="veza break-all">
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener" className="veza">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={GITHUB_URL} target="_blank" rel="noopener" className="veza">
                    GitHub
                  </a>
                </li>
                <li>{GRAD[jezik]}</li>
              </ul>
            </address>
            <Image
              src="/slike/mihajlo-stamenkovic.jpg"
              alt=""
              width={900}
              height={1180}
              sizes="128px"
              className="hidden h-auto w-24 shrink-0 sm:block lg:w-32"
            />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sitno text-mastilo-2">
          <p>
            © {new Date().getFullYear()} {IME}
          </p>
          <p>{t.podnozje.foto}</p>
          <Link href={rute.kontakt[jezik]} className="veza -my-1 inline-block py-1">
            {t.kontakt.forma}
          </Link>
        </div>
      </div>
    </footer>
  );
}
