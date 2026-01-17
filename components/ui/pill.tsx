import { cn } from "@/lib/utils";
import Link from "next/link";

interface PillProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: "default" | "accent";
}

export function Pill({ children, href, className, variant = "default" }: PillProps) {
  const pillClasses = cn(
    "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
    {
      "bg-brand-surface-alt text-brand-text-muted hover:bg-brand-border": variant === "default",
      "bg-brand-accent-soft text-brand-accent hover:bg-brand-accent hover:text-brand-text-primary":
        variant === "accent",
    },
    className
  );

  if (href) {
    return (
      <Link href={href} className={pillClasses}>
        {children}
      </Link>
    );
  }

  return <span className={pillClasses}>{children}</span>;
}
