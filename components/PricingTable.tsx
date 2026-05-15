"use client";

import { useI18n } from "@/components/I18nProvider";
import type { PriceRangeMessage } from "@/messages/types";

type PricingTableProps = {
  ranges: PriceRangeMessage[];
  inquiryMailto: string;
};

export function PricingTable({ ranges, inquiryMailto }: PricingTableProps) {
  const { messages } = useI18n();
  const { ui } = messages;
  const peakPrice = Math.max(...ranges.map((r) => r.pricePerNight));
  const lowPrice = Math.min(...ranges.map((r) => r.pricePerNight));
  const seasonYear = new Date().getFullYear();
  const seasonNote = ui.pricingSeasonNote
    .replace("{year}", String(seasonYear))
    .replace("{peak}", String(peakPrice));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-xl text-sm leading-6 text-slate-600">{ui.pricingIntro}</p>
        <div className="rounded-2xl bg-slate-900 px-5 py-3 text-white">
          <p className="text-xs uppercase tracking-wide text-slate-400">{ui.pricingFrom}</p>
          <p className="text-2xl font-bold">
            {lowPrice} €
            <span className="text-sm font-normal text-slate-300">{ui.pricingPerNight}</span>
          </p>
        </div>
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-slate-200 md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-5 py-3.5 font-semibold text-slate-900">{ui.pricingSeason}</th>
              <th className="px-5 py-3.5 font-semibold text-slate-900">{ui.pricingPeriod}</th>
              <th className="px-5 py-3.5 text-right font-semibold text-slate-900">{ui.pricingPricePerNight}</th>
            </tr>
          </thead>
          <tbody>
            {ranges.map((range) => (
              <tr
                key={range.period}
                className={`border-b border-slate-100 last:border-b-0 ${
                  range.highlight ? "bg-amber-50/80" : "bg-white"
                }`}
              >
                <td className="px-5 py-4 font-medium text-slate-900">
                  {range.label}
                  {range.highlight ? (
                    <span className="ml-2 rounded-full bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-900">
                      {ui.pricingHighlightBadge}
                    </span>
                  ) : null}
                </td>
                <td className="px-5 py-4 text-slate-700">{range.period}</td>
                <td className="px-5 py-4 text-right">
                  <span className="text-lg font-bold text-slate-900">{range.pricePerNight} €</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {ranges.map((range) => (
          <article
            key={range.period}
            className={`rounded-xl border p-4 ${
              range.highlight
                ? "border-amber-300 bg-amber-50 ring-1 ring-amber-200"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{range.label}</p>
                <p className="mt-1 text-sm text-slate-600">{range.period}</p>
              </div>
              <p className="text-xl font-bold text-slate-900">{range.pricePerNight} €</p>
            </div>
            {range.highlight ? (
              <p className="mt-2 text-xs font-medium text-amber-800">{ui.pricingMostPopularPeriod}</p>
            ) : null}
          </article>
        ))}
      </div>

      <p className="text-xs text-slate-500">{seasonNote}</p>

      <a
        href={inquiryMailto}
        className="inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        {ui.pricingInquiry}
      </a>
    </div>
  );
}
