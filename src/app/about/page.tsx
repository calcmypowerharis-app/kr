import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { generateBreadcrumbSchema, generateOrganizationSchema } from "@/lib/seo/schema";
import { AUTHOR, generatePersonSchema } from "@/lib/seo/author";
import { SITE_URL } from "@/lib/seo/registry";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us: Mission & Engineering Standards",
  description:
    "Learn about CalcMyPower's mission, engineering calculation methodology, transparent formula baselines, and authoritative US standards (NEC, IEEE, NREL, DOE).",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "About", url: `${SITE_URL}/about` },
  ]);

  const organizationSchema = generateOrganizationSchema();
  const personSchema = generatePersonSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-12">
        <header className="space-y-3 border-b border-slate-200 pb-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-600"
          >
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-800 font-semibold">About</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            About CalcMyPower
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            US electrical, solar, battery backup, and generator sizing calculators for homeowners, off-grid builders, and installers.
          </p>
        </header>

        {/* Author identity */}
        <section id="author" className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Who builds CalcMyPower</h2>
          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <p>
              CalcMyPower is built and maintained by {AUTHOR.name}, a {AUTHOR.jobTitle.toLowerCase()}. {AUTHOR.name} is not a licensed electrician or electrical engineer. The calculators are built from published standards and references, including NEC / NFPA 70, NREL, DOE, EIA, and manufacturer data.
            </p>
            <p>
              Each formula is covered by Vitest unit tests that check results against worked examples from the cited references. Results are planning estimates, so have a licensed electrician confirm any installation.
            </p>
            <p>
              Found a wrong number or an unclear step? Please{" "}
              <Link href="/contact" className="font-semibold text-blue-700 hover:underline">
                report it through the contact page
              </Link>{" "}
              with the page and the figure in question.
            </p>
          </div>
        </section>

        {/* Mission Card */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-lg">
            <h2>Our Publishing Mission</h2>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
            Electrical sizing tools on the modern web are too often buried under generic AI filler or obscured behind black-box marketing forms. CalcMyPower publishes calculators that show their formulas, assumptions, and limits openly. The formulas are published and covered by automated tests.
          </p>
          <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
            Our interactive tools execute client-side in your web browser. You receive immediate answers, interactive sliders, worked examples, and actionable electrical guidelines without paywalls or equipment harvesting.
          </p>
        </div>

        {/* Methodology Standards Grid */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl font-bold text-slate-900">
              <span>Engineering Methodologies and Standards</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Our calculators and guides draw on these US technical sources:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>National Electrical Code (NEC / NFPA 70)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Breaker and conductor sizing applies the 125% continuous-load rule found in 210.19(A)(1), 215.2(A)(1), 210.20(A), and 690.8. Guides also reference conductor ampacity tables and the 3% voltage drop recommendation.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>IEEE Battery Sizing References</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Battery guides reference IEEE Std 485 and Std 1013 as background on sizing. The calculators themselves use chemistry-specific depth of discharge limits and Peukert discharge rate warnings for lead-acid and lithium cells.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>NREL PVWatts &amp; Solar Models</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Solar sizing uses peak sun hour data and system loss assumptions that reference the National Renewable Energy Laboratory (NREL) PVWatts model.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>U.S. DOE &amp; EIA Energy Benchmarks</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Appliance energy estimates and cost calculators reference U.S. Department of Energy guidance and average state electricity prices from the Energy Information Administration.
              </p>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">
            <span>Core Publishing Principles</span>
          </h2>

          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <p>
              <strong>1. Calculator-First Utility:</strong> Interactive tools are the main product. Guides exist to explain the methods and safety rules behind them.
            </p>
            <p>
              <strong>2. Transparent Baseline Assumptions:</strong> Derating factors are shown, not hidden. Assumptions such as inverter efficiency, power factor, or depth of discharge are labeled on the page.
            </p>
            <p>
              <strong>3. Independent Outputs:</strong> We do not accept sponsored changes to calculators or alter sizing results to favor a manufacturer or brand.
            </p>
            <p>
              <strong>4. Safety and Preliminary Planning Disclaimers:</strong> Results are estimates for planning. Wiring involves fire and life-safety hazards, so have a licensed electrician or professional engineer verify any design.
            </p>
          </div>
        </section>

        {/* Editorial and corrections policy */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900">Editorial and Corrections Policy</h2>
          <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
            <p>
              Each calculator formula is covered by unit tests that check results against reference cases, and each page cites the sources behind its assumptions.
            </p>
            <p>
              To report an error, email{" "}
              <a href="mailto:contact@calcmypower.com" className="font-semibold text-blue-700 hover:underline">
                contact@calcmypower.com
              </a>{" "}
              with the page and the figure in question. Pages show a last updated date when their content changes.
            </p>
          </div>
        </section>

        {/* Contact CTA */}
        <div className="p-6 rounded-lg bg-slate-100 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-base">Have Feedback or a Correction?</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Corrections from electricians, engineers, and installers are welcome.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 transition self-start sm:self-auto shrink-0"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </>
  );
}
