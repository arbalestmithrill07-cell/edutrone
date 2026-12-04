import Link from "next/link";
import { cn } from "@/lib/utils";
import { brand } from "@/config/brand";

/** GraduationCap mark inside a rounded square, drawn as inline SVG. */
export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="9" fill="var(--brand-primary)" />
      <path d="M16 8.5 4.5 13.5 16 18.5l11.5-5L16 8.5Z" fill="#fff" />
      <path
        d="M9 15.8v4.4c0 1.6 3.1 3.3 7 3.3s7-1.7 7-3.3v-4.4l-7 3.1-7-3.1Z"
        fill="#fff"
        fillOpacity=".85"
      />
      <path d="M26.2 14v6" stroke="var(--brand-accent)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="26.2" cy="21.2" r="1.6" fill="var(--brand-accent)" />
    </svg>
  );
}

export function Logo({ className, href = "/", size = 32 }: { className?: string; href?: string | null; size?: number }) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      <span className="font-heading text-xl font-semibold tracking-tight">
        {brand.nameParts.lead}
        <span className="text-primary-text">{brand.nameParts.highlight}</span>
      </span>
    </span>
  );
  if (!href) return content;
  return (
    <Link href={href} aria-label={`${brand.name} home`} className="rounded-lg">
      {content}
    </Link>
  );
}

export function PoweredByEvotrone({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-muted",
        className,
      )}
    >
      <span className="size-2 rounded-full bg-evotrone" aria-hidden />
      Powered by <span className="font-semibold text-foreground">Evotrone</span>
    </span>
  );
}
