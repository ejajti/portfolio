import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { jezici, type Jezik } from "@/lib/i18n";
import { IME } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return jezici.map((jezik) => ({ jezik }));
}

/** Slika koja se vidi kad se link podeli: ime, jedna rečenica i mali portret. */
export async function GET(_req: Request, { params }: RouteContext<"/og/[jezik]">) {
  const jezik = (await params).jezik as Jezik;
  const koren = process.cwd();
  const [obican, jak, slika] = await Promise.all([
    readFile(path.join(koren, "assets/InstrumentSans-400.ttf")),
    readFile(path.join(koren, "assets/InstrumentSans-600.ttf")),
    readFile(path.join(koren, "public/slike/portret.jpg")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#fff", color: "#17201d", fontFamily: "Instrument Sans" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" width={150} height={150} src={`data:image/jpeg;base64,${slika.toString("base64")}`} style={{ borderRadius: 75 }} />
          <span style={{ fontSize: 68, fontWeight: 600, letterSpacing: -1.5 }}>{IME}</span>
        </div>
        <span style={{ fontSize: 38, lineHeight: 1.45, color: "#5a6561" }}>{tekstovi[jezik].pocetna.opis}</span>
        <span style={{ fontSize: 30, color: "#1d6a54" }}>stamenkovicc.com</span>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Sans", data: obican, weight: 400 },
        { name: "Instrument Sans", data: jak, weight: 600 },
      ],
    }
  );
}
