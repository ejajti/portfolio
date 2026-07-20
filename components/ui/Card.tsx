interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/** Generička kartica sa okvirom, koristi se za usluge i projekte. */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
