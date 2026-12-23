import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectsGrid from "@/components/projekti/ProjectsGrid";
import { oblasti, projects } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Projekti",
  description:
    "Svi projekti Mihajla Stamenkovića u studiju ejajti: poslovne aplikacije, automatizacija i sajtovi za firme iz Srbije i Crne Gore.",
  alternates: {
    canonical: "/projekti",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Početna",
      item: "https://stamenkovicc.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Projekti",
      item: "https://stamenkovicc.com/projekti",
    },
  ],
};

export default function ProjektiPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SectionHeading
        as="h1"
        title="Projekti"
        description="Sve što smo kolega i ja radili u studiju ejajti. Interne sisteme opisujemo bez imena klijenta."
      />

      {oblasti.map(({ id, naslov }) => (
        <section key={id} aria-labelledby={`oblast-${id}`} className="mt-12">
          <h2 id={`oblast-${id}`} className="text-xl font-semibold text-foreground">
            {naslov}
          </h2>
          <div className="mt-6">
            <ProjectsGrid projects={projects.filter((p) => p.oblast === id)} />
          </div>
        </section>
      ))}
    </div>
  );
}
