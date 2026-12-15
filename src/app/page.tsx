import { Metadata } from "next";
import Link from "next/link";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { QuickPowerChecker } from "@/components/home/QuickPowerChecker";

export const metadata: Metadata = buildPageMetadata({
  title: "CalcMyPower | Power, Energy & Electrical Calculators",
  description:
    "15 free power calculators - generator sizing, battery backup, solar PV and watts to amps, with worked examples and NEC rules. No sign-up.",
  path: "/",
  isRoot: true,
});

const linkFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2";

function ToolCard({
  href,
  name,
  answers,
}: {
  href: string;
  name: string;
  answers: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className={`block h-full rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400 ${linkFocus}`}
      >
        <span className="block text-base font-semibold text-slate-900 underline-offset-2">
          {name}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-slate-600">
          {answers}
        </span>
      </Link>
    </li>
  );
}

function GuideRow({
  href,
  title,
  summary,
}: {
  href: string;
  title: string;
  summary: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className={`block px-4 py-3 hover:bg-slate-50 ${linkFocus} focus-visible:ring-inset focus-visible:ring-offset-0`}
      >
        <span className="block text-base font-semibold text-slate-900">{title}</span>
        <span className="mt-0.5 block text-sm text-slate-600">{summary}</span>
      </Link>
    </li>
  );
}

function Group({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-20">
      <h3 className="mb-3 border-l-4 border-blue-600 pl-3 text-lg font-semibold text-slate-900">
        {title}
      </h3>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </ul>
    </div>
  );
}

