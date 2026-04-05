import { type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export default function Card({ children, className = "", glass = false }: CardProps) {
  const base =
    "rounded-xl border border-border p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-cyan-500/5";

  const surface = glass
    ? "glass"
    : "bg-surface";

  return (
    <div className={`${base} ${surface} ${className}`}>
      {children}
    </div>
  );
}
