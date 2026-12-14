import { Metadata } from "next";
import Link from "next/link";
import { EmbedCodeCopyBox } from "@/components/embed/EmbedCodeCopyBox";

const EMBED_SNIPPET = `<iframe
  src="https://calcmypower.com/embed/generator-size"
  title="CalcMyPower Generator Size Calculator"
  width="100%"
  height="680"
  loading="lazy"
  style="border: 1px solid #e2e8f0; border-radius: 8px;"
></iframe>`;

export const metadata: Metadata = {
  title: "Embed Generator Size Calculator Widget",
  description:
    "Embed the free CalcMyPower generator size calculator on your solar, RV, or home backup blog with a single iframe snippet.",
  alternates: {
    canonical: "https://calcmypower.com/embed",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function EmbedPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <header className="space-y-3 border-b border-slate-200 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Embed the Generator Size Calculator
        </h1>
        <p className="text-base text-slate-700 leading-relaxed">
          Add our interactive generator sizing tool to your solar, RV, or home backup guide. Readers can pick appliances, adjust quantities, and see total running watts, peak startup surge, and a 25% headroom recommendation without leaving your page.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Copy the HTML snippet below into any page or blog post. The widget runs client-side, adapts down to mobile screens, and links back to the full{" "}
          <Link href="/generator-size-calculator" className="text-blue-700 font-semibold hover:underline">
            Generator Size Calculator
          </Link>
          .
        </p>
      </header>

      <EmbedCodeCopyBox snippet={EMBED_SNIPPET} />

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Live Preview</h2>
        <iframe
          src="/embed/generator-size"
          title="CalcMyPower Generator Size Calculator Preview"
          width="100%"
          height="680"
          loading="lazy"
          className="w-full rounded-lg border border-slate-200 bg-white"
        />
      </section>
    </div>
  );
}
