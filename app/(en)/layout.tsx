import type { Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import { font } from "@/lib/fontovi";
import { osobaJsonLd } from "@/lib/seo";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <JsonLd podaci={osobaJsonLd("en")} />
        {children}
      </body>
    </html>
  );
}
