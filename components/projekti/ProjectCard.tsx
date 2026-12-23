import Card from "@/components/ui/Card";
import type { Project } from "@/lib/projects-data";

interface ProjectCardProps {
  project: Project;
}

/**
 * Kartica jednog projekta. Vizual je dekorativan CSS blok — ember gradijent
 * sa monogramom (prvo slovo naziva projekta) kao fokalnim elementom, umesto
 * praznog placeholder bloka. Pravi naslov i opis nose sav informativni
 * sadržaj, pa je vizual označen kao `aria-hidden`.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  const monogram = project.naziv.charAt(0).toUpperCase();

  return (
    <Card className="flex h-full flex-col">
      <div
        aria-hidden="true"
        className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg border border-border bg-gradient-to-br from-brand-500/15 to-brand-700/5"
      >
        <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-brand-400/20 blur-2xl" />
        <div className="absolute -bottom-8 -left-4 h-20 w-20 rounded-full bg-brand-700/15 blur-2xl" />
        <span className="relative text-4xl font-semibold text-brand/70">
          {monogram}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-foreground">
        {project.naziv}
      </h3>
      <p className="mt-1 text-sm text-foreground/70">{project.kontekst}</p>
      <p className="mt-1 text-sm font-medium text-brand">{project.status}</p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/70">
        {project.opis}
      </p>

      <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Korišćene tehnologije">
        {project.stack.map((tehnologija) => (
          <li
            key={tehnologija}
            className="rounded-full bg-surface border border-border px-3 py-1 text-xs font-medium text-foreground/70"
          >
            {tehnologija}
          </li>
        ))}
      </ul>

      {project.link ? (
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1 rounded-md text-sm font-medium text-brand underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {project.link.tekst}
          <span className="sr-only"> — {project.naziv} (otvara se u novoj kartici)</span>
        </a>
      ) : (
        <p className="mt-4 text-sm text-foreground/70">
          Bez javnog linka.
        </p>
      )}
    </Card>
  );
}
