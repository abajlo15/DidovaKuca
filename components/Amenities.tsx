"use client";

import { useI18n } from "@/components/I18nProvider";
import type { AmenityCategory, PopularAmenity } from "@/data/amenities";

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden
    >
      <path d="M6.173 13.924 1.086 8.837l1.414-1.414 3.673 3.673 7.364-7.364 1.414 1.414-8.778 8.778z" />
    </svg>
  );
}

function CategoryIcon({ type }: { type: AmenityCategory["icon"] | PopularAmenity["icon"] }) {
  const className = "h-5 w-5 shrink-0 text-slate-700";

  switch (type) {
    case "parking":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6 3h8a6 6 0 0 1 0 12H10v6H6V3zm4 8h4a2 2 0 0 0 0-4h-4v4z" />
        </svg>
      );
    case "wifi":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-4-3a6 6 0 0 1 8 0l1.4 1.4a8 8 0 0 0-10.8 0L8 15zm-4-3a10 10 0 0 1 16 0l1.4 1.4A12 12 0 0 0 2.6 13.4 12 12 0 0 0 4 12z" />
        </svg>
      );
    case "family":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M16 4c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2zM8 4c0-1.1-.9-2-2-2S4 2.9 4 4s.9 2 2 2 2-.9 2-2zm8 6c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm-8 0c1.1 0 2-.9 2-2H6c0 1.1.9 2 2 2zm12 8v-2h-2v2h-2v-6H6v6H4v-2H2v2h20z" />
        </svg>
      );
    case "nosmoke":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M2 2 22 22M12 12V4h4v8h-4zm0 8h8v2H4v-2h8z" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      );
    case "terrace":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 10h16v2H4v-2zm2 4h12v6H6v-6zm2 2v2h8v-2H8zM2 20h20v2H2v-2z" />
        </svg>
      );
    case "garden":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 22c-4-3-8-7-8-12a4 4 0 0 1 8 0 4 4 0 0 1 8 0c0 5-4 9-8 12z" />
        </svg>
      );
    case "ac":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2v20M4 6l16 12M20 6 4 18" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      );
    case "star":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="m12 2 3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7l3-7z" />
        </svg>
      );
    case "kitchen":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 3h16v2H4V3zm0 6h10v12H4V9zm12 0h4v6h-4V9zm0 8h4v4h-4v-4z" />
        </svg>
      );
    case "bed":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M7 5a3 3 0 0 1 6 0v2h5v12H2V7h5V5zm3-1a1 1 0 0 0-1 1v2h2V5a1 1 0 0 0-1-1zM4 9v4h16V9H4zm0 6v4h16v-4H4z" />
        </svg>
      );
    case "bath":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M7 3h10v4a5 5 0 0 1-5 5 5 5 0 0 1-5-5V3zm2 2v2a3 3 0 0 0 6 0V5H9zm-5 8h16v2H4v-2zm1 4h14v2H5v-2z" />
        </svg>
      );
    case "living":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 10h16v8H4v-8zm2 2v4h12v-4H6zM2 20h20v2H2v-2z" />
        </svg>
      );
    case "tv":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 5h16v12H4V5zm2 2v8h12V7H6zm-2 12h20v2H4v-2z" />
        </svg>
      );
    case "room":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v6H7v-6z" />
        </svg>
      );
    case "access":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 3 2 12h3v9h6v-6h2v6h6v-9h3L12 3z" />
        </svg>
      );
    case "outdoor":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2C8 7 4 9 4 14a8 8 0 0 0 16 0c0-5-4-7-8-12z" />
        </svg>
      );
    case "wellness":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 14h16v4H4v-4zm2-4h12l-2 4H8l-2-4z" />
        </svg>
      );
    case "food":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 3v10a2 2 0 1 0 4 0V3H8zm8 0v18h2V3h-2z" />
        </svg>
      );
    case "view":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 5c-5 0-9 4-9 7s4 7 9 7 9-4 9-7-4-7-9-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
        </svg>
      );
    case "reception":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-7 9v-2a7 7 0 0 1 14 0v2H5z" />
        </svg>
      );
    case "misc":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
        </svg>
      );
    case "safe":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6 2h12v4H6V2zm0 6h12v14H6V8zm4 4v6h4v-6h-4z" />
        </svg>
      );
    case "lang":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 2.1A8 8 0 0 0 5 11H3.1a8 8 0 0 1 7.9-6.9zM3.1 13H5a8 8 0 0 0 6 6.9A8 8 0 0 1 3.1 13zm9.9 6.9A8 8 0 0 0 19 13h1.9a8 8 0 0 1-7.9 6.9zM19 11a8 8 0 0 0-6-6.9A8 8 0 0 1 20.9 11H19z" />
        </svg>
      );
    default:
      return null;
  }
}

function AmenityCategoryBlock({ category }: { category: AmenityCategory }) {
  return (
    <div className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2">
        <CategoryIcon type={category.icon} />
        <h3 className="text-base font-semibold text-slate-900">{category.title}</h3>
      </div>
      {category.intro ? (
        <p className="mt-3 text-sm leading-6 text-slate-600">{category.intro}</p>
      ) : null}
      {category.items.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {category.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Amenities() {
  const { messages } = useI18n();
  const { popular, columns } = messages.amenities;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-base font-semibold text-slate-900">{messages.ui.amenitiesPopular}</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {popular.map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-sm text-slate-800">
              <span className="text-green-600">
                <CategoryIcon type={item.icon} />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="space-y-6">
            {column.map((category) => (
              <AmenityCategoryBlock key={category.title} category={category} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
