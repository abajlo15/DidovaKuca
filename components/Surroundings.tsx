"use client";

import { useI18n } from "@/components/I18nProvider";
import type { SurroundingsGroup } from "@/data/surroundings";

function GroupIcon({ type }: { type: SurroundingsGroup["icon"] }) {
  const className = "h-5 w-5 shrink-0 text-slate-700";

  switch (type) {
    case "attractions":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2 9 9 2 10l5.5 4.5L6 22l6-4 6 4-1.5-7.5L22 10l-7-1-3-7z" />
        </svg>
      );
    case "restaurant":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 3v10a2 2 0 1 0 4 0V3H8zm8 0v18h2V3h-2z" />
        </svg>
      );
    case "beach":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M2 20h20v2H2v-2zm2-6h16l-2 4H6l-2-4zm2-6h12l-2 4H8l-2-4z" />
        </svg>
      );
    case "transport":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 16c0 1.1.9 2 2 2h1v2h2v-2h6v2h2v-2h1c1.1 0 2-.9 2-2V7H4v9zm2.5-7h11l.5 4h-12l.5-4zM6 7h12v2H6V7z" />
        </svg>
      );
    case "airport":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
      );
    default:
      return null;
  }
}

function SurroundingsGroupBlock({ group }: { group: SurroundingsGroup }) {
  return (
    <article className="border-b border-slate-100 pb-6 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2">
        <GroupIcon type={group.icon} />
        <h3 className="text-base font-semibold text-slate-900">{group.title}</h3>
      </div>
      <ul className="mt-3 space-y-2.5">
        {group.items.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-4 text-sm">
            <span className="text-slate-800">{item.name}</span>
            <span className="shrink-0 text-slate-500">{item.distance}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

type SurroundingsProps = {
  mapsUrl?: string;
};

export function Surroundings({ mapsUrl }: SurroundingsProps) {
  const { messages } = useI18n();
  const { columns, disclaimer } = messages.surroundings;

  return (
    <div className="space-y-6">
      {mapsUrl ? (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-semibold text-blue-700 hover:underline"
        >
          {messages.ui.showMap}
        </a>
      ) : null}

      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex} className="space-y-6">
            {column.map((group) => (
              <SurroundingsGroupBlock key={group.title} group={group} />
            ))}
          </div>
        ))}
      </div>

      <p className="text-xs leading-5 text-slate-500">{disclaimer}</p>
    </div>
  );
}
