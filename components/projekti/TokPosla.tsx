import type { Jezik } from "@/lib/i18n";
import type { Tok } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

interface TokPoslaProps {
  tok: Tok;
  jezik: Jezik;
}

/** Crtež toka: ručni koraci na papiru, a ispod njih ono što sada radi sistem. */
export default function TokPosla({ tok, jezik }: TokPoslaProps) {
  const t = tekstovi[jezik].projekat;
  const nizovi = [
    ...(tok.ranije ? [{ naziv: t.ranije, koraci: tok.ranije[jezik], boja: "bg-papir-2" }] : []),
    { naziv: t.sada, koraci: tok.sada[jezik], boja: "bg-zad" },
  ];

  return (
    <section aria-labelledby="tok" className="papir p-5 sm:p-8 lg:p-10">
      <h2 id="tok" className="text-uvod">{t.tok}</h2>
      <div className="mt-6 grid gap-8">
        {nizovi.map(({ naziv, koraci, boja }) => (
          <div key={naziv}>
            {tok.ranije ? <h3 className="mb-3">{naziv}</h3> : null}
            <ol className="grid lg:auto-cols-fr lg:grid-flow-col">
              {koraci.map((korak) => (
                <li key={korak} className={`korak font-semibold ${boja}`}>{korak}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
