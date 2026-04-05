interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "violet" | "muted";
  className?: string;
}

export default function Badge({
  children,
  variant = "muted",
  className = "",
}: BadgeProps) {
  const variants = {
    accent: "bg-cyan-500/10 text-accent border border-cyan-500/30 hover:bg-cyan-500/20",
    violet: "bg-violet-500/10 text-violet-400 border border-violet-500/30 hover:bg-violet-500/20",
    muted: "bg-zinc-800 text-muted border border-border",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors duration-150 ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
