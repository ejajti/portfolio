export interface NavLink {
  href: string;
  label: string;
}

/** Deljena lista linkova navigacije — koristi je Header (desktop) i MobileNav. */
export const navLinks: NavLink[] = [
  { href: "/", label: "Početna" },
  { href: "/o-meni", label: "O meni" },
  { href: "/projekti", label: "Projekti" },
  { href: "/kontakt", label: "Kontakt" },
];
