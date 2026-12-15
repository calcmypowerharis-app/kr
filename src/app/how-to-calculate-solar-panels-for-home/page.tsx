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
  calculateSolarSystemSize,
  REGIONAL_SUN_PRESETS,
  SOLAR_SYSTEM_SIZE_DEFAULTS,
} from "@/lib/calculators/solar-system-size";

const PAGE_URL = "https://calcmypower.com/how-to-calculate-solar-panels-for-home";
const PAGE_TITLE = "How to Calculate Solar Panels for Your Home";
const PAGE_DESCRIPTION =
  "Calculate home solar panel needs step by step: 12-month kWh, NREL peak sun hours, 22% system losses, array kW, and 400W panel count.";
const HERO_IMAGE = "/images/articles/how-to-calculate-solar-panels-for-home-cad.svg";
const HERO_ALT =
  "CAD technical flow diagram showing how to calculate home solar panel count from annual kWh, peak sun hours, 22 percent system losses, and module wattage.";

export const metadata: Metadata = {
  title: "How to Calculate Solar Panels for Your Home",
  description:
    "Calculate home solar panel needs step by step: 12-month kWh, NREL peak sun hours, 22% system losses, array kW, and 400W panel count.",
  alternates: {
    canonical: "https://calcmypower.com/how-to-calculate-solar-panels-for-home",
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
      "https://calcmypower.com/images/articles/how-to-calculate-solar-panels-for-home-cad.svg",
    ],
  },
};

const DEFAULT_PR_PERCENT = SOLAR_SYSTEM_SIZE_DEFAULTS.performanceRatioPercent ?? 78;
const DEFAULT_LOSS_PERCENT = 100 - DEFAULT_PR_PERCENT;
const DEFAULT_PR_DECIMAL = DEFAULT_PR_PERCENT / 100;
const DEFAULT_PANEL_WATTS = SOLAR_SYSTEM_SIZE_DEFAULTS.panelWattage ?? 400;
const DEFAULT_DAYS = SOLAR_SYSTEM_SIZE_DEFAULTS.daysInMonth ?? 30;

