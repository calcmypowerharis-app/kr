import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { generateBreadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/registry";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us: Support & Editorial Inquiries",
  description:
    "Contact the CalcMyPower engineering and publishing team for technical feedback, formula suggestions, errata corrections, or editorial inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Contact Us", url: `${SITE_URL}/contact` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
            <span className="text-slate-800 font-semibold">Contact Us</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Contact CalcMyPower
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Get in touch with CalcMyPower for formula feedback, calculation suggestions, corrections, or partnership inquiries.
          </p>
        </header>

        {/* Primary Contact Channel Card */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-semibold text-lg">
            <h2>Direct Email Channel</h2>
          </div>
          <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
            For all editorial, calculation, and technical support inquiries, please email:
          </p>
          <a
            href="mailto:contact@calcmypower.com"
            className="inline-block p-4 rounded-lg bg-white border border-slate-300 text-base sm:text-lg font-mono font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition"
          >
            contact@calcmypower.com
          </a>
          <div className="flex items-center gap-2 text-xs text-slate-600 pt-1">
            <span>We aim to reply within a few business days.</span>
          </div>
        </div>

        {/* Categories of Inquiry */}
        <section className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              <span>Inquiry Categories We Prioritize</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              To expedite routing, include the topic in your email subject line:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>Technical Errata</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Found a typo, outdated NEC code edition, or numerical discrepancy in a formula? We review reported corrections and update the page when confirmed.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>Tool Suggestions</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Need a specific electrical conversion, battery chemistry preset, or generator sizing scenario? Tell us which tools would save you time.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
              <div className="font-semibold text-slate-900 text-sm">
                <span>Editorial &amp; Rights</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                For educational citations, syndication, privacy requests, or media inquiries, email us with the details.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer Note */}
        <div className="p-5 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-600 space-y-2">
          <p className="font-semibold text-slate-800">
            Electrical Consultation Note:
          </p>
          <p className="leading-relaxed">
            We can explain our formulas and code references, but we cannot provide certified electrical engineering reviews, stamped drawings, or legal site-specific installation advice for individual properties. Please consult a local licensed electrical contractor for physical wiring work.
          </p>
        </div>
      </div>
    </>
  );
}
