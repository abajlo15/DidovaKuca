"use client";

import { useI18n } from "@/components/I18nProvider";
import type { HouseRule, HouseRuleIcon } from "@/data/houseRules";

function RuleIcon({ type }: { type: HouseRuleIcon }) {
  const className = "h-6 w-6 shrink-0 text-slate-500";

  switch (type) {
    case "checkin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
        </svg>
      );
    case "checkout":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M14 7l5 5-5 5M19 12H7" />
        </svg>
      );
    case "info":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
        </svg>
      );
    case "children":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M16 4c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2zM8 4c0-1.1-.9-2-2-2S4 2.9 4 4s.9 2 2 2 2-.9 2-2zm8 6c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm-8 0c1.1 0 2-.9 2-2H6c0 1.1.9 2 2 2zm12 8v-2h-2v2h-2v-6H6v6H4v-2H2v2h20z" />
        </svg>
      );
    case "age":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm-7 9v-2a7 7 0 0 1 14 0v2H5z" />
        </svg>
      );
    case "smoking":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18 12H2M22 12h-2M7 12v4a2 2 0 0 0 2 2h2M13 8V6a2 2 0 0 0-2-2h-2" />
          <path d="m2 2 20 20" />
        </svg>
      );
    case "party":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M5 3v18l4-2 4 2 4-2 4 2V3l-4 2-4-2-4 2L5 3z" />
        </svg>
      );
    case "pets":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm8 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 15a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 20a3 3 0 0 0 3-3H9a3 3 0 0 0 3 3z" />
        </svg>
      );
    default:
      return null;
  }
}

function CotIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-slate-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M2 17h20v2H2v-2zm2-4h16l-1-4H5l-1 4zm1-6h14v2H5V7z" />
    </svg>
  );
}

function ChildrenRuleContent() {
  const { messages } = useI18n();
  const c = messages.houseRules.children;

  return (
    <div className="space-y-5 text-base leading-7 text-slate-700">
      <div>
        <p className="font-semibold text-slate-900">{c.stayTitle}</p>
        <p className="mt-2">{c.stayText1}</p>
        <p className="mt-2">{c.stayText2}</p>
      </div>
      <div>
        <p className="font-semibold text-slate-900">{c.bedsTitle}</p>
        <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-base font-semibold text-slate-900">
            {c.ageRange}
          </div>
          <div className="flex items-center justify-between gap-4 px-4 py-3.5">
            <span className="flex items-center gap-2.5 text-slate-700">
              <CotIcon />
              {c.cotLabel}
            </span>
            <span className="font-semibold text-green-700">{c.cotFree}</span>
          </div>
        </div>
        <p className="mt-3">{c.bedsNote1}</p>
        <p className="mt-2">{c.bedsNote2}</p>
        <p className="mt-2">{c.bedsNote3}</p>
      </div>
    </div>
  );
}

function SimpleRuleContent({ rule }: { rule: Extract<HouseRule, { type: "simple" }> }) {
  return (
    <div className="text-base leading-7 text-slate-700">
      <p className="font-medium text-slate-900">
        {rule.main}
        {rule.link ? (
          <a href={rule.link.href} className="font-medium text-blue-700 hover:underline">
            {rule.link.text}
          </a>
        ) : null}
        {rule.mainSuffix ?? null}
      </p>
      {rule.note ? <p className="mt-2 text-slate-600">{rule.note}</p> : null}
    </div>
  );
}

function HouseRuleRow({ rule }: { rule: HouseRule }) {
  return (
    <div className="grid gap-4 border-b border-slate-200 py-7 last:border-b-0 md:grid-cols-[minmax(160px,28%)_1fr] md:gap-10">
      <div className="flex items-start gap-3">
        <RuleIcon type={rule.icon} />
        <p className="text-base font-semibold text-slate-900">{rule.label}</p>
      </div>
      <div>
        {rule.type === "children" ? <ChildrenRuleContent /> : <SimpleRuleContent rule={rule} />}
      </div>
    </div>
  );
}

export function HouseRules() {
  const { messages } = useI18n();

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white px-5 md:px-7">
      {messages.houseRules.rules.map((rule) => (
        <HouseRuleRow key={rule.id} rule={rule} />
      ))}
    </div>
  );
}
