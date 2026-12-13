export interface TocItem {
  id: string;
  label: string;
}

export const TOC_ITEMS: TocItem[] = [
  { id: "generator-size-chart", label: "Generator Size Chart" },
  { id: "running-vs-starting-watts", label: "Running Watts vs. Starting Watts" },
  { id: "how-to-calculate-generator-size", label: "How to Calculate Generator Size" },
  { id: "worked-example", label: "Example: Essential Loads" },
  { id: "square-footage", label: "Sizing by Square Footage" },
  { id: "portable-vs-standby", label: "Portable vs. Standby Systems" },
  { id: "service-amp-sizing", label: "200A & 400A Service Sizing" },
  { id: "sizing-mistakes", label: "Common Sizing Mistakes" },
  { id: "calculator", label: "Interactive Sizing Calculator" },
  { id: "safety", label: "Carbon Monoxide & Safety" },
  { id: "faq", label: "Frequently Asked Questions" },
];
