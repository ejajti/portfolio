import Button from "@/components/ui/Button";
import { STUDIO_URL } from "@/lib/profil";

/** Završna CTA traka koja vodi ka kontakt strani. */
export default function CtaSection() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Imate otvorenu poziciju ili pitanje?
          </h2>
          <p className="mt-2 max-w-md text-foreground/70">
            Pišite mi i javiću se u roku od 1–2 radna dana. Ako vam treba sajt
            ili aplikacija, to radimo kroz studio{" "}
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md text-foreground underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ejajti
              <span className="sr-only"> (otvara se u novoj kartici)</span>
            </a>
            .
          </p>
        </div>
        <Button href="/kontakt" variant="primary">
          Pišite mi
        </Button>
      </div>
    </section>
  );
}
