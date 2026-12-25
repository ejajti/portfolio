import Link from "next/link";
import { putanjaOblasti, type Jezik } from "@/lib/i18n";
import { oblastPoId } from "@/lib/oblasti";
import { vestine } from "@/lib/profil";

/** Veštine po grupama; naziv grupe vodi na stranu te oblasti. */
export default function Vestine({ jezik }: { jezik: Jezik }) {
  return (
    <dl className="grid gap-3.5">
      {vestine.map((g) => (
        <div key={g.naziv.sr} className="grid gap-x-6 md:grid-cols-[13rem_minmax(0,1fr)]">
          <dt className="font-medium">
            {g.oblast ? (
              <Link href={putanjaOblasti(oblastPoId(g.oblast).slug)[jezik]} className="veza -my-0.5 inline-block py-0.5">
                {g.naziv[jezik]}
              </Link>
            ) : (
              g.naziv[jezik]
            )}
          </dt>
          <dd className="text-tiho">{g.stavke[jezik].join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
