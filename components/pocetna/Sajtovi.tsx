"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { putanjaProjekta, type Jezik } from "@/lib/i18n";
import type { Project } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

interface SajtoviProps {
  jezik: Jezik;
  sajtovi: Pick<Project, "slug" | "naziv" | "kontekst" | "slika">[];
}

/**
 * Javni sajtovi. Na računaru velika slika prati red preko kog je miš ili fokus;
 * na telefonu svaki red ima svoju sliku.
 */
export default function Sajtovi({ jezik, sajtovi }: SajtoviProps) {
  const t = tekstovi[jezik].pocetna.sajtovi;
  const [aktivan, setAktivan] = useState(0);

  return (
    <section aria-labelledby="sajtovi" className="rub odeljak">
      <div className="mreza items-end gap-y-5">
        <h2 id="sajtovi" className="ulaz text-naslov lg:col-span-7!">{t.naslov}</h2>
        <p className="ulaz lg:col-start-9! lg:col-span-4!">{t.opis}</p>
      </div>

      <div className="mreza mt-10 lg:mt-14">
        <div aria-hidden="true" className="relative hidden aspect-[16/10] overflow-hidden lg:col-span-8! lg:block">
          {sajtovi.map((s, i) => (
            <Image
              key={s.slug.sr}
              src={s.slika ?? ""}
              alt=""
              fill
              sizes="(min-width: 1024px) 66vw, 1px"
              className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${i === aktivan ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>

        <ul className="grid gap-10 lg:col-span-4! lg:gap-1.5">
          {sajtovi.map((s, i) => (
            <li key={s.slug.sr} className="lg:grid">
              <Link
                href={putanjaProjekta(s.slug)[jezik]}
                onMouseEnter={() => setAktivan(i)}
                onFocus={() => setAktivan(i)}
                className={`block transition-colors duration-300 lg:flex lg:flex-col lg:justify-center lg:px-5 lg:py-3 ${
                  i === aktivan ? "lg:bg-papir lg:text-mastilo" : "lg:bg-podloga-2"
                }`}
              >
                <Image
                  src={s.slika ?? ""}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 1px, 100vw"
                  className="mb-4 h-auto w-full lg:hidden"
                />
                <span className="text-uvod font-semibold underline decoration-2 underline-offset-4 lg:no-underline">
                  {s.naziv[jezik]}
                </span>
                <span className="mt-0.5 block">{s.kontekst[jezik]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
