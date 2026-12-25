import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import KakoRadim from "@/components/KakoRadim";
import Okvir from "@/components/okvir/Okvir";
import { rute, type Jezik } from "@/lib/i18n";
import { CV, IME, govorniJezici, iskustvo, obrazovanje, sertifikati, vestine } from "@/lib/profil";
import { putanjaJsonLd } from "@/lib/seo";
import { tekstovi } from "@/lib/tekstovi";

export default function OMeniStrana({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik];
  const o = t.oMeni;

  return (
    <Okvir jezik={jezik} putanja={rute.oMeni} strana="oMeni">
      <JsonLd
        podaci={putanjaJsonLd([
          { naziv: IME, putanja: rute.pocetna[jezik] },
          { naziv: o.naslov, putanja: rute.oMeni[jezik] },
        ])}
      />

      <div className="rub pt-12 lg:pt-20">
        <div className="mreza gap-y-8">
          <div className="lg:col-span-7!">
            <h1 className="prvi text-naslov">{o.naslov}</h1>
            <p className="prvi mt-8 text-uvod">{o.uvod}</p>
            <p className="prvi mt-5 max-w-[64ch]">{o.drugi}</p>
            <p className="prvi mt-8">
              <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme">
                {t.preuzmiCv}
                <span className="sr-only"> (PDF, {t.noviProzor})</span>
              </a>
            </p>
          </div>
          <Image
            src="/slike/mihajlo-stamenkovic.jpg"
            alt={t.pocetna.slikaAlt}
            width={900}
            height={1180}
            preload
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="aspect-square h-auto w-full object-cover object-[50%_40%] lg:col-start-9! lg:col-span-4! lg:aspect-[4/5]"
          />
        </div>

        <section aria-labelledby="iskustvo" className="odeljak">
          <h2 id="iskustvo" className="ulaz text-naslov">{o.iskustvo}</h2>
          <ol className="mt-10 grid gap-3">
            {iskustvo.map((posao) => (
              <li key={posao.firma} className="papir mreza gap-y-5 p-5 sm:p-8 lg:p-10">
                <div className="lg:col-span-4!">
                  <h3 className="text-uvod">{posao.firma}</h3>
                  <p className="font-semibold">{posao.uloga[jezik]}</p>
                  <p className="text-mastilo-2">{posao.period[jezik]}</p>
                </div>
                <div className="lg:col-start-6! lg:col-span-7!">
                  <p>{posao.opis[jezik]}</p>
                  <ul className="mt-4 grid list-disc gap-2 pl-5">
                    {posao.stavke[jezik].map((stavka) => (
                      <li key={stavka}>{stavka}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          <section className="bg-podloga-2 p-5 sm:p-8 lg:p-10">
            <h2 className="text-uvod">{o.obrazovanje}</h2>
            <p className="mt-4 font-semibold">{obrazovanje.skola[jezik]}</p>
            <p>{obrazovanje.smer[jezik]}</p>
            <p className="text-bledo">{obrazovanje.period[jezik]}, {obrazovanje.detalj[jezik]}</p>
          </section>
          <section className="bg-podloga-2 p-5 sm:p-8 lg:p-10">
            <h2 className="text-uvod">{o.sertifikati}</h2>
            <ul className="mt-4 grid gap-4">
              {sertifikati.map((s) => (
                <li key={s.naziv}>
                  <p className="font-semibold">{s.naziv}</p>
                  <p className="text-bledo">{s.izdavac}, {s.datum[jezik]}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="bg-podloga-2 p-5 sm:p-8 lg:p-10">
            <h2 className="text-uvod">{o.jezici}</h2>
            <ul className="mt-4 grid gap-4">
              {govorniJezici.map((g) => (
                <li key={g.jezik.sr}>
                  <p className="font-semibold">{g.jezik[jezik]}</p>
                  <p className="text-bledo">{g.nivo[jezik]}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="vestine" className="odeljak">
          <h2 id="vestine" className="ulaz text-naslov">{o.vestine}</h2>
          <dl className="mt-10 grid gap-1.5">
            {vestine.map((g) => (
              <div key={g.naziv.sr} className="mreza gap-y-1 bg-podloga-2 p-5 lg:px-10">
                <dt className="text-uvod font-semibold lg:col-span-4!">{g.naziv[jezik]}</dt>
                <dd className="self-center lg:col-start-6! lg:col-span-7!">{g.stavke[jezik].join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <KakoRadim jezik={jezik} />
    </Okvir>
  );
}
