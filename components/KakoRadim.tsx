import type { Jezik } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

/** Pismo u prvom licu: šta znam, šta radi AI agent, a šta radim ja. */
export default function KakoRadim({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];

  return (
    <section aria-labelledby="kako-radim" className="rub odeljak">
      <div className="papir mx-auto max-w-[46rem] p-6 sm:p-12 lg:p-16">
        <h2 id="kako-radim" className="ulaz text-naslov">{t.pocetna.kako.naslov}</h2>
        <div className="mt-8 grid gap-5">
          {t.kakoRadim.map((pasus) => (
            <p key={pasus} className="ulaz">{pasus}</p>
          ))}
        </div>
        <p className="mt-9 text-uvod font-semibold">{IME}</p>
      </div>
    </section>
  );
}
