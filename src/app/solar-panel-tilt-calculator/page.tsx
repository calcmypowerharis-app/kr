import { Metadata } from "next";
import { SolarPanelTiltCalculator } from "@/components/calculators/SolarPanelTiltCalculator";
import { SOLAR_PANEL_TILT_FAQS } from "@/lib/calculators/solar-panel-tilt";
import {
  generateWebApplicationSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Solar Panel Angle Calculator",
  description:
    "Use this Solar Panel Angle Calculator to find the best tilt angle for your latitude and roof pitch. Includes seasonal angles and compass azimuth.",
  path: "/solar-panel-tilt-calculator",
  ogDescription:
    "Use this Solar Panel Angle Calculator to find the best tilt angle for your latitude and roof pitch. Includes seasonal angles and compass azimuth.",
});

export default function SolarPanelTiltPage() {
  const webAppSchema = generateWebApplicationSchema({
    name: "Solar Panel Angle Calculator",
    description:
      "Use this Solar Panel Angle Calculator to find the best tilt angle for your latitude and roof pitch. Includes seasonal angles and compass azimuth.",
    url: "https://calcmypower.com/solar-panel-tilt-calculator",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    {
      name: "Solar Panel Angle Calculator",
      url: "https://calcmypower.com/solar-panel-tilt-calculator",
    },
  ]);

  const faqSchema = generateFaqSchema(SOLAR_PANEL_TILT_FAQS);

  return (
    <>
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

      <SolarPanelTiltCalculator />
    </>
  );
}
