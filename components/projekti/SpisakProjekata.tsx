import Link from "next/link";
import { putanjaProjekta, type Jezik, type Tekst } from "@/lib/i18n";

interface SpisakProjekataProps {
  jezik: Jezik;
  stavke: { slug: Tekst; naziv: string; opis: string; status?: string }[];
}

/** Projekti kao običan spisak: naziv, jedna rečenica i, po potrebi, status. */
export default function SpisakProjekata({ jezik, stavke }: SpisakProjekataProps) {
  return (
    <ul className="-mt-0.5 grid gap-6">
      {stavke.map((s) => (
        <li key={s.slug.sr}>
          <h3 className="flex flex-wrap items-baseline justify-between gap-x-6">
            <Link href={putanjaProjekta(s.slug)[jezik]} className="veza py-0.5 font-medium">
              {s.naziv}
            </Link>
            {s.status ? <span className="text-sm font-normal text-tiho">{s.status}</span> : null}
          </h3>
          <p className="mt-0.5 max-w-[38rem] text-tiho">{s.opis}</p>
        </li>
      ))}
    </ul>
  );
}
