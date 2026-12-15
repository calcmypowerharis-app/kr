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
import { HOUSE_GENERATOR_SIZE_CHART } from "@/lib/calculators/generator-size-chart";

const PAGE_URL = "https://calcmypower.com/home-standby-generator-sizes";
const PAGE_TITLE = "Home Standby Generator Sizes: 10 kW to 26 kW+";
const PAGE_DESCRIPTION =
  "Compare home standby generator sizes (10 kW to 26 kW air-cooled and 30 kW+ liquid-cooled), NG vs LP ratings, load management, and NEC 702.";
const HERO_IMAGE = "/images/articles/home-standby-generator-sizes-cad.svg";
const HERO_ALT =
  "CAD technical diagram comparing air-cooled 10 kW to 26 kW and liquid-cooled 30 kW+ home standby generator sizes, fuel derating, and automatic transfer switch load management.";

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
        url: `https://calcmypower.com${HERO_IMAGE}`,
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
    lpRating: "26.0 kW (108.3 A @ 240V)",
    ngRating: "22.5 kW (93.8 A @ 240V)",
    cooling: "Air-cooled",
    sourceLabel: "Generac Spec Sheet",
    sourceUrl: "https://productmanuals.generac.com/api/manualfiles/G0072900/A0002026894/0",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "14RCA",
    lpRating: "14.0 kW (58 A @ 240V)",
    ngRating: "12.0 kW (50 A @ 240V)",
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-270",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4270.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "20RCA",
    lpRating: "20.0 kW (83 A @ 240V)",
    ngRating: "18.0 kW (75 A @ 240V)",
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-272",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4272.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Kohler (Rehlko)",
    model: "26RCA",
    lpRating: "26.0 kW (109 A @ 240V)",
    ngRating: "24.0 kW (100 A @ 240V)",
    cooling: "Air-cooled",
    sourceLabel: "Kohler G4-315",
    sourceUrl: "https://techcomm.rehlko.com/techcomm/pdf/g4315.pdf",
    checkedDate: "2026-12-15",
  },
  {
    brand: "Champion",
    model: "18 kW fleX (201249)",
    lpRating: "18.0 kW (75.0 A @ 240V)",
    ngRating: "16.2 kW (67.5 A @ 240V)",
    cooling: "Air-cooled",
    sourceLabel: "Champion Fact Sheet",
    sourceUrl: "https://www.championpowerequipment.com/wp-content/uploads/2025/07/201249-FactSheet.pdf",
    checkedDate: "2026-12-15",
  },
];