export default function Home() {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="space-y-14 py-8 md:py-12">
        <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
                Electrical, Battery Backup &amp; Generator Sizing Calculators
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600">
                Free tools for US homeowners, electricians and solar installers. Each one shows its formula and assumptions.
              </p>
              <p className="text-sm">
                <Link
                  href="/calculators"
                  className={`inline-flex min-h-6 items-center font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 ${linkFocus}`}
                >
                  See all 15 calculators
                </Link>
              </p>
            </div>
            <div className="lg:col-span-7">
              <QuickPowerChecker />
            </div>
          </div>
        </section>

        <section
          id="workbench"
          className="mx-auto max-w-[1320px] space-y-8 px-4 sm:px-6 lg:px-8"
        >
          <h2 className="border-b border-slate-200 pb-3 text-2xl font-bold tracking-tight text-slate-900">
            Calculators by task
          </h2>

          <Group id="size-generator" title="Size a generator">
            <ToolCard
              href="/generator-size-calculator"
              name="Generator Size Calculator"
              answers="How many running and starting watts a backup generator needs for your loads."
            />
            <ToolCard
              href="/generator-fuel-consumption-calculator"
              name="Generator Fuel Consumption"
              answers="How many gallons per hour a generator burns and how long a tank lasts."
            />
          </Group>

          <Group id="battery-backup" title="Battery and backup run time">
            <ToolCard
              href="/ups-battery-backup-calculator"
              name="UPS and Battery Backup Runtime"
              answers="How many hours a battery runs a load after inverter losses and depth of discharge."
            />
            <ToolCard
              href="/battery-capacity-calculator"
              name="Battery Capacity (Ah and Wh)"
              answers="How amp-hours convert to watt-hours, and how much of that is usable."
            />
            <ToolCard
              href="/inverter-size-calculator"
              name="Inverter Size Calculator"
              answers="What continuous and surge wattage an inverter needs, and the DC cable gauge."
            />
          </Group>

          <Group id="solar-system" title="Solar system">
            <ToolCard
              href="/solar-system-size-calculator"
              name="Solar System Size Calculator"
              answers="How many watts of panels cover your monthly usage at your local sun hours."
            />
            <ToolCard
              href="/solar-battery-calculator"
              name="Solar Battery Bank Sizing"
              answers="How large an off-grid or hybrid battery bank must be for your days of autonomy."
            />
            <ToolCard
              href="/solar-charge-controller-calculator"
              name="Solar Charge Controller Sizing"
              answers="What controller amperage and maximum voltage match your array, including cold-weather Voc."
            />
            <ToolCard
              href="/solar-panel-tilt-calculator"
              name="Solar Panel Tilt and Angle"
              answers="What tilt angle suits your latitude for summer, winter and year-round output."
            />
          </Group>

          <Group id="wire-breakers" title="Wire, breakers and conversions">
            <ToolCard
              href="/watts-to-amps-calculator"
              name="Watts to Amps"
              answers="How many amps a load draws on DC, 120V, 240V or three-phase, and the breaker size."
            />
            <ToolCard
              href="/amps-to-watts-calculator"
              name="Amps to Watts"
              answers="How many watts a circuit breaker rating supports, including the continuous-load limit."
            />
            <ToolCard
              href="/voltage-drop-calculator"
              name="Voltage Drop Calculator"
              answers="How much voltage a wire loses over distance and which conductor size keeps it in range."
            />
            <ToolCard
              href="/three-phase-power-calculator"
              name="Three-Phase Power Calculator"
              answers="The kW, kVA and line current of a balanced three-phase load."
            />
          </Group>

          <Group id="electricity-cost" title="Electricity cost">
            <ToolCard
              href="/electricity-use-calculator"
              name="Electricity Usage Calculator"
              answers="How many kWh your appliances use per day and per month."
            />
            <ToolCard
              href="/electricity-cost-calculator"
              name="Electricity Cost Calculator"
              answers="What an appliance or a month of use costs at your rate per kWh."
            />
          </Group>
        </section>

        <section
          id="field-guides"
          className="mx-auto max-w-[1320px] scroll-mt-20 space-y-6 px-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Sizing guides
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Worked examples with the math shown and the code rule cited.
              </p>
            </div>
            <Link
              href="/calculators#sizing-guides"
              className={`inline-flex min-h-6 items-center text-sm font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 ${linkFocus}`}
            >
              Browse all guides
            </Link>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">
              <Link
                href="/solar-panels-series-vs-parallel"
                className={`underline-offset-4 hover:underline ${linkFocus}`}
              >
                Solar Panels Series vs. Parallel: Wiring Guide and Printable Schematics
              </Link>
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
              How series and parallel strings change system voltage, string current and charge controller limits. Includes a two-page wiring reference PDF.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              <Link
                href="/solar-panels-series-vs-parallel"
                className={`inline-flex min-h-6 items-center font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 ${linkFocus}`}
              >
                Read the guide
              </Link>
              <a
                href="/downloads/solar-panel-wiring-diagrams-quick-reference.pdf"
                download="solar-panel-wiring-diagrams-quick-reference.pdf"
                className={`inline-flex min-h-6 items-center font-semibold text-slate-900 underline underline-offset-4 hover:text-blue-700 ${linkFocus}`}
              >
                Download the PDF (289 KB)
              </a>
            </p>
          </div>

          <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
            <GuideRow
              href="/what-size-generator-do-i-need-for-my-house"
              title="What Size Generator Do I Need to Run My House?"
              summary="Starting surge, transfer switches and continuous-load margins, worked through a winter essentials example."
            />
            <GuideRow
              href="/what-size-generator-to-run-a-refrigerator"
              title="What Size Generator to Run a Refrigerator?"
              summary="Starting surge versus running watts for refrigerators and chest freezers."
            />
            <GuideRow
              href="/what-size-generator-for-rv"
              title="What Size Generator for an RV or Camper?"
              summary="30A vs. 50A shore power limits, rooftop AC startup surge, and worked RV load examples."
            />
            <GuideRow
              href="/home-standby-generator-sizes"
              title="Home Standby Generator Sizes: 10 kW to 26 kW+"
              summary="Compare 10 to 26 kW air-cooled and 30 kW+ liquid-cooled standby classes, natural gas vs. LP ratings, and NEC 702."
            />
            <GuideRow
              href="/how-long-will-a-100ah-battery-last"
              title="How Long Will a 100Ah Battery Last?"
              summary="Delivered runtime for common loads on LiFePO4 and lead-acid batteries."
            />
            <GuideRow
              href="/how-many-watts-can-a-15-amp-or-20-amp-circuit-handle"
              title="How Many Watts Can a 15-Amp or 20-Amp Circuit Handle?"
              summary="The 80% continuous-load rule and the wire ampacity behind it."
            />
            <GuideRow
              href="/what-does-ah-mean-on-a-battery"
              title="What Does Ah Mean on a Battery?"
              summary="Why amp-hours need a voltage, and how to convert Ah to Wh."
            />
            <GuideRow
              href="/what-is-a-watt-hour"
              title="What is a Watt-Hour?"
              summary="The difference between power in watts and energy in watt-hours, with household examples."
            />
            <GuideRow
              href="/how-many-amp-hours-do-i-need"
              title="How Many Amp Hours Do I Need for a Battery Bank?"
              summary="Bank capacity from daily watt-hours, days of autonomy, inverter losses and depth of discharge."
            />
            <GuideRow
              href="/how-much-energy-does-a-solar-panel-produce"
              title="How Much Energy Does a Solar Panel Produce?"
              summary="Daily and yearly kWh for a 400W panel across US peak sun hour ranges."
            />
            <GuideRow
              href="/how-to-calculate-solar-panels-for-home"
              title="How to Calculate Solar Panels for Your Home"
              summary="Step-by-step array sizing from 12-month kWh, NREL peak sun hours, and 22% system losses."
            />
            <GuideRow
              href="/how-long-does-it-take-to-charge-a-battery-with-solar-panels"
              title="How Long Does It Take to Charge a Battery with Solar Panels?"
              summary="Recharge hours for 12V, 24V and 48V banks, including controller efficiency and absorption."
            />
          </ul>
        </section>

        <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 border-t border-slate-200 pt-6">
            <h2 className="text-lg font-semibold text-slate-900">How the numbers are built</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Each calculator lists its formula and losses. Continuous loads use the 125% factor from NEC Article 210. Motor starting surge is a separate allowance based on manufacturer data.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              Results are estimates. Have a licensed electrician confirm any install. Read the <Link href="/about" className={`font-semibold text-slate-900 underline underline-offset-2 ${linkFocus}`}>methodology</Link>, <Link href="/contact" className={`font-semibold text-slate-900 underline underline-offset-2 ${linkFocus}`}>contact us</Link>, or see the <Link href="/terms" className={`font-semibold text-slate-900 underline underline-offset-2 ${linkFocus}`}>terms</Link> and <Link href="/privacy" className={`font-semibold text-slate-900 underline underline-offset-2 ${linkFocus}`}>privacy policy</Link>.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
