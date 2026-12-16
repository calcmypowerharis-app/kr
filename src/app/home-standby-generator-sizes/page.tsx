import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calculator } from "lucide-react";
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/lib/seo/schema";
import { ReadingProgressBar } from "@/components/article/ReadingProgressBar";
import { TableOfContents } from "@/components/article/TableOfContents";
import { MobileArticleNavigator } from "@/components/article/MobileArticleNavigator";
import { TocItem } from "@/components/article/tocData";
import ZoomableArticleImage from "@/components/article/ZoomableArticleImage";
import { ArticleDateByline } from "@/components/article/ArticleDateByline";
import {
  HOUSE_GENERATOR_SIZE_CHART,
  HOUSE_CHART_SPECS,
  buildAppliancesFromSpec,
} from "@/lib/calculators/generator-size-chart";
import {
  calculateGeneratorSize,
  DEFAULT_APPLIANCES,
} from "@/lib/calculators/generator-size";

const PAGE_URL = "https://calcmypower.com/home-standby-generator-sizes";
const PAGE_TITLE = "Home Standby Generator Sizes: 10 kW to 26 kW+";
const PAGE_DESCRIPTION =
  "Compare home standby generator sizes (10 kW to 26 kW air-cooled and 30 kW+ liquid-cooled), NG vs LP ratings, load management, and NEC 702.";
const HERO_IMAGE = "/images/articles/home-standby-generator-sizes-cad.svg";
const HERO_ALT =
  "CAD technical diagram comparing residential backup load tiers from 1,700 W essentials to 22,000 W load-managed whole-house standby and liquid-cooled systems.";

