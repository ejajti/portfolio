/** Veštine i alati kao niz kratkih oznaka. */
export default function Oznake({ stavke }: { stavke: string[] }) {
  if (stavke.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stavke.map((s) => (
        <li key={s} className="oznaka">{s}</li>
      ))}
    </ul>
  );
}
