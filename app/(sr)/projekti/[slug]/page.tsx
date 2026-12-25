import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjekatStrana from "@/components/strane/ProjekatStrana";
import { putanjaProjekta } from "@/lib/i18n";
import { projects, projekatPoSlugu } from "@/lib/projects-data";
import { metapodaci } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug.sr }));
}

export async function generateMetadata({ params }: PageProps<"/projekti/[slug]">): Promise<Metadata> {
  const projekat = projekatPoSlugu("sr", (await params).slug);
  if (!projekat) notFound();
  return metapodaci({
    jezik: "sr",
    naslov: projekat.naziv.sr,
    opis: projekat.kratko.sr,
    putanja: putanjaProjekta(projekat.slug),
  });
}

export default async function Page({ params }: PageProps<"/projekti/[slug]">) {
  const projekat = projekatPoSlugu("sr", (await params).slug);
  if (!projekat) notFound();
  return <ProjekatStrana projekat={projekat} jezik="sr" />;
}