const TOC_ITEMS: TocItem[] = [
  { id: "quick-answer", label: "Quick Answer: Common Standby Sizes" },
  { id: "size-classes", label: "Standby Size Classes & Preset Loads" },
  { id: "air-vs-liquid", label: "Air-Cooled (10-26 kW) vs. Liquid-Cooled" },
  { id: "brand-ratings", label: "Published Manufacturer Ratings (LP vs. NG)" },
  { id: "load-management", label: "200A Service & Load Management (NEC 702)" },
  { id: "installation-basics", label: "Transfer Switch, Permits & NFPA 37" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const FAQ_DATA = [
  {
    question: "What are the most common home standby generator sizes?",
    answer:
      "Residential air-cooled standby generators typically range from 10 kW to 26 kW, with 14 kW, 18 kW, 20 kW, 22 kW, and 26 kW as the most common tiers. Larger homes with multiple central air conditioners or unmanaged electric heat step up to 30 kW and larger liquid-cooled units.",
  },
  {
    question: "Can a 20 kW or 22 kW generator run a 200-amp house?",
    answer:
      "Yes, when paired with automatic load management modules under NEC 702. A 200-amp service panel does not draw 200 amps continuously. Load shedding pauses high-draw non-essential circuits such as electric water heaters or EV chargers while central air conditioning starts.",
  },
  {
    question: "Why is a standby generator rated lower on natural gas than propane?",
    answer:
      "Natural gas has lower volumetric energy density than liquid propane vapor, so the same engine displacement produces less peak horsepower on natural gas. For example, a 26 kW LP unit may deliver 22.5 kW to 24.0 kW on natural gas depending on the manufacturer.",
  },
  {
    question: "What is the difference between air-cooled and liquid-cooled standby generators?",
    answer:
      "Air-cooled standby units (10 kW to 26 kW) run at 3,600 RPM using a fan-cooled twin-cylinder engine in a compact enclosure. Liquid-cooled models (typically 30 kW and up) use radiator cooling and 1,800 RPM engines for heavier continuous loads.",
  },
  {
    question: "How close to a house can a standby generator be installed?",
    answer:
      "NFPA 37 and manufacturer UL listings allow many residential enclosures as close as 18 inches from a combustible wall, provided they maintain 5 feet of clearance from operable windows, doors, and fresh-air vents. Always confirm local building codes.",
  },
  {
    question: "Do I need a permit and transfer switch for a standby generator?",
    answer:
      "Yes. Hardwired home standby generators require an automatic transfer switch (ATS) sized to your service or sub-panel, electrical and fuel-gas permits, and installation by licensed electrical and plumbing professionals.",
  },
  {
    question: "Do I need to upgrade my natural gas meter for a 22 kW or 26 kW standby generator?",
    answer:
      "Often yes. Many older homes have 250 CFH natural gas meters that cannot supply both a 22 kW to 26 kW generator at full load and existing gas furnaces or water heaters. Your gas utility or plumber checks total BTU demand before installation.",
  },
];

export default function HomeStandbyGeneratorSizesPage() {
  const centralAcRow = HOUSE_GENERATOR_SIZE_CHART.find(
    (r) => r.id === "central_ac_managed"
  )!;
  const wholeHouseRow = HOUSE_GENERATOR_SIZE_CHART.find(
    (r) => r.id === "whole_house_managed"
  )!;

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
              Compare standard residential standby size classes from 10 kW to 26 kW air-cooled and 30 kW+ liquid-cooled units, including natural gas vs. LP ratings and NEC 702 load management.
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
              caption="Figure 1: Residential standby generator tiers from 10 kW essential-circuit backup to 30 kW+ liquid-cooled systems."
            >
              <Image
                src={HERO_IMAGE}
                alt="CAD technical diagram comparing air-cooled 10 kW to 26 kW and liquid-cooled 30 kW+ home standby generator sizes, fuel derating, and automatic transfer switch load management."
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
                  Quick Answer: Standard Home Standby Size Classes
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  Residential air-cooled standby generators span from <strong>10 kW to 26 kW</strong> (on liquid propane). Units from 10 kW to 14 kW cover essential circuits, 14 kW to 18 kW handle a single 3-ton central AC with load management, and 20 kW to 26 kW cover managed whole-house backup.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Homes with 400-amp service, multiple central HVAC systems, or unmanaged electric heat require <strong>30 kW and larger liquid-cooled</strong> units. For step-by-step load math, read our{" "}
                  <Link href="/what-size-generator-do-i-need-for-my-house" className="text-blue-700 font-semibold hover:underline">
                    house generator sizing guide
                  </Link>{" "}
                  or model your own circuits in the{" "}
                  <Link href="/generator-size-calculator" className="text-blue-700 font-semibold hover:underline">
                    Generator Size Calculator
                  </Link>.
                </p>
              </div>
            </section>

            <section id="size-classes" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Standby Size Classes &amp; Preset Load Benchmarks
              </h2>
              <p className="text-slate-700 leading-relaxed">
                The table below uses CalcMyPower&apos;s verified preset engine (`calculateGeneratorSize`) to connect real appliance loads to standby and portable generator classes. Notice how central AC startup surge drives planning demand upward.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Preset Load Scenario</th>
                      <th className="p-3">Running</th>
                      <th className="p-3">Peak Surge</th>
                      <th className="p-3">Planning (1.25x)</th>
                      <th className="p-3">Generator Class</th>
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
                Under our managed central-AC preset, planning demand is{" "}
                <strong>{Math.round(centralAcRow.planningWatts).toLocaleString()} W</strong>, fitting the{" "}
                <strong>{centralAcRow.suggestedClass}</strong> tier. With a 4-ton AC, well pump, and kitchen circuits (water heater shed), planning demand is{" "}
                <strong>{Math.round(wholeHouseRow.planningWatts).toLocaleString()} W</strong>, fitting the{" "}
                <strong>{wholeHouseRow.suggestedClass}</strong> tier.
              </p>
            </section>

            <section id="air-vs-liquid" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Air-Cooled (10 to 26 kW) vs. Liquid-Cooled (30 kW+)
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Air-cooled standby generators cover most single-family homes from 10 kW to 26 kW. They use twin-cylinder engines turning at 3,600 RPM, require no radiator coolant checks, and fit inside a roughly 4-foot-long aluminum enclosure.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Liquid-cooled standby generators begin around 30 kW and extend above 60 kW for residential estates. They use automotive-style radiator cooling and often operate at 1,800 RPM for quieter sustained heavy-load output.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Jumping from air-cooled to liquid-cooled increases pad footprint, gas-meter capacity requirements, and transfer-switch hardware complexity. Many 200-amp homes avoid that jump by using smart load management on a 20 kW to 26 kW air-cooled unit.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Operating speed also shapes acoustic comfort and service intervals. Air-cooled 3,600 RPM engines are compact and cost-effective for occasional residential outages, while 1,800 RPM liquid-cooled engines run cooler under multi-day continuous loads in hot climates.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Standby Architecture</th>
                      <th className="p-3">Typical Output Range</th>
                      <th className="p-3">Engine Speed &amp; Cooling</th>
                      <th className="p-3">Best-Fit Home Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Essential-Circuit Air-Cooled</td>
                      <td className="p-3 font-mono">10 to 14 kW</td>
                      <td className="p-3">3,600 RPM air-cooled V-twin</td>
                      <td className="p-3">Fridge, furnace, well pump, sump, lights via sub-panel ATS</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Single-HVAC Air-Cooled</td>
                      <td className="p-3 font-mono">14 to 18 kW</td>
                      <td className="p-3">3,600 RPM air-cooled V-twin</td>
                      <td className="p-3">Essential circuits plus one 3-ton central AC (managed)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Whole-House Managed Air-Cooled</td>
                      <td className="p-3 font-mono">20 to 26 kW</td>
                      <td className="p-3">3,600 RPM air-cooled V-twin</td>
                      <td className="p-3">200A panel with 4-ton AC, well pump, and load shedding</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-slate-900">Estate / Commercial Liquid-Cooled</td>
                      <td className="p-3 font-mono">30 kW and up</td>
                      <td className="p-3">1,800 RPM radiator liquid-cooled</td>
                      <td className="p-3">400A service, dual HVAC, or unmanaged heavy electric loads</td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                        <td className="p-3 font-mono">{spec.lpRating}</td>
                        <td className="p-3 font-mono">{spec.ngRating}</td>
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
                Fuel supply volume also scales sharply with kW. A 22 kW to 26 kW standby generator can demand over 300 cubic feet per hour of natural gas at full load, which often exceeds older residential 250 CFH gas meters.
              </p>
              <p className="text-slate-700 leading-relaxed">
                For liquid propane (LP) installations, cold winter weather reduces tank vaporization rates. Larger generators often require 500-gallon or twin 120-gallon ASME tanks so propane pressure stays steady when outdoor temperatures drop below freezing.
              </p>
            </section>

            <section id="load-management" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                How Load Management Fits a 200A Service Under NEC 702
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Under National Electrical Code (NEC) Article 702 for optional standby systems, a generator must carry the entire connected load unless automatic energy management equipment sheds lower-priority circuits. Load calculation itself follows NEC Article 220.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A 200-amp main service panel sets the upper ampacity of the automatic transfer switch (200 A), not the required generator wattage. Most 200-amp homes run far fewer amps continuously than the breaker rating.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Load-shedding modules monitor generator frequency and current. If your central air conditioner starts while an electric water heater, dryer, or EV charger is active, the controller temporarily drops those non-essential 240V loads so a{" "}
                <strong>{wholeHouseRow.suggestedClass}</strong> unit keeps voltage stable.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Adding a soft-start kit to a 3-ton or 4-ton central air conditioner can also cut compressor locked-rotor startup surge substantially. Lowering startup surge prevents nuisance frequency dips when multiple motors cycle during an outage.
              </p>
            </section>

            <section id="installation-basics" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Installation Basics: Transfer Switch, Permits &amp; NFPA 37
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Every permanent standby generator connects through a UL-listed Automatic Transfer Switch (ATS). Whole-house systems use a service-entrance-rated ATS upstream of the main panel, while 10 kW to 14 kW essential-circuit setups often use a smaller sub-panel ATS.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A service-entrance ATS must match your utility main breaker ampacity, typically 100 A or 200 A for single-panel homes, or twin 200 A switches on a 400 A split service. Inside the switch, utility and generator contactors are mechanically and electrically interlocked so they can never backfeed utility lines.
              </p>
              <p className="text-slate-700 leading-relaxed">
                An essential-circuit sub-panel ATS moves only 8 to 16 critical branch circuits onto dedicated backup breakers. That keeps a 10 kW to 14 kW air-cooled unit from ever seeing central air conditioning or electric range loads during an outage.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Placement must follow NFPA 37 and the manufacturer&apos;s installation manual. Many UL-listed residential enclosures permit 18-inch clearance from a building wall, while requiring 5 feet from operable windows, doors, and fresh-air intakes to keep exhaust out.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Fuel piping and utility meter capacity are just as critical as electrical sizing. A 22 kW or 26 kW unit requires high-volume natural gas flow at 5 to 7 inches water column, so utility meter upgrades and licensed gas-fitter permitting are standard steps.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Once installed, standby generators run a weekly or bi-weekly automated self-test exercise cycle for 5 to 12 minutes to keep battery voltage charged and engine seals lubricated. Air-cooled units also need annual oil, filter, and spark-plug service, plus oil changes after extended outage runs.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Concrete or composite mounting pads should sit level above local flood grade with solid drainage. Keep snow, leaves, and shrubs clear of intake louvers so air-cooled engines do not overheat under sustained summer or winter loads.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If your outage plan focuses on essential circuits rather than whole-home automation, compare permanent standby units against dual-voltage portable options in our{" "}
                <Link href="/generator-fuel-consumption-calculator" className="text-blue-700 font-medium hover:underline">
                  Generator Fuel Consumption Calculator
                </Link>{" "}
                to estimate multi-day fuel storage needs.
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
                <li>Published manufacturer specification sheets from Generac (G0072900), Kohler/Rehlko (G4-270, G4-272, G4-315), and Champion Power Equipment (201249 Fact Sheet), verified 2026-12-15.</li>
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
