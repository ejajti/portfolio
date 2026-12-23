import { ImageResponse } from "next/og";
import { NASLOV, PODNASLOV } from "@/lib/profil";

export const alt = `Mihajlo Stamenković — ${NASLOV}`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          padding: "80px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "72px",
            height: "8px",
            borderRadius: "4px",
            backgroundColor: "#c2410c",
            marginBottom: "40px",
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            color: "#1c1917",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          Mihajlo Stamenković
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "28px",
            fontSize: 36,
            fontWeight: 500,
            color: "#c2410c",
          }}
        >
          {PODNASLOV}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "16px",
            fontSize: 28,
            fontWeight: 400,
            color: "#78716c",
          }}
        >
          Beograd, Srbija
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "80px",
            display: "flex",
            width: "180px",
            height: "180px",
            borderRadius: "9999px",
            backgroundColor: "#fb923c",
            opacity: 0.15,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
