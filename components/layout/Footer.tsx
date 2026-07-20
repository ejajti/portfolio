import Link from "next/link";
import { navLinks } from "./nav-links";

/** Podnožje sajta sa linkovima i copyright napomenom. */
export default function Footer() {
  const godina = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-foreground/70 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {godina} Ime Prezime. Sva prava zadržana.</p>

        <nav aria-label="Navigacija u podnožju">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
