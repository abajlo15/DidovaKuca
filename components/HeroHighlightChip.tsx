export type HeroHighlightIcon =
  | "entireProperty"
  | "size"
  | "kitchen"
  | "garden"
  | "washingMachine"
  | "wifi"
  | "terrace"
  | "parking"
  | "ac"
  | "bathroom";

export type HeroHighlight = {
  icon: HeroHighlightIcon;
  label: string;
};

function HighlightIcon({ type }: { type: HeroHighlightIcon }) {
  const className = "h-5 w-5 shrink-0 text-slate-800";

  switch (type) {
    case "entireProperty":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M4 11V6a1 1 0 0 1 1-1h4l1-2h4l1 2h4a1 1 0 0 1 1 1v5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 20h12v-3H6v3z" strokeLinejoin="round" />
          <path d="M9 14h1M14 14h1M11 14h2" strokeLinecap="round" />
        </svg>
      );
    case "size":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="7" y="9" width="10" height="8" rx="1" />
        </svg>
      );
    case "kitchen":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <rect x="8" y="7" width="8" height="5" rx="0.5" />
          <path d="M9 15h6M9 18h4" strokeLinecap="round" />
        </svg>
      );
    case "garden":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 21V11" strokeLinecap="round" />
          <path d="M12 11c-2-3-5-3-5-6a3 3 0 0 1 5 2 3 3 0 0 1 5-2c0 3-3 3-5 6z" strokeLinejoin="round" />
        </svg>
      );
    case "washingMachine":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <circle cx="12" cy="13" r="4" />
          <path d="M8 6h2M14 6h2" strokeLinecap="round" />
        </svg>
      );
    case "wifi":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M5 9.5a11 11 0 0 1 14 0M8 13a7 7 0 0 1 8 0M11 16.5a3 3 0 0 1 2 0M12 20h.01" strokeLinecap="round" />
        </svg>
      );
    case "terrace":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M5 19h14M7 19V9l5-4 5 4v10" strokeLinejoin="round" />
          <path d="M12 5v3" strokeLinecap="round" />
          <path d="M9 8h6" strokeLinecap="round" />
        </svg>
      );
    case "parking":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8h2.5a2.5 2.5 0 0 1 0 5H10V8z" strokeLinejoin="round" />
        </svg>
      );
    case "ac":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 3v18M8.5 6.5l7 7M15.5 6.5l-7 7M6.5 12h11M8.5 17.5l7-7M15.5 17.5l-7-7" strokeLinecap="round" />
        </svg>
      );
    case "bathroom":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <circle cx="12" cy="6" r="2" />
          <path d="M12 8v3M9 20h6M10 14h4l1 6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 11h8" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function HeroHighlightChip({ icon, label }: HeroHighlight) {
  return (
    <li className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-sm">
      <HighlightIcon type={icon} />
      <span>{label}</span>
    </li>
  );
}
