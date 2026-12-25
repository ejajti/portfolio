interface OdeljakProps {
  /** Id naslova; mora biti jedinstven na strani. */
  id: string;
  naslov: string;
  children: React.ReactNode;
}

/** Osnovni raspored celog sajta: naziv odeljka levo, sadržaj desno. */
export default function Odeljak({ id, naslov, children }: OdeljakProps) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-10 gap-y-4 border-t border-linija py-9 sm:grid-cols-[10rem_minmax(0,1fr)] sm:py-11"
    >
      <h2 id={id} className="leading-[1.6]">{naslov}</h2>
      <div>{children}</div>
    </section>
  );
}
