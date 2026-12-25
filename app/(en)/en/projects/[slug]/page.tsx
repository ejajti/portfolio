import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjekatStrana from "@/components/strane/ProjekatStrana";
import { putanjaProjekta } from "@/lib/i18n";
import { projects, projekatPoSlugu } from "@/lib/projects-data";
import { metapodaci } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug.en }));
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">): Promise<Metadata> {
  const projekat = projekatPoSlugu("en", (await params).slug);
  if (!projekat) notFound();
  return metapodaci({
    jezik: "en",
    naslov: projekat.naziv.en,
    opis: projekat.kratko.en,
    putanja: putanjaProjekta(projekat.slug),
  });
}

export default async function Page({ params }: PageProps<"/en/projects/[slug]">) {
  const projekat = projekatPoSlugu("en", (await params).slug);
  if (!projekat) notFound();
  return <ProjekatStrana projekat={projekat} jezik="en" />;
}
