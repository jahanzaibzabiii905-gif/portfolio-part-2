import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  icon?: ReactNode;
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  icon,
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 font-body text-sm font-medium transition-all duration-300 focus-visible:outline-none";

  const styles = {
    primary:
      "bg-stack-gradient text-ink hover:shadow-[0_0_30px_rgba(0,217,192,0.35)] hover:-translate-y-0.5",
    secondary:
      "border border-white/15 text-mist hover:border-teal/60 hover:text-teal hover:-translate-y-0.5",
  };

  const classes = cn(base, styles[variant], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
