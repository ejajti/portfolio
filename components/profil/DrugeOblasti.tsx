import Link from "next/link";
import { putanjaOblasti, type Jezik } from "@/lib/i18n";
import { oblasti, type OblastId } from "@/lib/oblasti";

/** Linkovi na strane oblasti; `bez` izostavlja onu na kojoj smo. */
export default function DrugeOblasti({ jezik, bez }: { jezik: Jezik; bez?: OblastId }) {
  return (
    <ul className="-mt-1 flex flex-wrap gap-x-7 gap-y-1">
      {oblasti
        .filter((o) => o.id !== bez)
        .map((o) => (
          <li key={o.id}>
            <Link href={putanjaOblasti(o.slug)[jezik]} className="veza inline-block py-1">{o.naziv[jezik]}</Link>
          </li>
        ))}
    </ul>
  );
}
