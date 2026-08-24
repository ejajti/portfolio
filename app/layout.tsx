import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stamenkovicc.com"),
  title: {
    default: "Mihajlo Stamenković — Junior Full-Stack Developer",
    template: "%s — Mihajlo Stamenković",
  },
  description:
    "Mihajlo Stamenković, junior full-stack developer iz Beograda. Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija.",
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: "Mihajlo Stamenković",
    url: "https://stamenkovicc.com",
    title: "Mihajlo Stamenković — Junior Full-Stack Developer",
    description:
      "Mihajlo Stamenković, junior full-stack developer iz Beograda. Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mihajlo Stamenković — Junior Full-Stack Developer",
    description:
      "Mihajlo Stamenković, junior full-stack developer iz Beograda. Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mihajlo Stamenković",
  jobTitle: "Junior Full-Stack Developer",
  description:
    "Mihajlo Stamenković, junior full-stack developer iz Beograda. Izrada web sajtova i aplikacija u React-u i Next.js-u, automatizacija poslovnih procesa i održavanje postojećih aplikacija.",
  url: "https://stamenkovicc.com",
  email: "mailto:mihajlo@stamenkovicc.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beograd",
    addressCountry: "RS",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Fakultet organizacionih nauka, Univerzitet u Beogradu",
  },
  knowsAbout: [
    "TypeScript",
    "JavaScript (ES6+)",
    "Java",
    "Python",
    "SQL",
    "HTML5 / CSS3",
    "React 19 / Next.js (App Router)",
    "React Router",
    "Tailwind CSS",
    "Framer Motion",
    "PWA / Service Workers",
    "Java EE",
    "Node.js",
    "PostgreSQL",
    "IndexedDB (Dexie)",
    "REST API",
    "Git / GitHub Actions",
    "Vite",
    "Maven / Gradle",
    "ESLint",
    "Claude Code",
    "Vercel / Netlify",
  ],
  sameAs: [
    "https://github.com/mihajloStamenkovic",
    "https://linkedin.com/in/mihajlo-stamenkovic",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
