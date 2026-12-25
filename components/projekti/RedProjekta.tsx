import Image from "next/image";
import Link from "next/link";
import { putanjaProjekta, type Jezik } from "@/lib/i18n";
import type { Project } from "@/lib/projects-data";

interface RedProjektaProps {
  projekat: Project;
  jezik: Jezik;
}

/** Jedan projekat kao red u spisku; ceo red vodi na stranu projekta. */
export default function RedProjekta({ projekat: p, jezik }: RedProjektaProps) {
  return (
    <li>
      <Link
        href={putanjaProjekta(p.slug)[jezik]}
        className={`red grid gap-x-6 gap-y-3 lg:grid-cols-12 lg:items-center ${p.slika ? "" : "p-5 lg:px-6 lg:py-7"}`}
      >
        {p.slika ? (
          <Image
            src={p.slika}
            alt=""
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="h-auto w-full lg:col-span-3"
          />
        ) : null}
        <span className={p.slika ? "px-5 lg:col-span-3 lg:px-0" : "lg:col-span-4"}>
          <span className="block text-uvod font-semibold">{p.naziv[jezik]}</span>
          <span className="red-tiho block">{p.kontekst[jezik]}</span>
        </span>
        <span className={p.slika ? "px-5 lg:col-span-4 lg:px-0" : "lg:col-span-6"}>{p.kratko[jezik]}</span>
        <span className={`red-tiho lg:col-span-2 lg:text-right ${p.slika ? "px-5 pb-5 lg:pb-0 lg:pl-0" : ""}`}>
          {p.status[jezik]}
        </span>
      </Link>
    </li>
  );
}
