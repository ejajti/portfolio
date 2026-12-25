import type { Jezik } from "@/lib/i18n";
import { tekstovi } from "@/lib/tekstovi";

/** Kratko o meni kao osobi: ono što u CV ne staje. */
export default function KoSam({ jezik }: { jezik: Jezik }) {
  return (
    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
      {tekstovi[jezik].koSam.map(({ naslov, tekst }) => (
        <li key={naslov}>
          <h3>{naslov}</h3>
          <p className="mt-1 text-tiho">{tekst}</p>
        </li>
      ))}
    </ul>
  );
}
