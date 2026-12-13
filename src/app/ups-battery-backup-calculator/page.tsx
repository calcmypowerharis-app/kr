import { Metadata } from "next";
import { UpsCalculator } from "@/components/calculators/UpsCalculator";
import {
  generateWebApplicationSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "UPS Battery Backup Runtime Calculator",
  description:
    "Calculate UPS backup runtime in hours. Free calculator for routers, CPAP and PCs - true runtime after inverter loss and battery DoD.",
  path: "/ups-battery-backup-calculator",
  ogTitle: "UPS Battery Backup Runtime Calculator | CalcMyPower",
  ogDescription:
    "Calculate UPS backup runtime in hours. Free calculator for routers, CPAP and PCs - true runtime after inverter loss and battery DoD.",
});

export default function UpsCalculatorPage() {
  const webAppSchema = generateWebApplicationSchema({
    name: "UPS Battery Backup Run-Time Calculator",
    description:
      "Calculate UPS battery backup runtime hours from appliance wattage and battery capacity. Estimate backup duration for WiFi routers, CPAPs, and home office PCs.",
    url: "https://calcmypower.com/ups-battery-backup-calculator",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    {
      name: "UPS Battery Backup Run-Time Calculator",
      url: "https://calcmypower.com/ups-battery-backup-calculator",
    },
  ]);

  const faqSchema = generateFaqSchema([
    {
      question: "How many hours will a 100Ah battery run an uninterruptible power supply (UPS)?",
      answer:
        "A 12V 100Ah LiFePO4 battery (1,200 Wh) at 85% DoD and 90% inverter efficiency gives 918 usable Wh, or about 9.1 hours at 100W. A lead-acid battery of the same size at 50% DoD and 85% efficiency gives 510 Wh, or about 5.1 hours.",
    },
    {
      question: "What size inverter do I need for my UPS backup?",
      answer:
        "A practical margin is 25% above your continuous load, so a 400W load calls for at least a 500W continuous-rated inverter. NEC applies a similar 125% factor to continuous circuit loads, but UPS sizing also depends on the manufacturer's continuous rating, VA rating, and startup surges.",
    },
    {
      question: "Why does my lead-acid UPS battery die faster than the calculator says?",
      answer:
        "Peukert's effect: lead-acid batteries lose effective capacity at high discharge rates, so a heavy load that drains the battery in under 2 hours can run noticeably shorter than the calculation. Age and cold also reduce capacity.",
    },
    {
      question: "Can I replace standard UPS lead-acid batteries with LiFePO4 batteries?",
      answer:
        "Sometimes. The UPS charger must be compatible with LiFePO4 (typically around 13.8V float for a 12V battery), and the battery's BMS must support the maximum discharge current. Check the UPS and battery manufacturers' documentation first.",
    },
  ]);

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <UpsCalculator />
    </>
  );
}
