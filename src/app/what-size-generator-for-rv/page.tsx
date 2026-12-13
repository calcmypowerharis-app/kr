import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import { RV_GENERATOR_WORKED_EXAMPLES } from "@/lib/calculators/generator-size-chart";

export const metadata: Metadata = {
  title: "What Size Generator for an RV? (30A & 50A)",
  description:
    "What size generator for a 30-amp or 50-amp RV? A 30A service caps at 3,600 W and 50A at 12,000 W. Free sizing guide with worked examples.",
  alternates: {
    canonical: "https://calcmypower.com/what-size-generator-for-rv",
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
    title: "What Size Generator for an RV? (30A & 50A) | CalcMyPower",
    description:
      "What size generator for a 30-amp or 50-amp RV? A 30A service caps at 3,600 W and 50A at 12,000 W. Free sizing guide with worked examples.",
    url: "https://calcmypower.com/what-size-generator-for-rv",
    type: "article",
    publishedTime: "2026-12-13T00:00:00Z",
    modifiedTime: "2026-12-13T00:00:00Z",
    images: [
      {
        url: "https://calcmypower.com/images/articles/rv-30a-vs-50a-shore-power.svg",
        width: 1200,
        height: 675,
        alt: "Diagram comparing 30A single-leg 120V RV shore power (3,600 W max) with 50A dual-leg RV shore power (12,000 W max).",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Size Generator for an RV? (30A & 50A) | CalcMyPower",
    description:
      "What size generator for a 30-amp or 50-amp RV? A 30A service caps at 3,600 W and 50A at 12,000 W. Free sizing guide with worked examples.",
    images: [
      "https://calcmypower.com/images/articles/rv-30a-vs-50a-shore-power.svg",
    ],
  },
};

const RV_TOC_ITEMS: TocItem[] = [
  { id: "quick-answer", label: "Direct Answer: 30A vs. 50A RV" },
  { id: "shore-power-limits", label: "30A and 50A Shore Power Limits" },
  { id: "rv-appliance-loads", label: "Typical RV & Camper Loads" },
  { id: "worked-examples", label: "Worked RV Sizing Examples" },
  { id: "soft-starters", label: "Rooftop AC Surge & Soft Starters" },
  { id: "inverter-vs-conventional", label: "Inverter vs. Conventional Generators" },
  { id: "rv-safety", label: "CO Safety, Adapters & Standards" },
  { id: "calculator", label: "Interactive RV Generator Calculator" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const FAQ_DATA = [
  {
    question: "What size generator do I need for a 30-amp RV?",
    answer:
      "A 30-amp RV service caps at 3,600 W (30 A x 120 V). To start one 13,500 BTU rooftop AC with a 45A converter and absorption fridge running, a 3,500 to 4,500 W inverter generator covers the startup surge. Adding a soft starter can let a smaller unit handle the compressor startup.",
  },
  {
    question: "What size generator do I need for my camper without AC?",
    answer:
      "Without a rooftop air conditioner, a camper running a converter charger, absorption refrigerator, LED lights, and device chargers usually draws under 1,200 running watts. A 2,000 to 2,200 W portable inverter generator covers those loads quietly.",
  },
  {
    question: "Will a 2,000-watt generator run a 13,500 BTU RV AC?",
    answer:
      "Usually no on a stock compressor, because a 13,500 BTU rooftop AC draws 1,500 running watts and surges to roughly 3,200 starting watts. A soft starter can reduce startup inrush enough for some 2,000 to 2,200 W generators, depending on ambient heat and elevation.",
  },
  {
    question: "What size generator do I need for a 50-amp RV with two ACs?",
    answer:
      "Running a 15,000 BTU and 13,500 BTU rooftop AC together with a converter and fridge totals 4,250 running watts and 6,250 peak starting watts, or 7,813 W with a 25% planning margin. That typically calls for an 8,000 to 9,500 W dual-leg generator or parallel inverter setup.",
  },
  {
    question: "Can I use a household cheater plug to connect my RV to a generator?",
    answer:
      "No. Never use an ungrounded cheater plug or a homemade male-to-male cord. Always use a properly rated RV adapter (such as L5-30P to TT-30R or 14-50P) with an intact equipment ground.",
  },
  {
    question: "Can I run a 50-amp RV on a 3,500-watt generator?",
    answer:
      "Yes, using a proper 30A-to-50A adapter, as long as you manage loads and run only one rooftop AC at a time. The 50-amp plug is a maximum service ceiling, not a minimum generator requirement.",
  },
  {
    question: "Why does my RV AC trip a 2,000-watt generator even though it runs at 1,500 watts?",
    answer:
      "A 13,500 BTU rooftop AC draws 1,500 W only after the compressor is spinning. During the first second of startup, locked-rotor inrush jumps near 3,200 W, which trips the overload protection on most 2,000 W generators unless a soft starter is installed.",
  },
];

export default function RvGeneratorSizingPage() {
  const [exBasic, exMicrowave, exDualAc] = RV_GENERATOR_WORKED_EXAMPLES;

  const articleSchema = generateArticleSchema({
    headline: "What Size Generator for an RV? 30A & 50A Sizing Guide",
    description:
      "What size generator for a 30-amp or 50-amp RV? A 30A service caps at 3,600 W and 50A at 12,000 W. Free sizing guide with worked examples.",
    url: "https://calcmypower.com/what-size-generator-for-rv",
    datePublished: "2026-12-13T00:00:00Z",
    dateModified: "2026-12-13T00:00:00Z",
    images: [
      "https://calcmypower.com/images/articles/rv-30a-vs-50a-shore-power.svg",
    ],
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    { name: "Calculators", url: "https://calcmypower.com/calculators" },
    {
      name: "What Size Generator for an RV?",
      url: "https://calcmypower.com/what-size-generator-for-rv",
    },
  ]);

  const faqSchema = generateFaqSchema(FAQ_DATA);

  return (
    <>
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

      <ReadingProgressBar />
      <MobileArticleNavigator items={RV_TOC_ITEMS} />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-6"
        >
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/calculators" className="hover:text-blue-600 transition">
            Calculators
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-800 font-semibold truncate">
            What Size Generator for an RV?
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <article
            id="article-content"
            className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed text-base md:text-lg"
          >
            <header className="space-y-4 border-b border-slate-200 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-xs font-medium text-slate-600">
                  RV &amp; Camper Power Guide
                </span>
                <span className="text-slate-400">•</span>
                <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                  <span>8 min read</span>
                </span>
                <span className="text-slate-400">•</span>
                <ArticleDateByline
                  datePublished="2026-12-13"
                  lastModified="2026-12-13"
                  codeStandard="NFPA 70 (NEC Art. 551) & NFPA 1192"
                />
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                What Size Generator for an RV or Camper?
              </h1>

              <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-normal">
                Choosing the right RV generator size starts with your rooftop air conditioner, converter charger, and shore power inlet. Whether you are sizing for a 30-amp travel trailer or a 50-amp motorhome, match the generator to your actual running and startup watts.
              </p>
            </header>

            {/* Diagram */}
            <div className="space-y-3">
              <ZoomableArticleImage
                src="/images/articles/rv-30a-vs-50a-shore-power.svg"
                alt="Diagram comparing 30A single-leg 120V RV shore power (3,600 W max) with 50A dual-leg RV shore power (12,000 W max)."
                title="30A vs. 50A RV Shore Power Service"
                caption="Figure 1: A 30A RV inlet supplies one 120V leg (3,600 W ceiling), while a 50A RV inlet supplies two 120V legs (12,000 W combined ceiling)."
              >
                <Image
                  src="/images/articles/rv-30a-vs-50a-shore-power.svg"
                  alt="Diagram comparing 30A single-leg 120V RV shore power (3,600 W max) with 50A dual-leg RV shore power (12,000 W max)."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-contain bg-slate-50"
                />
              </ZoomableArticleImage>
            </div>

            {/* Direct Answer */}
            <section className="space-y-4">
              <h2
                id="quick-answer"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Direct Answer: What Size Generator Do I Need for My Camper?
              </h2>

              <p className="text-lg font-medium text-slate-900 leading-relaxed">
                For a 30-amp RV with one 13,500 BTU rooftop AC, most owners need a <strong>3,500 to 4,500 W inverter generator</strong>. Without AC, a <strong>2,000 to 2,200 W</strong> unit handles lights, fridge, and battery charging.
              </p>

              <p>
                A 50-amp rig running two rooftop air conditioners at once typically needs an <strong>8,000 to 9,500 W</strong> generator. To model your exact rig, open the{" "}
                <Link
                  href="/generator-size-calculator"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  generator size calculator
                </Link>{" "}
                and select the RV &amp; Camping category.
              </p>
            </section>

            {/* Shore Power Limits */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="shore-power-limits"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                30A and 50A Shore Power Limits
              </h2>

              <p>
                A 30-amp RV service (NEMA TT-30) uses one 120V hot leg, so the panel ceiling is <strong>30 A x 120 V = 3,600 W maximum</strong>. Every outlet, converter, and rooftop AC on the rig shares that single leg.
              </p>

              <p>
                A 50-amp RV service (NEMA 14-50) uses two 120V hot legs at 50 A each, giving <strong>2 x 6,000 W = 12,000 W maximum</strong>. Heavy loads like dual air conditioners split across the two legs.
              </p>

              <p>
                That plug rating is an upper ceiling, not the generator size you must buy. You can safely plug a 3,500 W generator into a 50-amp rig with an adapter, as long as your active loads stay below the generator&apos;s output.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">RV Service</th>
                      <th className="p-3">Receptacle</th>
                      <th className="p-3">Hot Legs</th>
                      <th className="p-3">Max Ceiling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">30-Amp RV</td>
                      <td className="p-3 font-mono">NEMA TT-30</td>
                      <td className="p-3">One 120V leg (30A)</td>
                      <td className="p-3 font-mono">3,600 W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">50-Amp RV</td>
                      <td className="p-3 font-mono">NEMA 14-50</td>
                      <td className="p-3">Two 120V legs (50A each)</td>
                      <td className="p-3 font-mono">12,000 W</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Electric water heaters (about 1,500 W) and portable space heaters (1,500 W) can quickly push a 30-amp RV past its 3,600 W limit if run alongside an air conditioner. Switching your water heater and absorption refrigerator to propane frees up roughly 1,850 W of shore capacity.
              </p>

              <p>
                Your 45-amp DC converter also changes load over the day. When recharging a deeply discharged house battery bank, it draws near 600 W continuously, then tapers down once batteries reach absorption voltage.
              </p>

              <p>
                On a 30-amp rig, avoid running two heating appliances at once. Turning off the rooftop AC for three minutes while using the microwave prevents nuisance breaker trips on both the generator and the RV main panel.
              </p>
            </section>

            {/* RV Appliance Loads */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="rv-appliance-loads"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Typical RV &amp; Camper Appliance Loads
              </h2>

              <p>
                These figures match the RV &amp; Camping presets in our calculator library. Rooftop air conditioners drive the largest startup surge, while converters and electric absorption fridges run steadily without surge.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">RV Appliance</th>
                      <th className="p-3">Running Watts</th>
                      <th className="p-3">Starting Watts</th>
                      <th className="p-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Rooftop AC (13,500 BTU)</td>
                      <td className="p-3 font-mono">1,500 W</td>
                      <td className="p-3 font-mono">3,200 W</td>
                      <td className="p-3">1,700 W startup surge above running draw</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Rooftop AC (15,000 BTU)</td>
                      <td className="p-3 font-mono">1,800 W</td>
                      <td className="p-3 font-mono">3,500 W</td>
                      <td className="p-3">Higher surge in hot weather or at altitude</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Converter / Charger (45A DC)</td>
                      <td className="p-3 font-mono">600 W</td>
                      <td className="p-3 font-mono">600 W</td>
                      <td className="p-3">Peaks when recharging a depleted house bank</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Absorption Fridge (Electric)</td>
                      <td className="p-3 font-mono">350 W</td>
                      <td className="p-3 font-mono">350 W</td>
                      <td className="p-3">Switch to propane to save 350 W on shore power</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Microwave Oven</td>
                      <td className="p-3 font-mono">1,200 W</td>
                      <td className="p-3 font-mono">1,500 W</td>
                      <td className="p-3">Short-duration cooking load</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Electric water heaters (about 1,500 W) and portable space heaters (1,500 W) can quickly push a 30-amp RV past its 3,600 W limit if run alongside an air conditioner. Switching your water heater and absorption refrigerator to propane frees up roughly 1,850 W of shore capacity.
              </p>

              <p>
                Your 45-amp DC converter also changes load over the day. When recharging a deeply discharged house battery bank, it draws near 600 W continuously, then tapers down once batteries reach absorption voltage.
              </p>

              <p>
                On a 30-amp rig, avoid running two heating appliances at once. Turning off the rooftop AC for three minutes while using the microwave prevents nuisance breaker trips on both the generator and the RV main panel.
              </p>
            </section>

            {/* Worked Examples */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="worked-examples"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Worked RV Generator Sizing Examples
              </h2>

              <p>
                Each example below adds all running watts, adds the single largest motor startup delta, and applies a 25% planning headroom factor. This matches our{" "}
                <Link
                  href="/generator-size-calculator"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  generator size calculator
                </Link>{" "}
                methodology.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">RV Scenario</th>
                      <th className="p-3">Running</th>
                      <th className="p-3">Peak Starting</th>
                      <th className="p-3">Planning (+25%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">{exBasic.label}</td>
                      <td className="p-3 font-mono">{exBasic.runningWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono">{exBasic.startingWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono font-bold text-slate-900">{exBasic.planningWatts.toLocaleString("en-US")} W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">{exMicrowave.label}</td>
                      <td className="p-3 font-mono">{exMicrowave.runningWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono">{exMicrowave.startingWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono font-bold text-slate-900">{exMicrowave.planningWatts.toLocaleString("en-US")} W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">{exDualAc.label}</td>
                      <td className="p-3 font-mono">{exDualAc.runningWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono">{exDualAc.startingWatts.toLocaleString("en-US")} W</td>
                      <td className="p-3 font-mono font-bold text-slate-900">{exDualAc.planningWatts.toLocaleString("en-US")} W</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Notice how the second example reaches 3,650 W running (with a 1,700 W AC startup delta, 5,350 W peak, and 6,688 W planning capacity), which exceeds a 30-amp 3,600 W shore cord. Turning off the AC or switching the fridge to propane keeps a 30-amp rig inside its limit.
              </p>

              <p>
                In the first scenario, one 13,500 BTU AC, a 45A converter, and an electric absorption fridge total {exBasic.runningWatts.toLocaleString("en-US")} W running and {exBasic.startingWatts.toLocaleString("en-US")} W peak starting, giving a {exBasic.planningWatts.toLocaleString("en-US")} W planning target. Switching the absorption fridge to propane drops running demand by 350 W immediately.
              </p>

              <p>
                For a 50-amp motorhome running both a 15,000 BTU and a 13,500 BTU rooftop AC simultaneously with the converter and fridge, running load climbs to {exDualAc.runningWatts.toLocaleString("en-US")} W and peak starting demand reaches {exDualAc.startingWatts.toLocaleString("en-US")} W, which puts the 25% planning capacity at {exDualAc.planningWatts.toLocaleString("en-US")} W.
              </p>
            </section>

            {/* Soft Starters */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="soft-starters"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Rooftop AC Start-Up Surge and Soft Starters
              </h2>

              <p>
                An RV rooftop air conditioner compressor draws a brief locked-rotor surge when starting from rest. That surge is why a 1,500 W running load can trip a 2,000 W generator overload breaker.
              </p>

              <p>
                An aftermarket soft starter ramps compressor voltage over a fraction of a second to lower that startup surge. Check the soft starter manufacturer&apos;s spec sheet for your exact AC model before downsizing a generator.
              </p>

              <p>
                Hot afternoon ambient temperatures and high-elevation campsites also raise compressor head pressure and reduce small-engine generator output. Leave extra headroom if you camp in desert heat or above 5,000 feet.
              </p>
            </section>

            {/* Inverter vs Conventional */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="inverter-vs-conventional"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Inverter vs. Conventional RV Generators
              </h2>

              <p>
                Inverter generators throttle engine speed to match load, making them quieter in campgrounds and producing clean sine-wave power for RV converters, TVs, and control boards. Conventional open-frame generators cost less per watt but run at full speed continuously and are much louder.
              </p>

              <p>
                Many 2,000 to 2,200 W inverter generators also support parallel kits, letting you link two compact units together when you need 30-amp AC capacity while keeping single-unit portability for dry camping.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Factor</th>
                      <th className="p-3">Inverter Generator</th>
                      <th className="p-3">Conventional Open-Frame</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Campground noise</td>
                      <td className="p-3">Quieter; throttles RPM down at light loads</td>
                      <td className="p-3">Louder; runs at constant 3,600 RPM</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Power quality</td>
                      <td className="p-3">Clean sine wave safe for RV electronics</td>
                      <td className="p-3">Higher harmonic distortion under load steps</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Parallel option</td>
                      <td className="p-3">Many 2,000W units link with a parallel kit</td>
                      <td className="p-3">Single-unit output only</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Best RV fit</td>
                      <td className="p-3">Campgrounds, boondocking, 30A rigs</td>
                      <td className="p-3">Remote job/boondock sites needing high wattage</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Electric water heaters (about 1,500 W) and portable space heaters (1,500 W) can quickly push a 30-amp RV past its 3,600 W limit if run alongside an air conditioner. Switching your water heater and absorption refrigerator to propane frees up roughly 1,850 W of shore capacity.
              </p>

              <p>
                Your 45-amp DC converter also changes load over the day. When recharging a deeply discharged house battery bank, it draws near 600 W continuously, then tapers down once batteries reach absorption voltage.
              </p>

              <p>
                On a 30-amp rig, avoid running two heating appliances at once. Turning off the rooftop AC for three minutes while using the microwave prevents nuisance breaker trips on both the generator and the RV main panel.
              </p>
            </section>

            {/* Safety */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="rv-safety"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Carbon Monoxide Safety, Adapters, and Standards
              </h2>

              <p>
                RV electrical systems fall under NEC Article 551 (Recreational Vehicles and Recreational Vehicle Parks) and NFPA 1192 (Standard on Recreational Vehicles). Always follow manufacturer instructions and campground rules.
              </p>

              <p>
                Many RV Energy Management Systems (EMS) and surge protectors test for a bonded neutral or intact ground before closing the relay. Some portable inverter generators use a floating neutral, so check your EMS manual to see if a bonding plug is required.
              </p>

              <p>
                Campgrounds also enforce quiet hours and generator placement rules. Position the unit away from slide-outs, roof vents, and neighboring campsites so exhaust fumes cannot drift indoors.
              </p>

              <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-5 sm:p-6 space-y-2 text-amber-900">
                <h3 className="font-bold text-amber-900 text-base">
                  RV Generator Safety Checklist
                </h3>
                <ul className="text-xs sm:text-sm space-y-1.5 list-disc pl-5">
                  <li>Direct generator exhaust away from your RV and neighboring campsites, and never run a portable generator inside an enclosed space or under an enclosed awning.</li>
                  <li>Maintain a working carbon monoxide alarm inside the RV living area.</li>
                  <li>Use a properly rated, grounded RV shore power adapter (such as L5-30P to TT-30R); never use an ungrounded cheater plug.</li>
                </ul>
              </div>
            </section>

            {/* Calculator CTA */}
            <section className="border-t border-slate-200 pt-8">
              <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 text-slate-900 rounded-lg p-6 sm:p-8 space-y-4">
                <h2
                  id="calculator"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 scroll-mt-24"
                >
                  Size Your RV Generator
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Open the{" "}
                  <Link
                    href="/generator-size-calculator"
                    className="text-blue-700 font-semibold hover:underline"
                  >
                    Generator Size Calculator
                  </Link>{" "}
                  and pick the <strong>RV &amp; Camping</strong> category to add your rooftop AC, converter, fridge, and microwave. For fuel planning on a trip, check the{" "}
                  <Link
                    href="/generator-fuel-consumption-calculator"
                    className="text-blue-700 font-semibold hover:underline"
                  >
                    Generator Fuel Consumption Calculator
                  </Link>
                  .
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/generator-size-calculator"
                    className="px-6 py-3 rounded-lg bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition inline-flex items-center gap-2 shadow-sm"
                  >
                    <span>Open Generator Size Calculator</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/what-size-generator-do-i-need-for-my-house"
                    className="px-5 py-3 rounded-lg bg-white text-slate-800 border border-slate-300 font-bold text-sm hover:bg-slate-50 transition"
                  >
                    House Generator Guide
                  </Link>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="space-y-6 border-t border-slate-200 pt-8">
              <h2
                id="faq"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {FAQ_DATA.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group bg-white rounded-lg border border-slate-200 p-5 transition"
                  >
                    <summary className="list-none cursor-pointer flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base">
                      <span>{faq.question}</span>
                      <span className="text-slate-400 group-open:rotate-180 transition-transform text-xs">
                        ▼
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Sources & Disclaimer */}
            <section className="border-t border-slate-200 pt-8 text-xs text-slate-600 space-y-2">
              <h2 className="text-sm font-bold text-slate-900">
                References &amp; Planning Disclaimer
              </h2>
              <p>
                Technical references: NFPA 70 (National Electrical Code) Article 551 for recreational vehicles and parks, NFPA 1192 Standard on Recreational Vehicles, and manufacturer RV appliance nameplate baselines.
              </p>
              <p>
                Results are planning estimates only. Consult a licensed electrician or certified RV technician before modifying shore power wiring, transfer switches, or generator connections.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block lg:col-span-4">
            <TableOfContents items={RV_TOC_ITEMS} cluster="generators" />
          </aside>
        </div>
      </div>
    </>
  );
}
