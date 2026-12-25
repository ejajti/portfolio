import type { Metadata } from "next";
import { rute, type Jezik, type Tekst } from "./i18n";
import {
  BASE_URL,
  EMAIL,
  GITHUB_URL,
  IME,
  LINKEDIN_URL,
  OBLASTI_ZNANJA,
  OPIS,
  STUDIO_URL,
  obrazovanje,
} from "./profil";

interface Ulaz {
  jezik: Jezik;
  /** Bez naslova: početna strana. */
  naslov?: string;
  opis: string;
  putanja: Tekst;
}

/** Metapodaci sa canonical i hreflang adresama za obe verzije strane. */
export function metapodaci({ jezik, naslov, opis, putanja }: Ulaz): Metadata {
  const title = naslov ? `${naslov} | ${IME}` : `${IME} | Portfolio`;
  return {
    metadataBase: new URL(BASE_URL),
    title,
    description: opis,
    alternates: {
      canonical: putanja[jezik],
      languages: { sr: putanja.sr, en: putanja.en, "x-default": putanja.sr },
    },
    openGraph: {
      type: "website",
      locale: jezik === "sr" ? "sr_RS" : "en_US",
      siteName: IME,
      url: putanja[jezik],
      title,
      description: opis,
      images: [{ url: `/og/${jezik}`, width: 1200, height: 630, alt: IME }],
    },
    twitter: { card: "summary_large_image", title, description: opis, images: [`/og/${jezik}`] },
  };
}

export function osobaJsonLd(jezik: Jezik) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: IME,
    description: OPIS[jezik],
    url: BASE_URL,
    image: `${BASE_URL}/slike/mihajlo-stamenkovic.jpg`,
    email: `mailto:${EMAIL}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: jezik === "sr" ? "Beograd" : "Belgrade",
      addressCountry: "RS",
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: obrazovanje.skola[jezik] },
    knowsAbout: OBLASTI_ZNANJA[jezik],
    knowsLanguage: ["sr", "en"],
    worksFor: { "@type": "Organization", name: "ejajti", url: STUDIO_URL, sameAs: [GITHUB_URL] },
    sameAs: [LINKEDIN_URL],
  };
}

export function sajtJsonLd(jezik: Jezik) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: IME,
    url: `${BASE_URL}${rute.pocetna[jezik]}`,
    inLanguage: jezik === "sr" ? "sr-RS" : "en",
  };
}

export function putanjaJsonLd(stavke: { naziv: string; putanja: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: stavke.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.naziv,
      item: `${BASE_URL}${s.putanja}`,
    })),
  };
}
