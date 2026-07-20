import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectsGrid from "@/components/projekti/ProjectsGrid";
import { projects } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Projekti",
  description: "Pregled svih projekata i primera rada.",
};

export default function ProjektiPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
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
