import type { HeroHighlight, HeroHighlightIcon } from "@/components/HeroHighlightChip";

const highlightOrder: HeroHighlightIcon[] = [
  "entireProperty",
  "size",
  "kitchen",
  "garden",
  "washingMachine",
  "wifi",
  "terrace",
  "parking",
  "ac",
  "bathroom",
];

export function buildHeroHighlights(labels: Record<HeroHighlightIcon, string>): HeroHighlight[] {
  return highlightOrder.map((icon) => ({ icon, label: labels[icon] }));
}
