import Button from "@/components/ui/Button";

/** Hero sekcija početne strane — jedini <h1> na sajtu. */
export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-12 sm:grid-cols-2 sm:gap-8 lg:gap-16">
        <div>
          <p className="font-mono text-caption font-semibold uppercase text-brand">
            Mihajlo Stamenković — Full-Stack Software Engineer
          </p>
          <h1 className="mt-3 text-h1 font-semibold text-foreground">
            Od prvog razgovora do rešenja koje ljudi koriste svakog dana
          </h1>
          <p className="mt-5 max-w-xl text-body-lg text-foreground/70">
            Izrađujem web aplikacije, izveštaje, alate i sajtove za firme:
            upoznam posao, napišem šta se pravi, izradim, testiram i pustim u
            rad. Radim u TypeScript-u, Next.js-u i PostgreSQL-u, a u Javi i
            Python-u kada posao to traži. Otvoren sam za stalni posao.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/projekti" variant="primary">
              Pogledajte projekte
            </Button>
            <Button href="/kontakt" variant="secondary">
              Pišite mi
            </Button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative order-first h-56 sm:order-last sm:h-full sm:min-h-[22rem]"
        >
          {/* Abstraktni geometrijski motiv od brand tokena — čisto dekorativan. */}
          <div className="absolute inset-0 overflow-hidden rounded-xl border border-border bg-surface">
            <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-brand-400/30 blur-3xl" />
            <div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-brand-700/30 blur-3xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-3 opacity-80 sm:gap-4">
                {Array.from({ length: 9 }).map((_, index) => {
                  const sizes = ["h-10 w-10", "h-14 w-14", "h-8 w-8"];
                  const size = sizes[index % sizes.length];
                  const tones = [
                    "bg-brand-500/70",
                    "bg-brand-700/60",
                    "bg-brand-100/80",
                    "bg-brand-400/60",
                  ];
                  const tone = tones[index % tones.length];
                  const shape = index % 3 === 0 ? "rounded-full" : "rounded-md";
                  return (
                    <span
                      key={index}
                      className={`${size} ${tone} ${shape}`}
                      style={{
                        transform: `translateY(${(index % 3) * 6 - 6}px)`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-background/10 via-transparent to-brand-500/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
