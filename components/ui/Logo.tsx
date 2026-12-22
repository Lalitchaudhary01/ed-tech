import { site } from "@/lib/site";

export function Mark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#173B5B" />
      <path
        d="M16 24.5V8M16 8l-6.5 6.5M16 8l6.5 6.5"
        stroke="#4FCB9F"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={32} className={light ? "ring-1 ring-white/20 rounded-[9px]" : undefined} />
      <span className={`font-serif text-[23px] font-semibold leading-none tracking-[-0.02em] ${light ? "text-white" : "text-navy"}`}>
        {site.name}
      </span>
    </span>
  );
}
