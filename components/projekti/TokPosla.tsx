import type { Jezik } from "@/lib/i18n";
import type { Tok } from "@/lib/projects-data";
import { tekstovi } from "@/lib/tekstovi";

/** Koraci posla ranije i sada, svaki niz u jednom redu teksta. */
export default function TokPosla({ tok, jezik }: { tok: Tok; jezik: Jezik }) {
  const t = tekstovi[jezik].projekat;
  const nizovi = [
    ...(tok.ranije ? [{ naziv: t.ranije, koraci: tok.ranije[jezik] }] : []),
    { naziv: t.sada, koraci: tok.sada[jezik] },
  ];

  return (
    <dl className="grid gap-3">
      {nizovi.map(({ naziv, koraci }) => (
        <div key={naziv} className="grid sm:grid-cols-[4.5rem_minmax(0,1fr)]">
          <dt className="font-medium">{naziv}</dt>
          <dd>
            <ol className="flex flex-wrap gap-x-2">
              {koraci.map((korak, i) => (
                <li key={korak}>
                  {i > 0 ? <span aria-hidden="true" className="mr-2 text-tiho">→</span> : null}
                  {korak}
                </li>
              ))}
            </ol>
          </dd>
        </div>
      ))}
    </dl>
  );
}
