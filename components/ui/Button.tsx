import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "ghost-light";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  gold:
    "bg-gradient-to-br from-gold-light to-gold text-navy hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(169,131,79,0.55)]",
  outline:
    "border border-line-strong text-navy bg-transparent hover:bg-navy hover:text-white hover:border-navy",
  "ghost-light":
    "border border-white/30 text-[#F6F4EF] bg-white/[0.04] hover:bg-white/10 hover:border-white/55",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  md: "px-6 py-3 text-[13.5px]",
  lg: "px-9 py-[18px] text-[14.5px]",
};

export default function Button({
  href,
  children,
  variant = "gold",
  size = "md",
  className = "",
  external = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2.5 rounded font-bold tracking-wide whitespace-nowrap transition-all duration-300 ease-signature ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
