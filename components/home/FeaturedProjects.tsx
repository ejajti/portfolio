import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProjectsGrid from "@/components/projekti/ProjectsGrid";
import { projects } from "@/lib/projects-data";

/** Istaknuti projekti na početnoj strani (prve 3 stavke iz projects-data). */
export default function FeaturedProjects() {
  const istaknutiProjekti = projects.slice(0, 3);

  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Portfolio"
        title="Neki od projekata na kojima sam radio"
        description="Tri projekta koja pokazuju kako pristupam razvoju — od produkcionog sajta koji donosi rezervacije, preko automatizacije koja štedi vreme, do offline-first aplikacije."
      />

      <div className="mt-8">
        <ProjectsGrid projects={istaknutiProjekti} />
      </div>

      <div className="mt-8">
        <Button href="/projekti" variant="link">
          Pogledajte sve projekte
        </Button>
      </div>
    </section>
  );
}
