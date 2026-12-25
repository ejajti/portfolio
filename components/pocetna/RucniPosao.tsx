import Image from "next/image";
import Link from "next/link";
import { putanjaProjekta, type Jezik } from "@/lib/i18n";
import { projects } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

/**
 * Glavna ideja sajta: tabela „ranije / sada“ preko arhivske slike ručnog unosa.
 * Uloge su navedene ručno jer se na telefonu redovi slažu kao blokovi, a tada
 * browser gubi značenje tabele.
 */
export default function RucniPosao({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].pocetna.rucno;

  return (
    <section aria-labelledby="rucno" className="odeljak">
      <div className="rub mreza items-end gap-y-5">
        <h2 id="rucno" className="ulaz text-naslov lg:col-span-7!">
          {t.naslov}
        </h2>
        <p className="ulaz lg:col-start-9! lg:col-span-4!">{t.opis}</p>
      </div>

      <figure className="mt-10 overflow-hidden lg:mt-14">
        <Image
          src="/slike/rucni-unos-podataka.jpg"
          alt={t.slikaAlt}
          width={1920}
          height={880}
          sizes="100vw"
          className="klizi h-[52vw] max-h-[36rem] w-full object-cover object-[50%_30%]"
        />
        <figcaption className="sr-only">{t.slikaOpis}</figcaption>
      </figure>

      <div className="rub relative -mt-10 lg:-mt-28">
        <div className="papir p-3 sm:p-6 lg:p-8">
          <table role="table" className="block w-full lg:table lg:border-separate lg:border-spacing-x-0 lg:border-spacing-y-1.5">
            <caption className="sr-only">{t.naslov}</caption>
            <thead role="rowgroup" className="sr-only lg:not-sr-only lg:table-header-group">
              <tr role="row">
                <th role="columnheader" scope="col" className="w-[36%] px-4 pb-2 text-left text-uvod">{t.kolone.posao}</th>
                <th role="columnheader" scope="col" className="w-[32%] px-4 pb-2 text-left text-uvod">{t.kolone.ranije}</th>
                <th role="columnheader" scope="col" className="w-[32%] px-4 pb-2 text-left text-uvod">{t.kolone.sada}</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="grid gap-5 lg:table-row-group">
              {t.redovi.map((red) => {
                const projekat = projects.find((p) => p.slug.sr === red.slug);
                return (
                  <tr key={red.slug} role="row" className="block lg:table-row">
                    <th role="rowheader" scope="row" className="block bg-papir-2 p-4 text-left align-top text-uvod font-semibold lg:table-cell">
                      {projekat ? (
                        <Link href={putanjaProjekta(projekat.slug)[jezik]} className="veza">
                          {red.posao}
                        </Link>
                      ) : (
                        red.posao
                      )}
                    </th>
                    <td role="cell" className="block bg-papir-2 px-4 pb-4 align-top lg:table-cell lg:pt-[1.15rem]">
                      <span aria-hidden="true" className="font-semibold lg:hidden">{t.kolone.ranije}: </span>
                      {red.ranije}
                    </td>
                    <td role="cell" className="popuni block bg-papir-2 p-4 align-top font-semibold lg:table-cell lg:pt-[1.15rem]">
                      <span aria-hidden="true" className="lg:hidden">{t.kolone.sada}: </span>
                      {red.sada}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
