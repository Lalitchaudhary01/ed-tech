import Image from "next/image";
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
    <Image
      src={light ? "/logo-light.png" : "/logo.png"}
      alt={`${site.name}, ${site.descriptor}`}
      width={541}
      height={132}
      priority
      className="h-9 w-auto"
    />
  );
}
