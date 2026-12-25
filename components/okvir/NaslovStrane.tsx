interface NaslovStraneProps {
  naslov: string;
  children: React.ReactNode;
}

/** Naslov podstrane sa uvodnom rečenicom. */
export default function NaslovStrane({ naslov, children }: NaslovStraneProps) {
  return (
    <div className="max-w-[42rem] py-12 sm:py-16">
      <h1 className="text-3xl tracking-tight sm:text-4xl">{naslov}</h1>
      <div className="mt-4 text-lg text-tiho">{children}</div>
    </div>
  );
}
