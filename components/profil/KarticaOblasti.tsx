import Link from "next/link";
import Oznake from "@/components/Oznake";
import { putanjaOblasti, type Jezik } from "@/lib/i18n";
import type { Oblast } from "@/lib/oblasti";

interface KarticaOblastiProps {
  oblast: Oblast;
  jezik: Jezik;
  /** Zelena kartica, za oblast koja me najviše zanima. */
  istaknuta?: boolean;
  /** Pola reda na širokom ekranu; ostale su trećina. */
  siroka?: boolean;
}

/** Jedna oblast: šta radim, čime i gde sam to radio. Cela kartica je link. */
export default function KarticaOblasti({ oblast, jezik, istaknuta, siroka }: KarticaOblastiProps) {
  return (
    <li className={`kartica flex flex-col ${siroka ? "lg:col-span-3" : "lg:col-span-2"} ${istaknuta ? "kartica-istaknuta sm:max-lg:col-span-2" : ""}`}>
      <h3 className="text-xl">
        <Link href={putanjaOblasti(oblast.slug)[jezik]} className="celo">{oblast.naziv[jezik]}</Link>
      </h3>
      <p className="mt-1.5 mb-5">{oblast.radim[jezik]}</p>
      <div className="mt-auto">
        <Oznake stavke={oblast.vestine[jezik]} />
      </div>
    </li>
  );
}
