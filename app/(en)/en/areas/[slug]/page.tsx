import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OblastStrana from "@/components/strane/OblastStrana";
import { putanjaOblasti } from "@/lib/i18n";
import { oblasti, oblastPoSlugu } from "@/lib/oblasti";
import { metapodaci } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return oblasti.map((o) => ({ slug: o.slug.en }));
}

export async function generateMetadata({ params }: PageProps<"/en/areas/[slug]">): Promise<Metadata> {
  const oblast = oblastPoSlugu("en", (await params).slug);
  if (!oblast) notFound();
  return metapodaci({
    jezik: "en",
    naslov: oblast.naziv.en,
    opis: oblast.kratko.en,
    putanja: putanjaOblasti(oblast.slug),
  });
}

export default async function Page({ params }: PageProps<"/en/areas/[slug]">) {
  const oblast = oblastPoSlugu("en", (await params).slug);
  if (!oblast) notFound();
  return <OblastStrana oblast={oblast} jezik="en" />;
}
