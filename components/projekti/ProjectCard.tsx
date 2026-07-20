import Card from "@/components/ui/Card";
import type { Project } from "@/lib/projects-data";

interface ProjectCardProps {
  project: Project;
}

/**
 * Kartica jednog projekta. Vizual je dekorativan CSS blok sa opisnim
 * tekstom (umesto slike bez pravog sadržaja) — pravi naslov i opis nose
 * sav informativni sadržaj, pa je vizual označen kao `aria-hidden`.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <div
        aria-hidden="true"
        className="flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-blue-500/5 text-center text-xs font-medium text-foreground/50"
      >
        {project.vizualOpis}
      </div>

      <h3 className="mt-4 text-lg font-semibold text-foreground">
        {project.naziv}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">
        {project.opis}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Korišćene tehnologije">
        {project.stack.map((tehnologija) => (
          <li
            key={tehnologija}
            className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/70"
          >
            {tehnologija}
          </li>
        ))}
      </ul>

      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1 rounded-md text-sm font-medium text-blue-600 underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400"
        >
          Pogledajte projekat
          <span className="sr-only"> — {project.naziv} (otvara se u novoj kartici)</span>
        </a>
      ) : (
        <p className="mt-4 text-sm text-foreground/50">
          Primer projekta — link uskoro.
        </p>
      )}
    </Card>
  );
}
