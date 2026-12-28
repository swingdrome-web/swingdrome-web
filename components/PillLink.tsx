type PillLinkProps = {
  href: string;
  ariaLabel: string;
  children: React.ReactNode;
  variant: "primary" | "instagram";
  className?: string;
};

// Shared by every pill: shape, colors, icon spacing, focus ring and reduced motion
const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full border-3 border-paper font-extrabold text-ink transition-[translate,box-shadow] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-paper motion-reduce:transition-none motion-reduce:hover:translate-none motion-reduce:active:translate-none";

// What differs between pills, written as full class names so Tailwind finds them
const variants = {
  primary:
    "min-h-14 px-7.5 text-lg shadow-[4px_4px_0_var(--color-paper)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-paper)] active:translate-x-0.75 active:translate-y-0.75 active:shadow-[1px_1px_0_var(--color-paper)]",
  instagram: "min-h-13 px-5.5 text-[1.0625rem] hover:-translate-y-0.5",
};

export default function PillLink({
  href,
  ariaLabel,
  children,
  variant,
  className = "",
}: PillLinkProps) {
  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
