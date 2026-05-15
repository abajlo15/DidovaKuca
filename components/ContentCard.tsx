import type { ReactNode } from "react";

const variantStyles = {
  primary:
    "rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-10",
  secondary:
    "rounded-2xl bg-slate-50/80 p-6 ring-1 ring-slate-200 md:p-8",
  accent:
    "rounded-2xl border-l-4 border-slate-800 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm ring-1 ring-slate-200 md:p-8",
} as const;

type ContentCardProps = {
  title: string;
  variant?: keyof typeof variantStyles;
  heading?: "h2" | "h3";
  children: ReactNode;
};

export function ContentCard({
  title,
  variant = "primary",
  heading = "h2",
  children,
}: ContentCardProps) {
  const Heading = heading;

  return (
    <article className={variantStyles[variant]}>
      <Heading
        className={
          heading === "h2"
            ? "text-2xl font-semibold tracking-tight text-slate-900"
            : "text-lg font-semibold text-slate-900"
        }
      >
        {title}
      </Heading>
      <div className="mt-5 text-base leading-8 text-slate-700 md:text-[1.0625rem] md:leading-8">
        {children}
      </div>
    </article>
  );
}
