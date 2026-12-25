import Image from "next/image";
import Link from "next/link";
import { putanjaProjekta, type Jezik } from "@/lib/i18n";
import type { Project } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

interface PlociceProjekataProps {
  projekti: Project[];
  jezik: Jezik;
}

/** Projekti kao pločice: snimak javnog sajta ili „pre → posle“ za interne sisteme. */
export default function PlociceProjekata({ projekti, jezik }: PlociceProjekataProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-3">
      {projekti.map((p) => (
        <li key={p.slug.sr} className="plocica">
          <div className="plocica-slika">
            {p.slika ? (
              <Image
                src={p.slika}
                alt=""
                width={1600}
                height={1000}
                sizes="(min-width: 1024px) 350px, 50vw"
                className="size-full object-cover object-top"
              />
            ) : p.plocica ? (
              <p className="flex size-full flex-col p-3 sm:p-5">
                {p.plocica.od ? (
                  <span className="text-sm leading-snug text-tiho sm:text-lg">{p.plocica.od[jezik]} →</span>
                ) : null}
                <span className="mt-auto text-lg leading-tight font-semibold tracking-tight text-akcenat sm:text-[1.75rem]">
                  {p.plocica.do[jezik]}
                </span>
              </p>
            ) : null}
          </div>
          <h3 className="mt-2.5 leading-snug sm:mt-3">
            <Link href={putanjaProjekta(p.slug)[jezik]} className="celo">{p.naziv[jezik]}</Link>
          </h3>
          <p className="mt-0.5 text-sm text-tiho sm:text-[0.9375rem]">
            {p.kontekst[jezik]}
            {p.uIzradi ? ` (${tekstovi[jezik].projekat.uIzradi.toLowerCase()})` : null}
          </p>
        </li>
      ))}
    </ul>
  );
}
