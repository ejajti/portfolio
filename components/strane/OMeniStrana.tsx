import JsonLd from "@/components/JsonLd";
import NaslovStrane from "@/components/okvir/NaslovStrane";
import Odeljak from "@/components/okvir/Odeljak";
import Okvir from "@/components/okvir/Okvir";
import KoSam from "@/components/profil/KoSam";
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
        <p>{t.pocetna.opis}</p>
        <a href={CV[jezik]} target="_blank" rel="noopener" className="dugme mt-6 text-base">
          {t.preuzmiCv}
          <span className="sr-only"> (PDF, {t.noviProzor})</span>
        </a>
      </NaslovStrane>

      <Odeljak id="ko-sam" naslov={t.pocetna.koSam}>
        <KoSam jezik={jezik} />
      </Odeljak>

      <Odeljak id="kako" naslov={o.kako}>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {t.kakoRadim.map(({ korak, tekst }) => (
            <li key={korak} className="kartica">
              <h3>{korak}</h3>
              <p className="text-tiho">{tekst}</p>
            </li>
          ))}
        </ol>
      </Odeljak>

      <Odeljak id="iskustvo" naslov={o.iskustvo}>
        <ol className="grid gap-x-10 gap-y-10 lg:grid-cols-3">
          {iskustvo.map((posao) => (
            <li key={posao.firma}>
              <h3 className="text-xl">{posao.firma}</h3>
              <p className="font-medium">{posao.uloga[jezik]}</p>
              <p className="text-sm text-tiho">{posao.period[jezik]}</p>
              <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-tiho">
                {posao.stavke[jezik].map((stavka) => (
                  <li key={stavka}>{stavka}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Odeljak>

      <div className="grid gap-x-10 lg:grid-cols-3">
        <Odeljak id="obrazovanje" naslov={o.obrazovanje}>
          <p className="font-medium">{obrazovanje.smer[jezik]}</p>
          <p>{obrazovanje.skola[jezik]}</p>
          <p className="text-sm text-tiho">{obrazovanje.period[jezik]}</p>
        </Odeljak>
        <Odeljak id="sertifikati" naslov={o.sertifikati}>
          <ul className="grid gap-3">
            {sertifikati.map((s) => (
              <li key={s.naziv}>
                <p className="font-medium">{s.naziv}</p>
                <p className="text-sm text-tiho">{s.izdavac}, {s.datum[jezik]}</p>
              </li>
            ))}
          </ul>
        </Odeljak>
        <Odeljak id="jezici" naslov={o.jezici}>
          <ul>
            {govorniJezici.map((g) => (
              <li key={g.jezik.sr}>
                <span className="font-medium">{g.jezik[jezik]}</span> <span className="text-tiho">{g.nivo[jezik]}</span>
              </li>
            ))}
          </ul>
        </Odeljak>
      </div>
    </Okvir>
  );
}