export const metadata: Metadata = {
  title: "Home Standby Generator Sizes: 10 kW to 26 kW+",
  description:
    "Compare home standby generator sizes (10 kW to 26 kW air-cooled and 30 kW+ liquid-cooled), NG vs LP ratings, load management, and NEC 702.",
  alternates: {
    canonical: "https://calcmypower.com/home-standby-generator-sizes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${PAGE_TITLE} | CalcMyPower`,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    publishedTime: "2026-12-15T00:00:00Z",
    modifiedTime: "2026-12-15T00:00:00Z",
    images: [
      {
        url: "https://calcmypower.com/images/articles/home-standby-generator-sizes-cad.svg",
        width: 1200,
        height: 675,
        alt: HERO_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | CalcMyPower`,
    description: PAGE_DESCRIPTION,
    images: [
      "https://calcmypower.com/images/articles/home-standby-generator-sizes-cad.svg",
    ],
  },
};

const STANDBY_BRAND_SPECS = [
  {
    brand: "Generac",
    model: "Guardian 26 kW (G0072900)",
    lpKw: 26.0,
    lpAmps: 108.3,
    ngKw: 22.5,
    ngAmps: 93.8,
    cooling: "Air-cooled",
    sourceLabel: "Generac Spec Sheet",
    sourceUrl: "https://productmanuals.generac.com/api/manualfiles/G0072900/A0002026894/0",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "14RCA",
    lpKw: 14.0,
    lpAmps: 58,
    ngKw: 12.0,
    ngAmps: 50,
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-270",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4270.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "20RCA",
    lpKw: 20.0,
    lpAmps: 83,
    ngKw: 18.0,
    ngAmps: 75,
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-272",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4272.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "26RCA",
    lpKw: 26.0,
    lpAmps: 109,
    ngKw: 24.0,
    ngAmps: 100,
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-315",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4315.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Champion",
    model: "18 kW fleX (201249)",
    lpKw: 18.0,
    lpAmps: 75.0,
    ngKw: 16.2,
    ngAmps: 67.5,
    cooling: "Air-cooled",
    sourceLabel: "Champion Fact Sheet",
    sourceUrl: "https://www.championpowerequipment.com/wp-content/uploads/2025/07/201249-FactSheet.pdf",
    checkedDate: "2026-12-15",
  },
];

function smallestNaturalGasMatch(planningWatts: number) {
  const sorted = [...STANDBY_BRAND_SPECS].sort((a, b) => a.ngKw - b.ngKw);
  return sorted.find((s) => s.ngKw * 1000 >= planningWatts) ?? null;
}

const TOC_ITEMS: TocItem[] = [
  { id: "quick-answer", label: "Quick Answer: Load Tiers & Standby Match" },
  { id: "size-classes", label: "House Load Tiers & Standby Size Match" },
  { id: "air-vs-liquid", label: "Air-Cooled vs. Liquid-Cooled Standby" },
  { id: "brand-ratings", label: "Published Manufacturer Ratings (LP vs. NG)" },
  { id: "load-management", label: "200A Service & Worked Load-Shed Example" },
  { id: "installation-basics", label: "Transfer Switch, Fuel & NFPA 37" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const FAQ_DATA = [
  {
    question: "What are the most common home standby generator sizes?",
    answer:
      "Published air-cooled residential standby models from Generac, Kohler, and Champion span 14 kW to 26 kW on liquid propane, with natural gas ratings from 12.0 kW to 24.0 kW. Homes whose unmanaged loads exceed 24.0 kW step up to liquid-cooled standby models.",
  },
  {
    question: "Can an air-cooled standby generator run a 200-amp house?",
    answer:
      "Yes, when paired with automatic load management modules under NEC 702. A 200-amp service panel does not draw 200 amps continuously. Load shedding drops non-essential heavy 240V circuits such as an electric water heater while central air conditioning starts.",
  },
  {
    question: "Why is a standby generator rated lower on natural gas than propane?",
    answer:
      "Natural gas has lower volumetric energy density than liquid propane vapor, so the same engine produces less peak power on natural gas. For example, Kohler 26RCA is rated 26.0 kW on LP and 24.0 kW on natural gas, while Generac 26 kW is 26.0 kW LP and 22.5 kW NG.",
  },
  {
    question: "What is the difference between air-cooled and liquid-cooled standby generators?",
    answer:
      "Air-cooled standby units rely on fan-cooled enclosures and top out at 22.5 kW to 24.0 kW on natural gas in the cited spec sheets. Liquid-cooled units use a radiator cooling loop to support higher continuous residential or estate loads.",
  },
  {
    question: "Where can a home standby generator be placed near a house?",
    answer:
      "Standby enclosures must follow NFPA 37 and the manufacturer's installation manual for clearances from building walls, operable windows, doors, and fresh-air intakes. Always confirm exact placement distances with your local building inspector.",
  },
  {
    question: "Do I need a permit and transfer switch for a standby generator?",
    answer:
      "Yes. Hardwired home standby generators require a UL-listed automatic transfer switch (ATS) sized to your service or sub-panel, electrical and fuel-gas permits, and installation by licensed electrical and plumbing professionals.",
  },
];

export default function HomeStandbyGeneratorSizesPage() {
  const minimalRow = HOUSE_GENERATOR_SIZE_CHART.find((r) => r.id === "minimal_essentials")!;
  const essentialsPumpRow = HOUSE_GENERATOR_SIZE_CHART.find((r) => r.id === "essentials_well_pump")!;
  const centralAcRow = HOUSE_GENERATOR_SIZE_CHART.find((r) => r.id === "central_ac_managed")!;
  const wholeHouseRow = HOUSE_GENERATOR_SIZE_CHART.find((r) => r.id === "whole_house_managed")!;

  const centralAcMatch = smallestNaturalGasMatch(centralAcRow.planningWatts)!;
  const wholeHouseMatch = smallestNaturalGasMatch(wholeHouseRow.planningWatts)!;

  // Worked un-shed comparison: whole_house_managed + 4,500 W electric water heater running simultaneously
  const wholeHouseSpec = HOUSE_CHART_SPECS.find((s) => s.id === "whole_house_managed")!;
  const waterHeaterDef = DEFAULT_APPLIANCES.find((a) => a.id === "water_heater_electric")!;
  const unshedAppliances = [
    ...buildAppliancesFromSpec(wholeHouseSpec.items),
    {
      id: waterHeaterDef.id,
      name: waterHeaterDef.name,
      category: waterHeaterDef.category,
      quantity: 1,
      runningWatts: waterHeaterDef.defaultRunningWatts,
      startingWatts: waterHeaterDef.defaultStartingWatts,
      isCustom: false,
    },
  ];
  const unshedCalc = calculateGeneratorSize({
    appliances: unshedAppliances,
    powerFactor: 1.0,
  });
  const unshedMatch = smallestNaturalGasMatch(unshedCalc.planningCapacityWatts);

  const articleSchema = generateArticleSchema({
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      "https://calcmypower.com/images/articles/home-standby-generator-sizes-cad.svg",
    ],
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    { name: "Generator Size Calculator", url: "https://calcmypower.com/generator-size-calculator" },
    { name: PAGE_TITLE, url: PAGE_URL },
  ]);

  const faqSchema = generateFaqSchema(FAQ_DATA);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="bg-white border-b border-slate-200 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-blue-700 transition">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/calculators" className="hover:text-blue-700 transition">Calculators</Link>
            <span aria-hidden="true">/</span>
            <Link href="/generator-size-calculator" className="hover:text-blue-700 transition">Generator Size</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium">Home Standby Generator Sizes</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              {PAGE_TITLE}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Match residential load tiers to published air-cooled and liquid-cooled standby generator ratings, natural gas vs. LP derating, and NEC 702 load management.
            </p>
            <ArticleDateByline datePublished="2026-12-15" lastModified="2026-12-15" />
            <p className="text-xs font-medium text-slate-600">
              CalcMyPower is not affiliated with any generator manufacturer.
            </p>
          </div>

          <div className="max-w-4xl">
            <ZoomableArticleImage
              src={HERO_IMAGE}
              alt={HERO_ALT}
              aspectRatio="video"
              objectFit="contain"
              caption="Figure 1: Residential backup load tiers matched against published natural gas standby generator ratings."
            >
              <Image
                src={HERO_IMAGE}
                alt="CAD technical diagram comparing residential backup load tiers from 1,700 W essentials to 22,000 W load-managed whole-house standby and liquid-cooled systems."
                fill
                className="object-contain"
                priority
              />
            </ZoomableArticleImage>
          </div>
        </div>
      </header>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <article id="article-content" className="lg:col-span-8 space-y-10 min-w-0">
            <MobileArticleNavigator items={TOC_ITEMS} />

            <section id="quick-answer" className="space-y-4 scroll-mt-24">
              <div className="p-6 rounded-lg bg-white border border-slate-200 border-l-4 border-l-blue-600 space-y-3">
                <h2 className="text-xl font-bold text-slate-900">
                  Quick Answer: Matching Standby Sizes to House Load Tiers
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  For any load tier, pick the smallest common standby unit whose natural gas rating from its published specification sheet meets or exceeds the tier&apos;s planning watts. Essential-circuit loads span {minimalRow.minWatts.toLocaleString()} to {essentialsPumpRow.maxWatts.toLocaleString()} W, while managed whole-house loads span {centralAcRow.minWatts.toLocaleString()} to {wholeHouseRow.maxWatts.toLocaleString()} W.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  In our published standby table, a {centralAcRow.suggestedClass} load ({Math.round(centralAcRow.planningWatts).toLocaleString()} W planning) fits a {centralAcMatch.brand} {centralAcMatch.model} ({centralAcMatch.ngKw.toFixed(1)} kW NG). A {wholeHouseRow.suggestedClass} load ({Math.round(wholeHouseRow.planningWatts).toLocaleString()} W planning) fits a {wholeHouseMatch.brand} {wholeHouseMatch.model} ({wholeHouseMatch.ngKw.toFixed(1)} kW NG).
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Read our{" "}
                  <Link href="/what-size-generator-do-i-need-for-my-house" className="text-blue-700 font-semibold hover:underline">
                    house generator sizing guide
                  </Link>{" "}
                  or model your exact circuits in the{" "}
                  <Link href="/generator-size-calculator" className="text-blue-700 font-semibold hover:underline">
                    Generator Size Calculator
                  </Link>.
                </p>
              </div>
            </section>

            <section id="size-classes" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                House Load Tiers &amp; Standby Size Match
              </h2>
              <p className="text-slate-700 leading-relaxed">
                The table below is computed with the same formula as our Generator Size Calculator. Each row sums running watts, adds the single largest motor startup surge, and applies a 1.25x planning factor.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Preset Load Scenario</th>
                      <th className="p-3">Running</th>
                      <th className="p-3">Peak Surge</th>
                      <th className="p-3">Planning (1.25x)</th>
                      <th className="p-3">Chart Load Class</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {HOUSE_GENERATOR_SIZE_CHART.map((row) => (
                      <tr key={row.id}>
                        <td className="p-3 font-medium text-slate-900">{row.label}</td>
                        <td className="p-3 font-mono">{row.runningWatts.toLocaleString()} W</td>
                        <td className="p-3 font-mono">{row.startingWatts.toLocaleString()} W</td>
                        <td className="p-3 font-mono">{Math.round(row.planningWatts).toLocaleString()} W</td>
                        <td className="p-3 font-mono font-semibold text-blue-700">{row.suggestedClass}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Essential-circuit presets ({minimalRow.suggestedClass} through {essentialsPumpRow.suggestedClass}) can run on portable generators or an entry-level {STANDBY_BRAND_SPECS[1].lpKw.toFixed(0)} kW standby unit ({STANDBY_BRAND_SPECS[1].ngKw.toFixed(1)} kW NG) wired to a sub-panel transfer switch.
              </p>
            </section>

            <section id="air-vs-liquid" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Air-Cooled vs. Liquid-Cooled Standby Units
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Air-cooled standby generators cover most single-family residential backup tiers. In the published specification sheets below, air-cooled models span {STANDBY_BRAND_SPECS[1].lpKw.toFixed(0)} kW to {STANDBY_BRAND_SPECS[0].lpKw.toFixed(0)} kW on liquid propane, delivering {STANDBY_BRAND_SPECS[1].ngKw.toFixed(1)} kW to {STANDBY_BRAND_SPECS[3].ngKw.toFixed(1)} kW on natural gas.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Liquid-cooled standby generators use a radiator cooling loop and serve larger homes whose connected loads exceed the {STANDBY_BRAND_SPECS[0].ngKw.toFixed(1)} kW to {STANDBY_BRAND_SPECS[3].ngKw.toFixed(1)} kW natural gas ceiling of air-cooled models.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Backup Tier</th>
                      <th className="p-3">Chart Range</th>
                      <th className="p-3">Planning Watts</th>
                      <th className="p-3">Smallest Cited NG Match</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Essentials + Well Pump</td>
                      <td className="p-3 font-mono">{essentialsPumpRow.suggestedClass}</td>
                      <td className="p-3 font-mono">{Math.round(essentialsPumpRow.planningWatts).toLocaleString()} W</td>
                      <td className="p-3">{STANDBY_BRAND_SPECS[1].brand} {STANDBY_BRAND_SPECS[1].model} ({STANDBY_BRAND_SPECS[1].ngKw.toFixed(1)} kW NG)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">3-Ton Central AC (Managed)</td>
                      <td className="p-3 font-mono">{centralAcRow.suggestedClass}</td>
                      <td className="p-3 font-mono">{Math.round(centralAcRow.planningWatts).toLocaleString()} W</td>
                      <td className="p-3">{centralAcMatch.brand} {centralAcMatch.model} ({centralAcMatch.ngKw.toFixed(1)} kW NG)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Whole-House (Managed)</td>
                      <td className="p-3 font-mono">{wholeHouseRow.suggestedClass}</td>
                      <td className="p-3 font-mono">{Math.round(wholeHouseRow.planningWatts).toLocaleString()} W</td>
                      <td className="p-3">{wholeHouseMatch.brand} {wholeHouseMatch.model} ({wholeHouseMatch.ngKw.toFixed(1)} kW NG)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Whole-House (Un-Shed Example)</td>
                      <td className="p-3 font-mono">Above {STANDBY_BRAND_SPECS[3].ngKw.toFixed(1)} kW NG</td>
                      <td className="p-3 font-mono">{Math.round(unshedCalc.planningCapacityWatts).toLocaleString()} W</td>
                      <td className="p-3">{unshedMatch ? `${unshedMatch.brand} ${unshedMatch.model}` : "Liquid-cooled standby tier"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Notice how moving from essential circuits with a well pump to a managed 3-ton central air conditioner raises planning capacity from{" "}
                <strong>{Math.round(essentialsPumpRow.planningWatts).toLocaleString()} W</strong> to{" "}
                <strong>{Math.round(centralAcRow.planningWatts).toLocaleString()} W</strong>. That jump reflects motor locked-rotor surge plus continuous compressor load.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If your goal is keeping refrigerators, lights, Wi-Fi, and a sump or well pump running without backing up central cooling, the smaller air-cooled tier saves fuel and gas-meter upgrade costs. Whole-house tiers become necessary once central HVAC or electric heat is included.
              </p>
            </section>

            <section id="brand-ratings" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Published Manufacturer Ratings: Liquid Propane vs. Natural Gas
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Standby generators are marketed by their maximum Liquid Propane (LP) output. Because natural gas (NG) carries less energy per cubic foot of intake charge, most air-cooled models deliver lower continuous kW on natural gas.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Brand &amp; Model</th>
                      <th className="p-3">LP Rating (240V)</th>
                      <th className="p-3">Natural Gas Rating (240V)</th>
                      <th className="p-3">Spec Sheet (Checked 2026-12-15)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {STANDBY_BRAND_SPECS.map((spec) => (
                      <tr key={spec.model}>
                        <td className="p-3 font-medium text-slate-900">
                          {spec.brand} {spec.model}
                        </td>
                        <td className="p-3 font-mono">
                          {spec.lpKw.toFixed(1)} kW ({spec.lpAmps} A @ 240V)
                        </td>
                        <td className="p-3 font-mono">
                          {spec.ngKw.toFixed(1)} kW ({spec.ngAmps} A @ 240V)
                        </td>
                        <td className="p-3">
                          <a
                            href={spec.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-700 font-medium hover:underline"
                          >
                            {spec.sourceLabel}
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                When sizing for a natural gas hookup, always compare your NEC 220 load against the <strong>Natural Gas column</strong> rather than the headline LP badge number.
              </p>
              <p className="text-slate-700 leading-relaxed">
                For example, {STANDBY_BRAND_SPECS[2].brand}&apos;s {STANDBY_BRAND_SPECS[2].model} carries a {STANDBY_BRAND_SPECS[2].lpKw.toFixed(1)} kW LP nameplate rating ({STANDBY_BRAND_SPECS[2].lpAmps} A at 240V) and drops to {STANDBY_BRAND_SPECS[2].ngKw.toFixed(1)} kW on natural gas ({STANDBY_BRAND_SPECS[2].ngAmps} A at 240V).
              </p>
              <p className="text-slate-700 leading-relaxed">
                That difference matters when a home sits near the top of an air-cooled tier. Checking the natural gas column prevents ordering a unit whose LP rating looks sufficient on paper while its natural gas output falls short during summer air conditioning startups.
              </p>
            </section>

            <section id="load-management" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                200A Service &amp; Worked Load-Shed Example (NEC 702)
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Under National Electrical Code (NEC) Article 702 for optional standby systems, a generator must carry the entire connected load unless automatic energy management equipment sheds lower-priority circuits. Load calculation itself follows NEC Article 220.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A 200-amp main service panel sets the upper ampacity of the automatic transfer switch (200 A), not the required generator wattage. Most 200-amp homes run far fewer amps continuously than the breaker rating.
              </p>
              <p className="text-slate-700 leading-relaxed">
                In a managed whole-house layout, load-shedding relays monitor generator frequency and temporarily pause high-draw resistive appliances such as electric water heaters, dryers, or EV chargers whenever a central air conditioner compressor starts.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Once the compressor settles at its steady running wattage, the load controller restores power to the shed circuits sequentially. This keeps peak starting demand within an air-cooled natural gas generator&apos;s continuous rating without requiring manual breaker toggling.
              </p>
              <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2 text-sm text-slate-700">
                <h3 className="font-bold text-slate-900">
                  Worked Example: Shedding One 4,500 W Water Heater
                </h3>
                <p className="leading-relaxed">
                  With load management shedding the {waterHeaterDef.defaultRunningWatts.toLocaleString()} W electric water heater while the 4-ton central AC starts, our whole-house preset totals{" "}
                  <strong>{wholeHouseRow.runningWatts.toLocaleString()} W running</strong>,{" "}
                  <strong>{wholeHouseRow.startingWatts.toLocaleString()} W peak</strong>, and{" "}
                  <strong>{Math.round(wholeHouseRow.planningWatts).toLocaleString()} W planning</strong>. That fits inside the {wholeHouseMatch.brand} {wholeHouseMatch.model} ({wholeHouseMatch.ngKw.toFixed(1)} kW NG).
                </p>
                <p className="leading-relaxed">
                  Without load shedding, adding the {waterHeaterDef.defaultRunningWatts.toLocaleString()} W water heater raises running load to{" "}
                  <strong>{unshedCalc.totalRunningWatts.toLocaleString()} W</strong>, peak demand to{" "}
                  <strong>{unshedCalc.peakStartingDemand.toLocaleString()} W</strong>, and planning capacity to{" "}
                  <strong>{Math.round(unshedCalc.planningCapacityWatts).toLocaleString()} W</strong>, exceeding every air-cooled natural gas model in our table.
                </p>
                <p className="leading-relaxed">
                  Comparing those two totals shows why NEC 702 energy management is standard practice on 200-amp homes. Shedding a single resistive heater often avoids stepping up to a larger liquid-cooled unit and a higher-capacity gas meter.
                </p>
              </div>
            </section>

            <section id="installation-basics" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Transfer Switch, Fuel Pressure &amp; NFPA 37 Basics
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Every permanent standby generator connects through a UL-listed Automatic Transfer Switch (ATS). Whole-house systems use a service-entrance-rated ATS upstream of the main panel, while essential-circuit setups often use a smaller sub-panel ATS.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A service-entrance ATS must match your utility main breaker ampacity, such as 100 A or 200 A on single-panel homes, or twin 200 A switches on a 400 A split service. Inside the switch, utility and generator contactors are interlocked so they cannot backfeed utility lines.
              </p>
              <p className="text-slate-700 leading-relaxed">
                An essential-circuit sub-panel ATS moves only selected critical branch circuits onto dedicated backup breakers. That keeps a smaller air-cooled standby unit isolated from central air conditioning or electric water heating during an outage.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Placement must follow NFPA 37 and the manufacturer&apos;s installation manual for distances from building walls, operable windows, doors, and fresh-air intakes so exhaust cannot enter living spaces.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Check your local municipal noise ordinance, property-line setbacks, and concrete or composite pad specifications before pouring a base. Keep airflow clearances unobstructed around the intake and exhaust louvers so the enclosure does not recirculate hot exhaust air during multi-day summer outages.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Fuel supply pressure and volume are equally critical. Kohler&apos;s 26RCA sheet (G4-315) specifies{" "}
                <strong>3.5 to 11 inches water column</strong> for natural gas and{" "}
                <strong>7 to 11 inches water column</strong> for LP, while Champion&apos;s 18 kW fleX sheet (201249) lists{" "}
                <strong>292.6 cubic feet per hour (ft3/hr)</strong> of natural gas at full load.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Have your gas utility or licensed plumber verify meter capacity, pipe diameter, and cold-weather LP tank vaporization before ordering equipment. After installation, automated exercise modes keep the unit ready, such as Kohler&apos;s{" "}
                <strong>90-second Eco-Exercise</strong> or{" "}
                <strong>20-minute exercise</strong> options listed in G4-315.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If your outage plan focuses on essential circuits rather than whole-home automation, compare permanent standby units against portable options in our{" "}
                <Link href="/generator-fuel-consumption-calculator" className="text-blue-700 font-medium hover:underline">
                  Generator Fuel Consumption Calculator
                </Link>{" "}
                or estimate total runtime current with our{" "}
                <Link href="/amps-to-watts-calculator" className="text-blue-700 font-medium hover:underline">
                  Amps to Watts Calculator
                </Link>{" "}
                and{" "}
                <Link href="/watts-to-amps-calculator" className="text-blue-700 font-medium hover:underline">
                  Watts to Amps Calculator
                </Link>.
              </p>
            </section>

            <section id="cta-calculator" className="scroll-mt-24">
              <div className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    Calculate Your Home&apos;s Standby Wattage
                  </h3>
                  <p className="text-sm text-slate-600">
                    Select your HVAC, well pump, kitchen, and essential circuits or compare your whole-house plan.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/generator-size-calculator"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Open Generator Size Calculator</span>
                  </Link>
                  <Link
                    href="/what-size-generator-do-i-need-for-my-house"
                    className="inline-flex items-center justify-center px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-semibold text-sm transition"
                  >
                    <span>House Sizing Guide</span>
                  </Link>
                </div>
              </div>
            </section>

            <section id="faq" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {FAQ_DATA.map((item, idx) => (
                  <details
                    key={idx}
                    className="group rounded-lg border border-slate-200 bg-white p-4 open:border-blue-300"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base">
                      <span>{item.question}</span>
                      <span className="text-slate-500 transition-transform group-open:rotate-180">
                        &#9662;
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section id="sources-disclaimer" className="p-5 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-600 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm">Sources &amp; Safety Disclaimer</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>National Electrical Code (NFPA 70), Article 702 (Optional Standby Systems) and Article 220 (Branch-Circuit, Feeder, and Service Load Calculations).</li>
                <li>NFPA 37, Standard for the Installation and Use of Stationary Combustion Engines and Gas Turbines.</li>
                <li>Published manufacturer specification sheets from Generac (G0072900), Kohler/Rehlko (G4-270, G4-272, G4-315), and Champion Power Equipment (201249 Fact Sheet), reviewed 2026-12-15.</li>
              </ul>
              <p>
                Disclaimer: CalcMyPower is not affiliated with any generator manufacturer. This guide is for preliminary educational planning only. Always have a licensed electrician perform an NEC 220 load calculation and verify gas-line sizing, permits, and NFPA 37 clearances before purchasing or installing standby equipment.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block lg:col-span-4">
            <TableOfContents items={TOC_ITEMS} cluster="generators" />
          </aside>
        </div>
      </div>
    </div>
  );
}