const SOLAR_HOME_WORKED_EXAMPLES = [
  {
    id: "low-use-sunny",
    label: "Low-Use Home (Southeast, 5.0 PSH)",
    monthlyKwh: 500,
    peakSunHours: 5.0,
    result: calculateSolarSystemSize({
      monthlyKwh: 500,
      peakSunHours: 5.0,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
  {
    id: "low-use-north",
    label: "Low-Use Home (Northern U.S., 3.5 PSH)",
    monthlyKwh: 500,
    peakSunHours: 3.5,
    result: calculateSolarSystemSize({
      monthlyKwh: 500,
      peakSunHours: 3.5,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
  {
    id: "avg-national",
    label: "Average U.S. Home (National Avg, 4.5 PSH)",
    monthlyKwh: 900,
    peakSunHours: 4.5,
    result: calculateSolarSystemSize({
      monthlyKwh: 900,
      peakSunHours: 4.5,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
  {
    id: "avg-north",
    label: "Average U.S. Home (Northern U.S., 3.5 PSH)",
    monthlyKwh: 900,
    peakSunHours: 3.5,
    result: calculateSolarSystemSize({
      monthlyKwh: 900,
      peakSunHours: 3.5,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
  {
    id: "all-electric-sunbelt",
    label: "All-Electric + EV Home (Sun Belt, 5.5 PSH)",
    monthlyKwh: 1800,
    peakSunHours: 5.5,
    result: calculateSolarSystemSize({
      monthlyKwh: 1800,
      peakSunHours: 5.5,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
  {
    id: "all-electric-central",
    label: "All-Electric + EV Home (Midwest/Central, 4.0 PSH)",
    monthlyKwh: 1800,
    peakSunHours: 4.0,
    result: calculateSolarSystemSize({
      monthlyKwh: 1800,
      peakSunHours: 4.0,
      panelWattage: DEFAULT_PANEL_WATTS,
      performanceRatioPercent: DEFAULT_PR_PERCENT,
    }),
  },
];

const TOC_ITEMS: TocItem[] = [
  { id: "quick-answer", label: "Quick Answer & Core Formula" },
  { id: "annual-kwh", label: "Step 1: Find Your Annual kWh" },
  { id: "peak-sun-hours", label: "Step 2: Look Up Peak Sun Hours" },
  { id: "system-losses", label: "Step 3: Apply System Losses" },
  { id: "array-and-panels", label: "Step 4: Array kW & Panel Count" },
  { id: "worked-examples", label: "Three Worked Home Examples" },
  { id: "roof-space", label: "Roof Space & Orientation Basics" },
  { id: "when-to-resize", label: "When to Resize (EV, Heat Pump)" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const FAQ_DATA = [
  {
    question: "How many solar panels do I need for a 1,000 kWh monthly bill?",
    answer: `At ${SOLAR_SYSTEM_SIZE_DEFAULTS.peakSunHours} peak sun hours and a ${DEFAULT_PR_PERCENT}% planning factor (${DEFAULT_LOSS_PERCENT}% losses), 1,000 kWh per month (33.3 kWh/day) needs about 9.50 kW DC, or 24 modules rated at ${DEFAULT_PANEL_WATTS} W. Run your exact bill in our Solar System Size Calculator.`,
  },
  {
    question: "Why do solar calculations use 22% system losses?",
    answer: `Solar panels lose output between DC nameplate rating and usable AC power due to cell heat, inverter conversion, wiring resistance, and dust. Using a ${DEFAULT_LOSS_PERCENT}% loss factor (${DEFAULT_PR_PERCENT}% performance ratio) prevents undersizing your array in real-world operation.`,
  },
  {
    question: "Should I size solar panels from one monthly bill or 12 months?",
    answer:
      "Always total 12 consecutive monthly bills to get your annual kWh. Sizing from a mild spring or autumn bill underestimates summer air conditioning and winter heating demand, leaving your array short of a full-year offset.",
  },
  {
    question: "Where do I find accurate peak sun hours for my address?",
    answer:
      "Use the NREL PVWatts Calculator or the National Solar Radiation Database (NSRDB). Both tools pull multi-year local irradiance data for your exact ZIP code, roof tilt, and compass azimuth without guesswork.",
  },
  {
    question: "How much roof space does a residential solar array need?",
    answer: `A standard ${DEFAULT_PANEL_WATTS} W residential module occupies roughly 21 square feet of panel area. Including perimeter fire-code setbacks and walkways, plan on about 25 square feet per panel, or roughly 550 square feet for a 22-panel array.`,
  },
  {
    question: "How do I size solar for a future electric vehicle or heat pump?",
    answer:
      "Add the projected annual kWh of the new load to your 12-month utility baseline before dividing by peak sun hours and performance factor. This avoids running out of inverter capacity or roof space later.",
  },
];

export default function HowToCalculateSolarPanelsForHomePage() {
  const avgEx = SOLAR_HOME_WORKED_EXAMPLES[2];

  const articleSchema = generateArticleSchema({
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      "https://calcmypower.com/images/articles/how-to-calculate-solar-panels-for-home-cad.svg",
    ],
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    { name: "Solar System Size Calculator", url: "https://calcmypower.com/solar-system-size-calculator" },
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
            <Link href="/solar-system-size-calculator" className="hover:text-blue-700 transition">Solar System Size</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium">How to Calculate Solar Panels</span>
          </nav>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
              {PAGE_TITLE}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              Size a home solar array from 12 months of electric bills, local NREL peak sun hours, and realistic {DEFAULT_LOSS_PERCENT}% system losses.
            </p>
            <ArticleDateByline datePublished="2026-12-15" lastModified="2026-12-15" />
          </div>

          <div className="max-w-4xl">
            <ZoomableArticleImage
              src={HERO_IMAGE}
              alt={HERO_ALT}
              aspectRatio="video"
              objectFit="contain"
              caption="Figure 1: Four-step residential solar sizing workflow from 12-month kWh usage to rounded panel count."
            >
              <Image
                src={HERO_IMAGE}
                alt="CAD technical flow diagram showing how to calculate home solar panel count from annual kWh, peak sun hours, 22 percent system losses, and module wattage."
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
                  Quick Answer: The 4-Step Solar Sizing Method
                </h2>
                <p className="text-slate-700 leading-relaxed">
                  To calculate home solar panel needs, divide your daily electricity use (annual kWh divided by 365) by your local peak sun hours and a {DEFAULT_PR_DECIMAL.toFixed(2)} performance factor ({DEFAULT_LOSS_PERCENT}% losses). Then divide that array wattage by one panel&apos;s wattage and round up.
                </p>
                <div className="p-3 rounded bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm text-slate-900">
                  Array kW = Annual kWh / (365 x Peak Sun Hours x {DEFAULT_PR_DECIMAL.toFixed(2)}) | Panels = Ceil(Array Watts / {DEFAULT_PANEL_WATTS} W)
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  For a {avgEx.monthlyKwh.toLocaleString()} kWh/month home at {avgEx.peakSunHours} peak sun hours, the math gives{" "}
                  <strong>{avgEx.result.systemSizeKw.toFixed(2)} kW DC</strong>, or{" "}
                  <strong>{avgEx.result.roundedPanelCount} panels</strong> at {DEFAULT_PANEL_WATTS} W each. Run your exact numbers in our{" "}
                  <Link href="/solar-system-size-calculator" className="text-blue-700 font-semibold hover:underline">
                    Solar System Size Calculator
                  </Link>.
                </p>
              </div>
            </section>

            <section id="annual-kwh" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Step 1: Find Your Annual kWh from 12 Months of Bills
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Start with kilowatt-hours (kWh), not dollar totals. Utility bills bundle fixed customer fees, tiered rate steps, and seasonal surcharges that obscure how much actual energy your home consumes.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Add up 12 consecutive monthly kWh readings from your utility portal or paper statements. Twelve full months capture both summer air conditioning peaks and winter heating or lighting demand.
              </p>
              <p className="text-slate-700 leading-relaxed">
                According to{" "}
                <a
                  href="https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-medium hover:underline"
                >
                  U.S. Energy Information Administration (EIA) Table 5.A
                </a>
                , the average U.S. residential customer uses roughly 10,500 to 10,800 kWh per year, or about 880 to 900 kWh per month. Homes with electric heating or cooling in hot climates often exceed 1,200 kWh per month.
              </p>
              <p className="text-slate-700 leading-relaxed">
                If you only have a monthly average, multiply by 12 for an annual estimate or divide by {DEFAULT_DAYS} days for daily kWh. Our{" "}
                <Link href="/electricity-use-calculator" className="text-blue-700 font-medium hover:underline">
                  Electricity Use Calculator
                </Link>{" "}
                can also sum individual appliance loads if you lack utility history.
              </p>
            </section>

            <section id="peak-sun-hours" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Step 2: Look Up Peak Sun Hours for Your Location
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Peak sun hours (PSH) are not total daylight hours. One peak sun hour equals one hour of solar irradiance at 1,000 watts per square meter, the laboratory benchmark used to rate solar panels.
              </p>
              <p className="text-slate-700 leading-relaxed">
                A location with 12 hours of daylight might average only 4.5 peak sun hours because morning and late-afternoon sun hits at a lower angle and passes through more atmosphere.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Look up your exact site using the{" "}
                <a
                  href="https://pvwatts.nrel.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-medium hover:underline"
                >
                  NREL PVWatts Calculator
                </a>{" "}
                or the{" "}
                <a
                  href="https://nsrdb.nrel.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-medium hover:underline"
                >
                  NREL National Solar Radiation Database (NSRDB)
                </a>
                . Across the contiguous United States, annual averages typically span from 3.5 PSH in northern cloudy regions to 6.0 PSH in the desert Southwest.
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">U.S. Solar Region Baseline</th>
                      <th className="p-3">Peak Sun Hours</th>
                      <th className="p-3">Representative States / Climate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {REGIONAL_SUN_PRESETS.map((reg) => (
                      <tr key={reg.id}>
                        <td className="p-3 font-medium text-slate-900">{reg.label}</td>
                        <td className="p-3 font-mono">{reg.peakSunHours.toFixed(1)} hrs/day</td>
                        <td className="p-3">{reg.regionDescription}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-slate-700 leading-relaxed">
                Winter peak sun hours can drop to half of summer levels in northern latitudes. If your utility bills peak in winter or you live off-grid without net metering, size against winter irradiance or consult our{" "}
                <Link href="/solar-battery-calculator" className="text-blue-700 font-medium hover:underline">
                  Solar Battery Calculator
                </Link>.
              </p>
            </section>

            <section id="system-losses" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Step 3: Apply Realistic System Losses ({DEFAULT_LOSS_PERCENT}%)
              </h2>
              <p className="text-slate-700 leading-relaxed">
                A {DEFAULT_PANEL_WATTS} W solar panel only delivers {DEFAULT_PANEL_WATTS} W at 25°C cell temperature under Standard Test Conditions (STC). On a sunny roof, cell temperatures rise and voltage drops.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Real-world arrays also lose energy in DC-to-AC inverter conversion, DC and AC wiring resistance, module mismatch, and surface dust. Our calculator applies a default{" "}
                <strong>{DEFAULT_PR_PERCENT}% planning performance factor</strong>, representing{" "}
                <strong>{DEFAULT_LOSS_PERCENT}% total system losses</strong>.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Temperature derating is often the largest single loss component. Crystalline silicon modules typically lose around 0.3% to 0.4% of output per degree Celsius above 25°C, which matters on dark roofs in warm southern states.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Inverter clipping and DC-to-AC ratio also matter during peak spring noon hours. Pairing an {avgEx.result.actualArraySizeKw.toFixed(2)} kW DC array with a 7.6 kW AC inverter gives a 1.16 DC-to-AC ratio, harvesting more morning and afternoon energy with minimal midday clipping.
              </p>
              <p className="text-slate-700 leading-relaxed">
                You can adjust this factor if your roof has partial shading or older microinverters, or read how a single module performs in our{" "}
                <Link href="/how-much-energy-does-a-solar-panel-produce" className="text-blue-700 font-medium hover:underline">
                  single solar panel energy production guide
                </Link>.
              </p>
            </section>

            <section id="array-and-panels" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Step 4: Calculate Array kW and Panel Count
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Once you have annual kWh, peak sun hours, and the {DEFAULT_PR_DECIMAL.toFixed(2)} performance factor, compute your required DC nameplate capacity in kilowatts:
              </p>
              <div className="p-4 rounded-lg bg-white border border-slate-200 font-mono text-xs sm:text-sm text-slate-900 space-y-2">
                <div>1. Daily Target (kWh/day) = Monthly kWh / {DEFAULT_DAYS} (or Annual kWh / 365)</div>
                <div>2. Required Array (kW DC) = Daily Target / (Peak Sun Hours x {DEFAULT_PR_DECIMAL.toFixed(2)})</div>
                <div>3. Panel Count = Ceil((Required Array kW x 1,000) / {DEFAULT_PANEL_WATTS} W)</div>
              </div>
              <p className="text-slate-700 leading-relaxed">
                For a {avgEx.monthlyKwh.toLocaleString()} kWh/month household, daily energy is {avgEx.result.dailyEnergyKwh.toFixed(1)} kWh/day. Dividing by ({avgEx.peakSunHours} PSH x {DEFAULT_PR_DECIMAL.toFixed(2)}) gives{" "}
                <strong>{avgEx.result.systemSizeKw.toFixed(2)} kW DC</strong> ({Math.round(avgEx.result.systemSizeWatts).toLocaleString()} W).
              </p>
              <p className="text-slate-700 leading-relaxed">
                Dividing {Math.round(avgEx.result.systemSizeWatts).toLocaleString()} W by {DEFAULT_PANEL_WATTS} W equals {avgEx.result.rawPanelCount.toFixed(2)} panels. Rounding up gives{" "}
                <strong>{avgEx.result.roundedPanelCount} panels</strong> ({avgEx.result.actualArraySizeKw.toFixed(2)} kW installed DC).
              </p>
            </section>

            <section id="worked-examples" className="space-y-5 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Three Worked Home Examples Across Two Sun Climates
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Every row below is computed with the exact engine behind our Solar System Size Calculator using 100% offset, {DEFAULT_PANEL_WATTS} W panels, and a {DEFAULT_PR_PERCENT}% planning factor ({DEFAULT_LOSS_PERCENT}% losses).
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Home Scenario &amp; Climate</th>
                      <th className="p-3">Monthly / Daily</th>
                      <th className="p-3">PSH</th>
                      <th className="p-3">Required kW DC</th>
                      <th className="p-3">{DEFAULT_PANEL_WATTS}W Panels</th>
                      <th className="p-3">Installed kW</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {SOLAR_HOME_WORKED_EXAMPLES.map((ex) => (
                      <tr key={ex.id}>
                        <td className="p-3 font-medium text-slate-900">{ex.label}</td>
                        <td className="p-3 font-mono">
                          {ex.monthlyKwh.toLocaleString()} kWh ({ex.result.dailyEnergyKwh.toFixed(1)}/d)
                        </td>
                        <td className="p-3 font-mono">{ex.peakSunHours.toFixed(1)}</td>
                        <td className="p-3 font-mono">{ex.result.systemSizeKw.toFixed(2)} kW</td>
                        <td className="p-3 font-mono font-bold text-blue-700">
                          {ex.result.roundedPanelCount} panels
                        </td>
                        <td className="p-3 font-mono">{ex.result.actualArraySizeKw.toFixed(2)} kW</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Notice how climate changes hardware count: the exact same {avgEx.monthlyKwh.toLocaleString()} kWh/month home needs{" "}
                <strong>{SOLAR_HOME_WORKED_EXAMPLES[2].result.roundedPanelCount} panels</strong> at 4.5 PSH, versus{" "}
                <strong>{SOLAR_HOME_WORKED_EXAMPLES[3].result.roundedPanelCount} panels</strong> at 3.5 PSH.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Choosing higher-wattage modules reduces total panel count and racking labor for the same target kW. For the {avgEx.monthlyKwh.toLocaleString()} kWh/month average home, here is how panel wattage changes the module count:
              </p>
              <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-semibold">
                    <tr>
                      <th className="p-3">Module Rating</th>
                      <th className="p-3">Exact Count</th>
                      <th className="p-3">Rounded Panels</th>
                      <th className="p-3">Installed kW DC</th>
                      <th className="p-3">Est. Roof Area</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {avgEx.result.comparisonRows.map((row) => (
                      <tr key={row.panelWattage}>
                        <td className="p-3 font-medium text-slate-900">{row.label}</td>
                        <td className="p-3 font-mono">{row.rawCount.toFixed(2)}</td>
                        <td className="p-3 font-mono font-semibold text-blue-700">{row.roundedCount} panels</td>
                        <td className="p-3 font-mono">{row.installedKw.toFixed(2)} kW</td>
                        <td className="p-3 font-mono">{row.estimatedRoofSqFt.toLocaleString()} sq ft</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="roof-space" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Roof Space, Orientation &amp; Tilt Basics
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Panel count means nothing if the array does not fit your unshaded roof planes. In our calculator baseline, each {DEFAULT_PANEL_WATTS} W module occupies roughly 21 square feet, or about 25 square feet when including perimeter fire setbacks.
              </p>
              <p className="text-slate-700 leading-relaxed">
                For the {avgEx.result.roundedPanelCount}-panel average home example, module area alone is{" "}
                <strong>{avgEx.result.estimatedRoofAreaModulesSqFt.toLocaleString()} sq ft</strong>, and total setback allowance is{" "}
                <strong>{avgEx.result.estimatedRoofAreaTotalSqFt.toLocaleString()} sq ft</strong>.
              </p>
              <p className="text-slate-700 leading-relaxed">
                South-facing roofs maximize annual harvest in the U.S., while east and west arrays shift production toward morning or late-afternoon utility peaks. Check your roof pitch impact with our{" "}
                <Link href="/solar-panel-tilt-calculator" className="text-blue-700 font-medium hover:underline">
                  Solar Panel Angle Calculator
                </Link>.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Avoid trees, chimneys, and dormer shadows whenever possible, because shading even a small corner of a series string can reduce output across the entire circuit unless microinverters or optimizers are used. For DC array string planning, read our{" "}
                <Link href="/solar-panels-series-vs-parallel" className="text-blue-700 font-medium hover:underline">
                  solar panels in series vs. parallel guide
                </Link>.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Before finalizing your layout, verify structural roof condition and shingle age. Replacing an aging roof after solar modules are mounted requires detaching and reinstalling racking, which adds unnecessary labor cost.
              </p>
            </section>

            <section id="when-to-resize" className="space-y-4 scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                When to Resize: EVs, Heat Pumps &amp; Net Metering
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Historical utility bills only measure past appliances. If you plan to add an electric vehicle (EV) charger, convert gas heating to a heat pump, or switch to an electric water heater, add that estimated annual kWh before sizing.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Utility net metering rules also affect target offset. Under full retail net metering, sizing near 100% of annual kWh often makes sense; under export-credit tariffs with lower buyback rates, pairing a slightly smaller array with battery storage may fit better.
              </p>
              <p className="text-slate-700 leading-relaxed">
                When adding battery backup, check your night load and autonomy days with our{" "}
                <Link href="/solar-battery-calculator" className="text-blue-700 font-medium hover:underline">
                  Solar Battery Calculator
                </Link>{" "}
                and verify array string wiring with our{" "}
                <Link href="/solar-charge-controller-calculator" className="text-blue-700 font-medium hover:underline">
                  Solar Charge Controller Calculator
                </Link>.
              </p>
            </section>

            <section id="cta-calculator" className="scroll-mt-24">
              <div className="p-6 rounded-lg bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    Calculate Your Exact Solar Panel Count
                  </h3>
                  <p className="text-sm text-slate-600">
                    Enter your monthly kWh, local peak sun hours, and panel wattage for instant array sizing and roof area.
                  </p>
                </div>
                <Link
                  href="/solar-system-size-calculator"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shrink-0 transition"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Open Solar System Size Calculator</span>
                </Link>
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
              <h3 className="font-bold text-slate-900 text-sm">Sources &amp; Planning Disclaimer</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>U.S. Energy Information Administration (EIA), Electric Sales, Revenue, and Average Price Table 5.A.</li>
                <li>National Renewable Energy Laboratory (NREL), PVWatts Calculator &amp; National Solar Radiation Database (NSRDB).</li>
                <li>National Electrical Code (NFPA 70) Article 690 for photovoltaic system installation and setback requirements.</li>
              </ul>
              <p>
                Disclaimer: This guide provides preliminary mathematical estimates for educational planning. Structural roof capacity, shading analysis, local AHJ fire setbacks, and NEC Article 690 electrical permitting must be verified by a licensed solar engineer or electrician.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block lg:col-span-4">
            <TableOfContents items={TOC_ITEMS} cluster="solar" />
          </aside>
        </div>
      </div>
    </div>
  );
}
