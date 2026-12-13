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
import { TOC_ITEMS } from "@/components/article/tocData";
import ZoomableArticleImage from "@/components/article/ZoomableArticleImage";
import {
  calculateGeneratorSize,
  GENERATOR_SCENARIO_PRESETS,
} from "@/lib/calculators/generator-size";
import { ArticleDateByline } from "@/components/article/ArticleDateByline";
import { ContinuousPowerGuideSection } from "@/components/content/ContinuousPowerGuideSection";

export const metadata: Metadata = {
  title: "What Size Generator Do I Need for My House?",
  description:
    "Most homes need 3,500-5,000 running watts for essentials, 5,000-7,500 with a well pump. Free guide with worked example - 5.1 kW model.",
  alternates: {
    canonical: "https://calcmypower.com/what-size-generator-do-i-need-for-my-house",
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
    title: "What Size Generator Do I Need for My House? | CalcMyPower",
    description:
      "Most homes need 3,500-5,000 running watts for essentials, 5,000-7,500 with a well pump. Free guide with worked example - 5.1 kW model.",
    url: "https://calcmypower.com/what-size-generator-do-i-need-for-my-house",
    type: "article",
    publishedTime: "2026-09-27T08:00:00Z",
    modifiedTime: "2026-12-13T00:00:00Z",
    images: [
      {
        url: "https://calcmypower.com/images/articles/standby-generator-home-installation.webp",
        width: 1280,
        height: 720,
        alt: "Suburban home exterior with an automatic whole-house standby generator installed on a concrete pad next to the electrical utility meter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "What Size Generator Do I Need for My House? | CalcMyPower",
    description:
      "Most homes need 3,500-5,000 running watts for essentials, 5,000-7,500 with a well pump. Free guide with worked example - 5.1 kW model.",
    images: [
      "https://calcmypower.com/images/articles/standby-generator-home-installation.webp",
    ],
  },
};

const FAQ_DATA = [
  {
    question: "What size generator do I need for a house?",
    answer:
      "Essential circuits need 3,500 to 5,000 running watts, or 5,000 to 7,500 watts with a sump or well pump. Adding central air conditioning takes a portable unit to 9,000 to 12,000 watts, and whole-home standby systems run 18 to 24 kW.",
  },
  {
    question: "Is a 5,000-watt generator enough for a house?",
    answer:
      "Yes, for essential circuits such as refrigeration, a gas furnace fan, a sump pump, and lighting. It cannot also run a central air conditioner, electric water heater, or electric clothes dryer.",
  },
  {
    question: "How many watts does a house need during a power outage?",
    answer:
      "It depends on which circuits you connect. Critical loads need roughly 2,500 to 4,000 watts, partial backup with pumps 5,000 to 7,500 watts, and whole-home backup with central HVAC 14,000 to 22,000 watts or more.",
  },
  {
    question: "What size generator do I need for a 2,000 sq ft house?",
    answer:
      "Square footage does not set the load. A gas-heated 2,000 sq ft home often needs 4,500 to 6,500 watts for essentials, while an all-electric one may need an 18 to 22 kW standby unit for whole-home backup.",
  },
  {
    question: "What is the difference between running watts and starting watts?",
    answer:
      "Running watts are the continuous power during normal operation. Starting watts are the 1 to 3 second surge, often two to three times running power, that a motor needs to start from a stop.",
  },
];

export default function GeneratorSizingGuidePage() {
  const articleSchema = generateArticleSchema({
    headline: "What Size Generator Do I Need for My House? Sizing Guide",
    description:
      "Determine the right generator size for your house. Compare essential vs whole-home wattage, calculate motor surge inrush, and avoid square-footage sizing traps.",
    url: "https://calcmypower.com/what-size-generator-do-i-need-for-my-house",
    datePublished: "2026-09-27T08:00:00Z",
    dateModified: "2026-12-13T00:00:00Z",
    images: [
      "https://calcmypower.com/images/articles/standby-generator-home-installation.webp",
      "https://calcmypower.com/images/articles/portable-generator-outdoor-safety.webp",
    ],
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://calcmypower.com" },
    {
      name: "Generator Size Calculator",
      url: "https://calcmypower.com/generator-size-calculator",
    },
    {
      name: "What Size Generator Do I Need for My House?",
      url: "https://calcmypower.com/what-size-generator-do-i-need-for-my-house",
    },
  ]);

  const faqSchema = generateFaqSchema(FAQ_DATA);

  const winterScenario = GENERATOR_SCENARIO_PRESETS["winter-essentials"];
  const winterCalc = calculateGeneratorSize({
    appliances: winterScenario.appliances,
  });
  const winterPlanningKwDisplay = `${winterCalc.planningKw.toFixed(1)} kW`;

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
      <MobileArticleNavigator items={TOC_ITEMS} />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-6"
        >
          <Link href="/" className="hover:text-blue-600 transition">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href="/generator-size-calculator"
            className="hover:text-blue-600 transition"
          >
            Generator Size Calculator
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-800 font-semibold truncate">
            What Size Generator Do I Need for My House?
          </span>
        </nav>

        {/* Article Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Content Column (8 cols on lg) */}
          <article
            id="article-content"
            className="lg:col-span-8 space-y-10 text-slate-700 leading-relaxed text-base md:text-lg"
          >
            {/* Header Section */}
            <header className="space-y-4 border-b border-slate-200 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-xs font-medium text-slate-600">
                  Residential Backup Sizing Guide
                </span>
                <span className="text-slate-400">•</span>
                <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                  <span>8 min read</span>
                </span>
                <span className="text-slate-400">•</span>
                <ArticleDateByline
                  datePublished="2026-09-27"
                  lastModified="2026-12-13"
                  codeStandard="NFPA 70 (NEC) & NFPA 110"
                />
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                What Size Generator Do I Need for My House? Sizing Guide
              </h1>

              <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-normal">
                A practical method for calculating generator wattage during utility outages, based on appliance running loads, motor startup surges, and electrical panel connections.
              </p>
            </header>

            {/* Featured Visual Asset with Click-to-Zoom */}
            <div className="space-y-3">
              <ZoomableArticleImage
                src="/images/articles/standby-generator-home-installation.webp"
                alt="Suburban detached home exterior with an automatic whole-house standby generator installed on a concrete pad next to the electrical utility meter"
                title="Whole-House Standby Generator Installation"
                caption="Figure 1: Permanently installed standby generators connect to the main service panel through an automatic transfer switch, supplying selected subpanels or full-house loads."
              >
                <Image
                  src="/images/articles/standby-generator-home-installation.webp"
                  alt="Suburban detached home exterior with an automatic whole-house standby generator installed on a concrete pad next to the electrical utility meter"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
              </ZoomableArticleImage>
            </div>

            {/* Direct Answer / Opening Section */}
            <section className="space-y-4">
              <p className="text-lg font-medium text-slate-900 leading-relaxed">
                Start with what the generator must power: a few critical circuits through a storm, or the whole service panel. Most homes need <strong>3,500 to 5,000 running watts</strong> for essentials, and <strong>5,000 to 7,500 watts</strong> once a sump or well pump is added.
              </p>

              <p>
                Central air conditioning, an electric water heater, or an electric range moves you to a <strong>9,000 to 12,000 watt</strong> portable unit or an <strong>18 to 24 kW</strong> standby generator. To size your own list of loads, use the{" "}
                <Link
                  href="/generator-size-calculator"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  generator size calculator
                </Link>
                .
              </p>
            </section>

            {/* Section: Sizing Tiers */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="quick-answer"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Typical Residential Generator Sizing Tiers
              </h2>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Tier</th>
                      <th className="p-3">Running Watts</th>
                      <th className="p-3">What It Covers</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Critical essentials</td>
                      <td className="p-3 font-mono">3,500 to 5,000 W</td>
                      <td className="p-3">Refrigerator, gas furnace blower, router, chargers, TV, lights</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Essentials plus pumps</td>
                      <td className="p-3 font-mono">5,000 to 7,500 W</td>
                      <td className="p-3">Adds a sump pump or 240V well pump, microwave, small window AC</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Central air, partial home</td>
                      <td className="p-3 font-mono">9,000 to 12,000 W</td>
                      <td className="p-3">Adds a 3-ton central AC on a large portable unit</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Whole-house standby</td>
                      <td className="p-3 font-mono">18,000 to 24,000 W</td>
                      <td className="p-3">Central AC, electric water heating, and cooking behind an automatic transfer switch</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section: Running Watts vs Starting Watts */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="running-vs-starting-watts"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Running Watts vs. Starting Watts
              </h2>

              <p>
                Running watts are the steady draw. Starting watts are the 1 to 3 second surge a motor needs from a dead stop, often two to three times running power. Resistive loads such as heaters and incandescent lights have no surge.
              </p>

              <div className="overflow-x-auto my-6">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Load</th>
                      <th className="p-3">Running</th>
                      <th className="p-3">Starting</th>
                      <th className="p-3">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Refrigerator (Energy Star)</td>
                      <td className="p-3">150 to 200 W</td>
                      <td className="p-3 text-slate-700 font-semibold">about 1,200 W</td>
                      <td className="p-3 text-slate-600">Compressor motor</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Sump pump, 1/2 HP, 120V</td>
                      <td className="p-3">800 to 1,000 W</td>
                      <td className="p-3 text-slate-700 font-semibold">1,800 to 2,200 W</td>
                      <td className="p-3 text-slate-600">Starts on float switch</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Gas furnace blower, 1/2 HP</td>
                      <td className="p-3">600 to 800 W</td>
                      <td className="p-3 text-slate-700 font-semibold">1,600 to 2,000 W</td>
                      <td className="p-3 text-slate-600">Often the largest surge in an essentials list</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Well pump, 1/2 HP, 240V</td>
                      <td className="p-3">1,000 to 1,200 W</td>
                      <td className="p-3 text-slate-700 font-semibold">2,500 to 3,000 W</td>
                      <td className="p-3 text-slate-600">Needs a 120V/240V generator</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Central AC, 3-ton</td>
                      <td className="p-3">3,200 to 3,800 W</td>
                      <td className="p-3 text-slate-700 font-semibold">7,500 to 9,500 W</td>
                      <td className="p-3 text-slate-600">A soft starter can cut surge to roughly 5,500 to 7,000 W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Microwave oven</td>
                      <td className="p-3">1,200 to 1,500 W</td>
                      <td className="p-3">No surge</td>
                      <td className="p-3 text-slate-600">Electronic load</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-600">
                Typical values only. Check each nameplate, and see the{" "}
                <Link href="/generator-size-calculator" className="text-blue-600 hover:underline">
                  calculator&apos;s appliance library
                </Link>{" "}
                for more loads.
              </p>
              <p>
                Most well pumps run on 240V, so a 120V-only inverter generator cannot power them. Choose a 120V/240V unit with an L14-30 outlet, and have an electrician confirm wire sizing and transfer hardware.
              </p>
            </section>

            {/* Section: How to Calculate Generator Size */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="how-to-calculate-generator-size"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                How to Calculate Generator Size
              </h2>

              <p>
                Add all running watts, then add only the single largest motor surge, because motors rarely start at the same instant. Adding every starting watt oversizes the generator by thousands of watts.
              </p>

              <p>
                Then multiply by 1.25. Manufacturers recommend loading a generator to about 70 to 80 percent of its continuous rating, for engine life, altitude loss, and voltage stability.
              </p>

              <p>
                This is an equipment guideline, not an NEC rule. If several large motors can start together, get an engineering load calculation.
              </p>

              <p>
                The{" "}
                <Link
                  href="/generator-size-calculator"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  generator size calculator
                </Link>{" "}
                runs these steps and lets you edit every wattage.
              </p>
            </section>

            {/* Section: Worked Example */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="worked-example"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Example: Essential Loads in a Storm
              </h2>

              <p>
                The Winter Storm Essentials preset covers a refrigerator, furnace blower, sump pump, microwave, router, lights, and chargers. It totals 2,955 W running. The furnace blower adds the largest single surge, 1,100 W, for a 4,055 W peak and a planning capacity of 5,069 W (about {winterPlanningKwDisplay}).
              </p>

              <p>
                A portable generator rated for 5,500 to 6,500 continuous watts covers that load. Compare the running rating, not the peak rating, with the planning figure.
              </p>

              <div className="my-6 p-5 sm:p-6 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-slate-700">
                    <span>Interactive Load Model</span>
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                    Load this example into the calculator and replace the values with your own appliances.
                  </p>
                </div>
                <Link
                  href="/generator-size-calculator"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-600 text-white font-bold text-xs sm:text-sm hover:bg-blue-700 shadow-sm transition shrink-0 w-full sm:w-auto text-center"
                >
                  <span>Open This {winterPlanningKwDisplay} Storm Scenario in Generator Calculator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </section>

            {/* Section: Square Footage Analysis */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="square-footage"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                What Size Generator for a 1,500, 2,000, or 2,500 Sq Ft House?
              </h2>

              <p>
                Square footage does not set electrical load. Fuel type and equipment do, so two homes of the same size can differ by more than 15,000 watts.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Same 2,000 sq ft</th>
                      <th className="p-3">Gas home</th>
                      <th className="p-3">All-electric home</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Heating</td>
                      <td className="p-3">Furnace fan, about 700 W</td>
                      <td className="p-3">Heat pump with heat strips, 8,000 W or more</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Water heating</td>
                      <td className="p-3">Gas, control power about 50 W</td>
                      <td className="p-3">50-gallon electric, about 4,500 W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Water supply</td>
                      <td className="p-3">City water, none</td>
                      <td className="p-3">Well pump, 1,500 W running, 3,500 W starting</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Cooking</td>
                      <td className="p-3">Gas, igniter about 50 W</td>
                      <td className="p-3">Electric range and oven, about 3,500 W</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Backup size</td>
                      <td className="p-3">About 3,500 to 4,500 W</td>
                      <td className="p-3">About 18,000 to 22,000 W for whole-home backup</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Size from your appliance list, not your floor plan.
              </p>
            </section>

            {/* Section: Portable vs Standby */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="portable-vs-standby"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Portable Generator vs. Whole-House Standby Generator
              </h2>

              <p>
                After estimating watts, choose between a portable unit and a permanently installed standby system.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Feature</th>
                      <th className="p-3">Portable (3 to 12 kW)</th>
                      <th className="p-3">Standby (14 to 26 kW)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Connection</td>
                      <td className="p-3">Cords, or an inlet box with a manual transfer switch or interlock</td>
                      <td className="p-3">Automatic transfer switch at the service panel</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Fuel</td>
                      <td className="p-3">Gasoline, propane, or dual fuel, stored and rotated by you</td>
                      <td className="p-3">Piped natural gas or a large propane tank</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Operation</td>
                      <td className="p-3">Manual: move outdoors, fuel, and start</td>
                      <td className="p-3">Starts and transfers automatically</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Installation</td>
                      <td className="p-3">Licensed electrician for the inlet and switch</td>
                      <td className="p-3">Electrician and gas fitter, usually with permits</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Best for</td>
                      <td className="p-3">Refrigeration, sump pump, furnace fan</td>
                      <td className="p-3">Central AC, medical equipment, all-electric homes</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p>
                Connecting to house wiring requires a transfer switch or interlock under NEC Article 702. To match a 30-amp or 50-amp inlet, convert watts to current with the{" "}
                <Link
                  href="/watts-to-amps-calculator"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Watts to Amps Calculator
                </Link>
                .
              </p>
            </section>

            {/* Section: 200A and 400A Service Sizing */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="service-amp-sizing"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Generator Size for 200 Amp and 400 Amp Service
              </h2>

              <p>
                A 200-amp or 400-amp service rating sets the upper limit of the main panel, not the required generator size. Under NEC Article 702 for optional standby systems, you size the generator from your actual connected loads using a load calculation per NEC Article 220.
              </p>

              <p>
                Most 200A homes draw far less than 48 kW during an outage, so automatic load management lets a smaller standby generator cover essential or whole-house circuits safely.
              </p>

              <div className="overflow-x-auto my-4">
                <table className="w-full text-left text-xs sm:text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Main Service</th>
                      <th className="p-3">Typical Load-Managed Generator</th>
                      <th className="p-3">NEC 702 / 220 Approach</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">200A (240V)</td>
                      <td className="p-3">14 to 22 kW</td>
                      <td className="p-3">Managed essential or whole-house loads with HVAC shedding</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">400A (240V)</td>
                      <td className="p-3">22 to 26 kW (with shedding) or larger</td>
                      <td className="p-3">Dual 200A transfer switches or NEC 220 load calculation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section: Common Sizing Mistakes */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2
                id="sizing-mistakes"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Common Generator Sizing Mistakes
              </h2>

              <div className="space-y-3 my-4">
                <div className="p-4 rounded-lg border border-slate-200 bg-white space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    Overlooking 120V vs. 240V
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Small inverter generators output 120V only. A 240V well pump, central AC, or electric dryer needs a dual-voltage 120V/240V unit.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-white space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    Ignoring altitude
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Thinner air reduces small-engine output. Manufacturers commonly advise derating by about 3% to 3.5% per 1,000 feet, so check the operator manual.
                  </p>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-white space-y-1">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    Using gasoline ratings on propane or natural gas
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Multi-fuel generators typically produce 10% to 20% less power on propane or natural gas. Read the fuel-specific rating on the nameplate.
                  </p>
                </div>
              </div>
            </section>

            {/* Section: Calculator CTA */}
            <section className="border-t border-slate-200 pt-8">
              <div className="bg-white border border-slate-200 border-l-4 border-l-blue-600 text-slate-900 rounded-lg p-6 sm:p-8 space-y-4">
                <h2
                  id="calculator"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 scroll-mt-24"
                >
                  Calculate Your Household Generator Size
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Pick your appliances, edit the wattages, and get running load, peak demand, and planning capacity. For operating cost, use the{" "}
                  <Link href="/generator-fuel-consumption-calculator" className="text-blue-700 font-semibold hover:underline">
                    generator fuel consumption calculator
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
                    href="/calculators"
                    className="px-5 py-3 rounded-lg bg-white text-slate-800 border border-slate-300 font-bold text-sm hover:bg-slate-50 transition"
                  >
                    All Electrical Calculators
                  </Link>
                </div>
              </div>
            </section>

            {/* Section: Safety Considerations */}
            <section className="space-y-4 text-slate-700 leading-relaxed border-t border-slate-200 pt-8">
              <h2
                id="safety"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight scroll-mt-24"
              >
                Critical Generator Safety Rules
              </h2>

              {/* Safety Image with Click-to-Zoom */}
              <div className="space-y-3 my-6">
                <ZoomableArticleImage
                  src="/images/articles/portable-generator-outdoor-safety.webp"
                  alt="Portable dual-fuel inverter generator operating safely outdoors on a gravel driveway well over twenty feet away from home windows and doors"
                  title="Portable Generator Outdoor Placement Safety"
                  caption="Figure 2: Portable generators must operate exclusively outdoors at least 20 feet away from windows, doors, and vents with the exhaust directed away from the building."
                >
                  <Image
                    src="/images/articles/portable-generator-outdoor-safety.webp"
                    alt="Portable dual-fuel inverter generator operating safely outdoors on a gravel driveway well over twenty feet away from home windows and doors"
                    fill
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="object-cover"
                  />
                </ZoomableArticleImage>
              </div>

              <div className="space-y-4">
                <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-5 sm:p-6 space-y-2 text-amber-900">
                  <h3 className="font-bold text-amber-900 text-base flex items-center gap-2">
                    Carbon Monoxide (CDC and CPSC Guidance)
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Portable generator exhaust contains carbon monoxide, a colorless, odorless, lethal gas.
                  </p>
                  <ul className="text-xs sm:text-sm space-y-1 list-disc pl-5">
                    <li>Run generators outdoors only, at least <strong>20 feet (6 meters)</strong> from windows, doors, vents, and air intakes, with the exhaust pointed away.</li>
                    <li>Never run one in a garage, basement, crawlspace, or covered porch, even with doors open.</li>
                    <li>Install battery-backed CO alarms on every living level (NFPA 720).</li>
                  </ul>
                </div>

                <div className="bg-red-50/80 border border-red-200 rounded-lg p-5 sm:p-6 space-y-2 text-red-900">
                  <h3 className="font-bold text-red-800 text-base flex items-center gap-2">
                    Backfeeding and Transfer Equipment (NEC Article 702)
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Never connect a generator to a wall outlet with a male-to-male cord. Backfeeding energizes the utility transformer and downed lines, endangering line crews and risking fire when grid power returns.
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Use an approved manual transfer switch or interlock kit, installed by a licensed electrician.
                  </p>
                </div>
              </div>
            </section>

            {/* Section: Continuous Power Rating Comparison */}
            <ContinuousPowerGuideSection />

            {/* Section: FAQ */}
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
                    <summary className="font-bold text-slate-900 cursor-pointer list-none flex items-center justify-between text-sm sm:text-base">
                      <span>{faq.question}</span>
                      <span className="text-slate-400 group-open:rotate-180 transition-transform text-lg shrink-0 ml-2">
                        ▾
                      </span>
                    </summary>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Section: Related Tools & Internal Links */}
            <section className="space-y-4 border-t border-slate-200 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Related Power &amp; Sizing Tools
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <Link
                  href="/what-size-generator-to-run-a-refrigerator"
                  className="group p-5 rounded-lg bg-white border border-slate-200 hover:border-blue-500 transition space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">
                    What Size Generator to Run a Refrigerator?
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Refrigerator and freezer running watts, startup surge, and cord sizing.
                  </p>
                </Link>

                <Link
                  href="/generator-fuel-consumption-calculator"
                  className="group p-5 rounded-lg bg-white border border-slate-200 hover:border-blue-500 transition space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">
                    Generator Fuel Consumption Calculator
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Estimate gas or propane use per hour and per day.
                  </p>
                </Link>

                <Link
                  href="/watts-to-amps-calculator"
                  className="group p-5 rounded-lg bg-white border border-slate-200 hover:border-blue-500 transition space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">
                    Watts to Amps Calculator
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Check breaker and cord capacity on 120V and 240V circuits.
                  </p>
                </Link>

                <Link
                  href="/ups-battery-backup-calculator"
                  className="group p-5 rounded-lg bg-white border border-slate-200 hover:border-blue-500 transition space-y-2"
                >
                  <h3 className="font-bold text-slate-900 text-sm group-hover:text-blue-600 transition">
                    UPS Runtime Calculator
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Battery runtime for a router or CPAP before the generator starts.
                  </p>
                </Link>
              </div>
            </section>

            {/* Section: Sources & References */}
            <footer className="border-t border-slate-200 pt-8 space-y-3 text-xs text-slate-600">
              <h2 className="font-bold text-slate-700 text-sm">
                Sources &amp; References
              </h2>
              <ul className="space-y-1.5 list-disc pl-5">
                <li>
                  <strong>U.S. Consumer Product Safety Commission (CPSC):</strong>{" "}
                  <span className="italic">Portable generator carbon monoxide hazards and the 20-foot outdoor placement guidance</span>.
                </li>
                <li>
                  <strong>Centers for Disease Control and Prevention (CDC):</strong>{" "}
                  <span className="italic">Carbon monoxide poisoning prevention after disasters and storms</span>.
                </li>
                <li>
                  <strong>NFPA 70 (NEC):</strong>{" "}
                  <span className="italic">Article 702, Optional Standby Systems</span>. <strong>NFPA 720:</strong> <span className="italic">CO detection and warning equipment</span>.
                </li>
                <li>
                  <strong>U.S. Department of Energy (DOE):</strong>{" "}
                  <span className="italic">Energy Saver: Estimating Appliance and Home Electronic Energy Use</span>.
                </li>
                <li>
                  <strong>Manufacturer documentation:</strong>{" "}
                  <span className="italic">Generac, Kohler, Cummins, and Honda Power Equipment sizing and operator manuals</span>, for motor starting surge, load band, and altitude derating.
                </li>
              </ul>
              <p className="text-xs text-slate-600 leading-relaxed">
                These are planning estimates. Have a licensed electrician confirm any installation.
              </p>
            </footer>
      </article>

      {/* Desktop Sticky Table of Contents Sidebar */}
      <aside className="hidden lg:block lg:col-span-4">
        <TableOfContents items={TOC_ITEMS} cluster="generators" />
      </aside>
    </div>
  </div>
</>
  );
}
