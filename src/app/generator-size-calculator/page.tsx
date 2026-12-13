import { Metadata } from "next";
import { GeneratorSizeCalculator } from "@/components/calculators/GeneratorSizeCalculator";
import { GeneratorSizingGuideAndChartsSection } from "@/components/content/GeneratorSizingGuideAndChartsSection";
import {
  generateWebApplicationSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { GENERATOR_SIZE_FAQS } from "@/lib/calculators/generator-size";

export const metadata: Metadata = buildPageMetadata({
  title: "Generator Size Calculator: Running Watts",
  description:
    "Size a backup generator in minutes. Free calculator - fridge, furnace and sump pump need 1,965W running, 3,465W peak. Worked example inside.",
  path: "/generator-size-calculator",
  ogDescription:
    "Size a backup generator in minutes. Free calculator - fridge, furnace and sump pump need 1,965W running, 3,465W peak. Worked example inside.",
});

export default function GeneratorSizePage() {
  const webAppSchema = generateWebApplicationSchema({
    name: "Generator Size Calculator",
    description:
      "Free online electrical calculator to compute generator capacity based on continuous appliance running watts, single largest motor starting surge, and planning headroom.",
    url: "https://calcmypower.com/generator-size-calculator",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    {
      name: "Generator Size Calculator",
      url: "https://calcmypower.com/generator-size-calculator",
    },
  ]);

  const faqSchema = generateFaqSchema(GENERATOR_SIZE_FAQS);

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

      <GeneratorSizeCalculator />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <GeneratorSizingGuideAndChartsSection />
      </div>
    </>
  );
}
