import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OblastStrana from "@/components/strane/OblastStrana";
import { putanjaOblasti } from "@/lib/i18n";
import { oblasti, oblastPoSlugu } from "@/lib/oblasti";
import { metapodaci } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return oblasti.map((o) => ({ slug: o.slug.sr }));
}

export async function generateMetadata({ params }: PageProps<"/oblasti/[slug]">): Promise<Metadata> {
  const oblast = oblastPoSlugu("sr", (await params).slug);
  if (!oblast) notFound();
  return metapodaci({
    jezik: "sr",
    naslov: oblast.naziv.sr,
    opis: oblast.kratko.sr,
    putanja: putanjaOblasti(oblast.slug),
  });
}

export default async function Page({ params }: PageProps<"/oblasti/[slug]">) {
  const oblast = oblastPoSlugu("sr", (await params).slug);
  if (!oblast) notFound();
  return <OblastStrana oblast={oblast} jezik="sr" />;
}
