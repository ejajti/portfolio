import type { Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import { piazzolla } from "@/lib/fontovi";
import { osobaJsonLd } from "@/lib/seo";
import "../globals.css";

export const viewport: Viewport = { themeColor: "#161c1a", colorScheme: "dark" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr" className={piazzolla.variable}>
      <body>
        <JsonLd podaci={osobaJsonLd("sr")} />
        {children}
      </body>
    </html>
  );
}
