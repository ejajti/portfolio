import Link from "next/link";
import MobileNav from "./MobileNav";
import { navLinks } from "./nav-links";

/** Zaglavlje sajta: naziv/logo + navigacija (desktop lista + MobileNav za mobilne). */
export default function Header() {
  return (
    <header className="relative border-b border-foreground/10 bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* PLACEHOLDER: zameniti stvarnim imenom / logotipom. */}
        <Link
          href="/"
          className="rounded-md text-lg font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Ime Prezime
          <span className="sr-only"> — početna strana</span>
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden sm:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
