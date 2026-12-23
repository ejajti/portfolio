import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ProjectsGrid from "@/components/projekti/ProjectsGrid";
import { projects } from "@/lib/projects-data";

/** Istaknuti projekti na početnoj strani, po jedan iz svake oblasti. */
export default function FeaturedProjects() {
  const istaknutiProjekti = projects.filter((p) => p.istaknut);

  return (
    <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Šta sam radio"
        title="Izdvojeni projekti"
        description="Po jedan primer aplikacije, automatizacije i sajta. Radili smo ih kolega i ja, u studiju ejajti."
      />

      <div className="mt-8">
        <ProjectsGrid projects={istaknutiProjekti} />
      </div>

      <div className="mt-8">
        <Button href="/projekti" variant="link">
          {`Pogledajte svih ${projects.length} projekata`}
        </Button>
      </div>
    </section>
  );
}
