import { Piazzolla } from "next/font/google";

/** Jedan font za ceo sajt. Otvorena licenca (OFL), ima sva naša slova. */
export const piazzolla = Piazzolla({
  variable: "--font-piazzolla",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: "swap",
});
