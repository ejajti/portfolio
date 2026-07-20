"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { posaljiPoruku } from "@/app/kontakt/actions";
import { TIPOVI_INTERESOVANJA } from "@/lib/types";
import type { KontaktFormState } from "@/lib/types";

const initialState: KontaktFormState = {
  success: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-(--background) focus-visible:ring-blue-500 disabled:opacity-50"
    >
      {pending ? "Slanje u toku…" : "Pošaljite poruku"}
    </button>
  );
}

const inputClasses =
  "mt-1 w-full rounded-md border border-foreground/20 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

const errorClasses = "mt-1 text-sm text-red-600 dark:text-red-400";

/** Kontakt forma — koristi useActionState da prikaže greške i status slanja. */
export default function ContactForm() {
  const [state, formAction] = useActionState(posaljiPoruku, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      <div
        aria-live="polite"
        role={state.message && !state.success ? "alert" : undefined}
        className={
          state.message
            ? `rounded-md px-4 py-3 text-sm ${
                state.success
                  ? "bg-green-600/10 text-green-700 dark:text-green-400"
                  : "bg-red-600/10 text-red-700 dark:text-red-400"
              }`
            : undefined
        }
      >
        {state.message}
      </div>

      <div>
        <label htmlFor="ime" className="text-sm font-medium text-foreground">
          Ime i prezime
        </label>
        <input
          id="ime"
          name="ime"
          type="text"
          required
          autoComplete="name"
          aria-invalid={Boolean(state.errors?.ime)}
          aria-describedby={state.errors?.ime ? "ime-greska" : undefined}
          className={inputClasses}
        />
        {state.errors?.ime ? (
          <p id="ime-greska" className={errorClasses}>
            {state.errors.ime}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={Boolean(state.errors?.email)}
          aria-describedby={state.errors?.email ? "email-greska" : undefined}
          className={inputClasses}
        />
        {state.errors?.email ? (
          <p id="email-greska" className={errorClasses}>
            {state.errors.email}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-foreground">
          Tip interesovanja
        </legend>
        <div className="mt-2 flex flex-col gap-2">
          {TIPOVI_INTERESOVANJA.map((tip) => (
            <label
              key={tip.value}
              className="flex items-center gap-2 text-sm text-foreground/80"
            >
              <input
                type="radio"
                name="tip_interesovanja"
                value={tip.value}
                required
                className="h-4 w-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-describedby={
                  state.errors?.tip_interesovanja ? "tip-greska" : undefined
                }
              />
              {tip.label}
            </label>
          ))}
        </div>
        {state.errors?.tip_interesovanja ? (
          <p id="tip-greska" className={errorClasses}>
            {state.errors.tip_interesovanja}
          </p>
        ) : null}
      </fieldset>

      <div>
        <label htmlFor="poruka" className="text-sm font-medium text-foreground">
          Poruka
        </label>
        <textarea
          id="poruka"
          name="poruka"
          rows={5}
          required
          aria-invalid={Boolean(state.errors?.poruka)}
          aria-describedby={state.errors?.poruka ? "poruka-greska" : undefined}
          className={inputClasses}
        />
        {state.errors?.poruka ? (
          <p id="poruka-greska" className={errorClasses}>
            {state.errors.poruka}
          </p>
        ) : null}
      </div>

      <div>
        <SubmitButton />
      </div>
    </form>
  );
}
