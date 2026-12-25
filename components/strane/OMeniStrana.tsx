import JsonLd from "@/components/JsonLd";
import Vestine from "@/components/Vestine";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import { rute, type Jezik } from "@/lib/i18n";
import { CV, IME, govorniJezici, iskustvo, obrazovanje, sertifikati } from "@/lib/profil";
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
      <NaslovStrane naslov={o.naslov}>
        <p>{o.uvod}</p>
        <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme mt-6 text-base">
          {t.preuzmiCv}
          <span className="sr-only"> (PDF, {t.noviProzor})</span>
        </a>
      </NaslovStrane>

      <Odeljak id="iskustvo" naslov={o.iskustvo}>
        <ol className="grid gap-9">
          {iskustvo.map((posao) => (
            <li key={posao.firma}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="font-medium">
                  {posao.firma}{" "}
                  <span className="ml-1 font-normal text-tiho">{posao.uloga[jezik]}</span>
                </h3>
                <p className="text-sm text-tiho">{posao.period[jezik]}</p>
              </div>
              <p className="mt-1.5 max-w-[38rem]">{posao.opis[jezik]}</p>
              <ul className="mt-3 grid max-w-[38rem] list-disc gap-1.5 pl-5 text-tiho">
                {posao.stavke[jezik].map((stavka) => (
                  <li key={stavka}>{stavka}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Odeljak>
      <Odeljak id="kako" naslov={o.kako}>
        <div className="grid max-w-[38rem] gap-4">
          {t.kakoRadim.map((pasus) => (
            <p key={pasus}>{pasus}</p>
          ))}
        </div>
      </Odeljak>
      <Odeljak id="obrazovanje" naslov={o.obrazovanje}>
        <h3 className="font-medium">{obrazovanje.skola[jezik]}</h3>
        <p>{obrazovanje.smer[jezik]}</p>
        <p className="text-tiho">{obrazovanje.period[jezik]}, {obrazovanje.detalj[jezik]}</p>
      </Odeljak>
      <Odeljak id="sertifikati" naslov={o.sertifikati}>
        <ul className="grid gap-2">
          {sertifikati.map((s) => (
            <li key={s.naziv}>
              {s.naziv}
              <span className="text-tiho">, {s.izdavac}, {s.datum[jezik]}</span>
            </li>
          ))}
        </ul>
      </Odeljak>
      <Odeljak id="vestine" naslov={o.vestine}>
        <Vestine jezik={jezik} />
      </Odeljak>
      <Odeljak id="jezici" naslov={o.jezici}>
        <p>{govorniJezici.map((g) => `${g.jezik[jezik]} (${g.nivo[jezik]})`).join(", ")}</p>
      </Odeljak>
    </Okvir>
  );
}
