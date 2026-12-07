import { site } from "@/lib/site";

/** School crest. Replace with an <Image> of the real logo when available. */
export function Crest({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crest-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#0b1f4b" />
        </linearGradient>
      </defs>
      <path d="M24 2 45 9v18c0 14-9.5 22.5-21 27C12.5 49.5 3 41 3 27V9L24 2Z" fill="url(#crest-g)" stroke="#e0b341" strokeWidth="2.5" />
      <path d="M13 22h22M13 22l11-6 11 6" stroke="#f2c94c" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <text x="24" y="41" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="14" fill="#fff">
        OC
      </text>
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Crest />
      <span className="leading-tight">
        <span className={`block font-display text-lg font-semibold tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
          {site.name}
        </span>
        <span className={`block text-[0.68rem] font-semibold uppercase tracking-[0.18em] ${light ? "text-gold-300" : "text-gold-600"}`}>
          Ilupeju-Ekiti
        </span>
      </span>
    </span>
  );
}
