"use client";

import { useSyncExternalStore } from "react";

const bezPromene = () => () => {};

function danas(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/**
 * Red iz evidencionog lista, u dnu prvog ekrana: polja za dane tekućeg meseca, radni dani puni,
 * vikend prazan, današnji dan u boji. Gde ceo mesec ne staje čitljivo, vidi se
 * samo nedelja oko današnjeg dana. Server ne zna datum posetioca, pa bez
 * JavaScript-a ostaje traka punih polja.
 */
export default function TrakaMeseca() {
  const datum = useSyncExternalStore(bezPromene, danas, () => "");
  const [godina, mesec, dan] = datum ? datum.split("-").map(Number) : [0, 0, 0];
  const brojDana = datum ? new Date(godina, mesec + 1, 0).getDate() : 31;
  const prviUNedelji = datum ? Math.min(Math.max(dan - 4, 0), brojDana - 7) : 0;

  return (
    <div aria-hidden="true" className="flex h-10 gap-[3px] sm:h-12">
      {Array.from({ length: brojDana }, (_, i) => {
        const uSedmici = datum ? new Date(godina, mesec, i + 1).getDay() : 1;
        const vikend = uSedmici === 0 || uSedmici === 6;
        const boja =
          datum && i + 1 === dan
            ? "bg-zad text-mastilo"
            : vikend
              ? "bg-papir-2 text-mastilo-2"
              : "bg-mastilo text-papir";
        const uProzoru = i >= prviUNedelji && i < prviUNedelji + 7;
        return (
          <span
            key={i}
            className={`flex-1 items-end justify-center pb-1 text-sitno leading-none xl:text-[13px] ${boja} ${uProzoru ? "flex" : "hidden xl:flex"}`}
          >
            {datum ? i + 1 : null}
          </span>
        );
      })}
    </div>
  );
}
