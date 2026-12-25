import type { Jezik } from "@/lib/i18n";
import type { Tok } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

/** Koraci posla ranije i sada, jedni pored drugih. */
export default function TokPosla({ tok, jezik }: { tok: Tok; jezik: Jezik }) {
  const t = tekstovi[jezik].projekat;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {tok.ranije ? <Koraci naslov={t.ranije} koraci={tok.ranije[jezik]} /> : null}
      <Koraci naslov={tok.ranije ? t.sada : t.kakoRadi} koraci={tok.sada[jezik]} sada />
    </div>
  );
}

function Koraci({ naslov, koraci, sada }: { naslov: string; koraci: string[]; sada?: boolean }) {
  return (
    <section className={`kartica ${sada ? "kartica-sada" : ""}`}>
      <h2 className="text-xl">{naslov}</h2>
      <ol className={`mt-3 grid gap-1.5 ${sada ? "" : "text-tiho"}`}>
        {koraci.map((korak) => (
          <li key={korak}>{korak}</li>
        ))}
      </ol>
    </section>
  );
}
