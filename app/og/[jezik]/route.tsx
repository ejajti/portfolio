import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { jezici, type Jezik } from "@/lib/i18n";
import { GRAD } from "@/lib/profil";
import { tekstovi } from "@/lib/tekstovi";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return jezici.map((jezik) => ({ jezik }));
}

/** Slika koja se vidi kad se link podeli: list sa imenom i fotografijom. */
export async function GET(_req: Request, { params }: RouteContext<"/og/[jezik]">) {
  const jezik = (await params).jezik as Jezik;
  const koren = process.cwd();
  const [obican, jak, slika] = await Promise.all([
    readFile(path.join(koren, "assets/Piazzolla-400.ttf")),
    readFile(path.join(koren, "assets/Piazzolla-600.ttf")),
    readFile(path.join(koren, "public/slike/mihajlo-stamenkovic.jpg")),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", gap: 12, padding: 28, background: "#161c1a", fontFamily: "Piazzolla" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#e3e2da", color: "#161c1a", padding: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 600, letterSpacing: -4, lineHeight: 0.95 }}>
            <span>Mihajlo</span>
            <span>Stamenković</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ fontSize: 36, lineHeight: 1.25 }}>{tekstovi[jezik].pocetna.izjava}</span>
            <span style={{ fontSize: 28 }}>{`stamenkovicc.com, ${GRAD[jezik]}`}</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width={420} height={574} src={`data:image/jpeg;base64,${slika.toString("base64")}`} style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Piazzolla", data: obican, weight: 400 },
        { name: "Piazzolla", data: jak, weight: 600 },
      ],
    }
  );
}
