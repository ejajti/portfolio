import Link from "next/link";

interface OdeljakProps {
  /** Id naslova; mora biti jedinstven na strani. */
  id: string;
  naslov: string;
  /** Link desno od naslova, npr. „Svi projekti“. */
  link?: { href: string; tekst: string };
  children: React.ReactNode;
}

/** Osnovni raspored celog sajta: naslov, pa sadržaj punom širinom ispod njega. */
export default function Odeljak({ id, naslov, link, children }: OdeljakProps) {
  return (
    <section aria-labelledby={id} className="py-8 sm:py-10">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id={id} className="text-2xl tracking-tight sm:text-[1.75rem]">{naslov}</h2>
        {link ? <Link href={link.href} className="veza inline-block py-1">{link.tekst}</Link> : null}
      </div>
      {children}
    </section>
  );
}
