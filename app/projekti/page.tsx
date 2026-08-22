import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectsGrid from "@/components/projekti/ProjectsGrid";
import { projects } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Projekti",
  description:
    "Projekti Mihajla Stamenkovića: sajt za prevoz putnika, desktop automatizacija evidencije radnog vremena i PWA za praćenje treninga. React, Next.js, Python.",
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
        description="Primeri rada koji pokazuju različite tipove problema koje rešavam — od kontakt formi do internih alata."
      />

      <div className="mt-10">
        <ProjectsGrid projects={projects} />
      </div>
    </div>
  );
}
