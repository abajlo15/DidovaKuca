"use client";

import { HeroHighlightChip, type HeroHighlight } from "@/components/HeroHighlightChip";
import { useI18n } from "@/components/I18nProvider";

type HeroSectionProps = {
  brandName: string;
  locationLine: string;
  tagline: string;
  highlights: HeroHighlight[];
  inquiryMailto: string;
  phoneHref: string;
};

export function HeroSection({
  brandName,
  locationLine,
  tagline,
  highlights,
  inquiryMailto,
  phoneHref,
}: HeroSectionProps) {
  const { messages } = useI18n();
  const { ui } = messages;

  return (
    <section className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-900/10">
      <div className="relative flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 p-8 md:p-10 lg:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl"
        />
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden />
            {locationLine}
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {brandName}
          </h1>
          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-slate-300 md:text-lg">
            {tagline.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {highlights.map((item) => (
              <HeroHighlightChip key={`${item.icon}-${item.label}`} icon={item.icon} label={item.label} />
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            href={inquiryMailto}
          >
            {ui.sendInquiry}
          </a>
          <a
            className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            href={phoneHref}
          >
            {ui.callUs}
          </a>
        </div>
      </div>
    </section>
  );
}
