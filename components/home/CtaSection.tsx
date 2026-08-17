import Button from "@/components/ui/Button";

/** Završna CTA traka koja vodi ka kontakt strani. */
export default function CtaSection() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 px-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Imate ideju za projekat?
          </h2>
          <p className="mt-2 max-w-md text-foreground/70">
            Popunite kratku formu i javiću vam se u roku od 1-2 radna dana sa
            predlogom kako da krenemo.
          </p>
        </div>
        <Button href="/kontakt" variant="primary">
          Pišite mi
        </Button>
      </div>
    </section>
  );
}
