"use client";

import { useI18n } from "@/components/I18nProvider";
import { LOCALES, type Locale } from "@/lib/i18n/locales";
import { useCallback, useEffect, useId, useRef, useState } from "react";

export function LanguageSwitcher() {
  const { locale, setLocale, messages } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const active = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  const selectLocale = useCallback(
    (code: Locale) => {
      setLocale(code);
      setOpen(false);
    },
    [setLocale],
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed top-5 right-5 z-50">
      <button
        type="button"
        className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/95 px-4 py-3 text-base font-medium text-slate-900 shadow-md backdrop-blur-sm transition hover:bg-white"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-label={messages.ui.languageSelect}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="text-2xl leading-none" aria-hidden>
          {active.flag}
        </span>
        <svg
          className={`h-5 w-5 text-slate-500 transition ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.24 4.5a.75.75 0 0 1-1.08 0l-4.24-4.5a.75.75 0 0 1 .02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open ? (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={messages.ui.languageSelect}
          className="absolute right-0 mt-2.5 min-w-[13.5rem] overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg"
        >
          {LOCALES.map((item) => (
            <li key={item.code} role="option" aria-selected={item.code === locale}>
              <button
                type="button"
                className={`flex w-full items-center gap-3.5 px-5 py-3 text-left text-base transition hover:bg-slate-50 ${
                  item.code === locale ? "bg-slate-50 font-semibold text-slate-900" : "text-slate-700"
                }`}
                aria-label={item.label}
                onClick={() => selectLocale(item.code)}
              >
                <span className="text-2xl leading-none" aria-hidden>
                  {item.flag}
                </span>
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
