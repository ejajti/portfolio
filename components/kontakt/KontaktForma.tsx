"use client";

import { useActionState } from "react";
import { posaljiPoruku } from "@/app/actions/kontakt";
import type { Jezik } from "@/lib/i18n";
import { tekstovi } from "@/lib/tekstovi";
import { TIPOVI_INTERESOVANJA, type KontaktFormState } from "@/lib/types";

const pocetnoStanje: KontaktFormState = { success: false, message: "" };

/** Kontakt forma. Radi i bez JavaScript-a, jer šalje kroz Server Action. */
export default function KontaktForma({ jezik }: { jezik: Jezik }) {
  const t = tekstovi[jezik].kontakt;
  const [stanje, akcija, salje] = useActionState(posaljiPoruku, pocetnoStanje);
  const greske = stanje.errors ?? {};
  const uneto = stanje.values;

  if (stanje.success) {
    return (
      <p role="status" className="rounded-md border border-akcenat p-4 font-medium">
        {stanje.message}
      </p>
    );
  }

  return (
    <form action={akcija} noValidate className="grid gap-6">
      <input type="hidden" name="jezik" value={jezik} />

      {stanje.message ? (
        <p role="alert" className="rounded-md border border-greska p-4 font-medium text-greska">{stanje.message}</p>
      ) : null}

      <div>
        <label htmlFor="ime" className="font-medium">{t.ime}</label>
        <input
          id="ime"
          name="ime"
          type="text"
          required
          autoComplete="name"
          placeholder={t.imePrimer}
          defaultValue={uneto?.ime}
          aria-invalid={Boolean(greske.ime)}
          aria-describedby={greske.ime ? "ime-greska" : undefined}
          className="polje mt-2"
        />
        {greske.ime ? <p id="ime-greska" className="mt-2 font-medium text-greska">{greske.ime}</p> : null}
      </div>

      <div>
        <label htmlFor="email" className="font-medium">{t.email}</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t.emailPrimer}
          defaultValue={uneto?.email}
          aria-invalid={Boolean(greske.email)}
          aria-describedby={greske.email ? "email-greska" : undefined}
          className="polje mt-2"
        />
        {greske.email ? <p id="email-greska" className="mt-2 font-medium text-greska">{greske.email}</p> : null}
      </div>

      <fieldset aria-describedby={greske.tip_interesovanja ? "tip-greska" : undefined}>
        <legend className="font-medium">{t.razlog}</legend>
        <div className="mt-2 grid gap-1">
          {TIPOVI_INTERESOVANJA.map((tip) => (
            <label key={tip} className="flex min-h-11 items-center gap-3">
              <input
                type="radio"
                name="tip_interesovanja"
                value={tip}
                required
                defaultChecked={uneto?.tip_interesovanja === tip}
                className="size-5 accent-akcenat"
              />
              {t.razlozi[tip]}
            </label>
          ))}
        </div>
        {greske.tip_interesovanja ? (
          <p id="tip-greska" className="mt-2 font-medium text-greska">{greske.tip_interesovanja}</p>
        ) : null}
      </fieldset>

      <div>
        <label htmlFor="poruka" className="font-medium">{t.poruka}</label>
        <textarea
          id="poruka"
          name="poruka"
          rows={5}
          required
          placeholder={t.porukaPrimer}
          defaultValue={uneto?.poruka}
          aria-invalid={Boolean(greske.poruka)}
          aria-describedby={greske.poruka ? "poruka-greska" : undefined}
          className="polje mt-2"
        />
        {greske.poruka ? <p id="poruka-greska" className="mt-2 font-medium text-greska">{greske.poruka}</p> : null}
      </div>

      <button type="submit" disabled={salje} aria-busy={salje} className="dugme justify-self-start">
        {salje ? t.slanje : t.posalji}
      </button>
    </form>
  );
}
