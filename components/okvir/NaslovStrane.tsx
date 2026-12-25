interface NaslovStraneProps {
  naslov: string;
  children: React.ReactNode;
}

/** Naslov podstrane sa uvodnom rečenicom. */
export default function NaslovStrane({ naslov, children }: NaslovStraneProps) {
  return (
    <div className="max-w-[44rem] pt-12 pb-8 sm:pt-16 sm:pb-10">
      <h1 className="text-3xl tracking-tight sm:text-[2.75rem] sm:leading-[1.1]">{naslov}</h1>
      <div className="mt-4 text-lg sm:text-xl sm:leading-normal">{children}</div>
    </div>
  );
}
