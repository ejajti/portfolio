interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/** Generička kartica sa okvirom, koristi se za oblasti znanja i projekte. */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-border bg-surface p-6 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
