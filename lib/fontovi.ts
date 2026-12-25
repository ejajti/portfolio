import { Instrument_Sans } from "next/font/google";

/** Jedan font za ceo sajt. Otvorena licenca (OFL), ima sva naša slova. */
export const font = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
