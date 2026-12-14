import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  AMAZON_ASSOCIATE_TAG,
  AMAZON_LINK_REL,
  HIGH_INTENT_AFFILIATE_SLUGS,
  getAmazonSearchUrl,
  isHighIntentAffiliateSlug,
} from "@/config/affiliate";
import { HARDWARE_CATALOG } from "@/lib/monetization/hardware-catalog";
import { CALCULATOR_REGISTRY } from "@/lib/seo/registry";

const SRC_DIR = path.resolve(process.cwd(), "src");

function walkFiles(dir: string, exts = [".ts", ".tsx"]): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "__tests__" || entry.name === "node_modules") continue;
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

/**
 * Explicit allowlist for legitimate negations of banned experience claims.
 * Every entry must state the reason it is permitted under Rule 30.
 */
const BANNED_PHRASE_ALLOWLIST: { file: string; phrase: string; reason: string }[] = [
  // Example: { file: "src/app/about/page.tsx", phrase: "we do not test products", reason: "Explicit disclaimer of no product testing" },
];

describe("Rule 30: Monetization Integrity and White-Hat Growth", () => {
  it("1. forbids static $digit prices anywhere in monetization data or components", () => {
    const monFiles = [
      ...walkFiles(path.join(SRC_DIR, "lib", "monetization")),
      ...walkFiles(path.join(SRC_DIR, "components", "monetization")),
    ];
    expect(monFiles.length).toBeGreaterThan(0);

    const hits: string[] = [];
    for (const file of monFiles) {
      const content = fs.readFileSync(file, "utf8");
      const matches = content.match(/\$\d/g);
      if (matches) {
        hits.push(`${path.relative(SRC_DIR, file)}: ${matches.join(", ")}`);
      }
    }
    expect(hits).toEqual([]);
  });

  it("2. enforces approved Associate tag and sponsored+nofollow rel on all Amazon links", () => {
    expect(AMAZON_ASSOCIATE_TAG).toBe("thedeskriser2-20");
    expect(AMAZON_LINK_REL).toContain("sponsored");
    expect(AMAZON_LINK_REL).toContain("nofollow");
    expect(AMAZON_LINK_REL).toContain("noopener");

    for (const cluster of Object.values(HARDWARE_CATALOG)) {
      for (const item of cluster.items) {
        const url = getAmazonSearchUrl(item.searchQuery);
        expect(url).toContain("tag=thedeskriser2-20");
      }
    }
  });

  it("3. gates affiliate boxes strictly to HIGH_INTENT_AFFILIATE_SLUGS", () => {
    const highSet = new Set<string>(HIGH_INTENT_AFFILIATE_SLUGS);
    for (const calc of CALCULATOR_REGISTRY) {
      expect(isHighIntentAffiliateSlug(calc.slug)).toBe(highSet.has(calc.slug));
    }
    expect(isHighIntentAffiliateSlug("about")).toBe(false);
    expect(isHighIntentAffiliateSlug("contact")).toBe(false);
    expect(isHighIntentAffiliateSlug("privacy")).toBe(false);
    expect(isHighIntentAffiliateSlug("terms")).toBe(false);

    // Ensure non-high-intent calculator pages/components do not render ResultHardwareMatchBar
    const excludedCalcFiles = [
      "WattsToAmpsCalculator.tsx",
      "AmpsToWattsCalculator.tsx",
      "ThreePhasePowerCalculator.tsx",
      "VoltageDropCalculator.tsx",
      "ElectricityCostCalculator.tsx",
      "ElectricityUseCalculator.tsx",
      "SolarPanelTiltCalculator.tsx",
    ];
    for (const fname of excludedCalcFiles) {
      const content = fs.readFileSync(
        path.join(SRC_DIR, "components", "calculators", fname),
        "utf8"
      );
      expect(content).not.toContain("ResultHardwareMatchBar");
      expect(content).not.toContain("RecommendedHardwareBox");
    }
  });

  it("4. forbids AggregateRating or Review schema anywhere in src/", () => {
    const allFiles = walkFiles(SRC_DIR);
    const hits: string[] = [];
    for (const file of allFiles) {
      const content = fs.readFileSync(file, "utf8");
      if (/AggregateRating|"@type"\s*:\s*"Review"|'@type'\s*:\s*'Review'/.test(content)) {
        hits.push(path.relative(SRC_DIR, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it("5. forbids unbacked experience and editorial superlative phrases in src/app and src/components", () => {
    const bannedPatterns = [
      /we tested/i,
      /our tests/i,
      /hands-on/i,
      /we installed/i,
      /in our testing/i,
      /editor's choice/i,
      /top pick/i,
    ];
    const targetFiles = [
      ...walkFiles(path.join(SRC_DIR, "app")),
      ...walkFiles(path.join(SRC_DIR, "components")),
    ];

    const hits: string[] = [];
    for (const file of targetFiles) {
      const rel = path.relative(process.cwd(), file).replace(/\\/g, "/");
      const content = fs.readFileSync(file, "utf8");
      for (const rx of bannedPatterns) {
        const m = content.match(rx);
        if (m) {
          const isAllowed = BANNED_PHRASE_ALLOWLIST.some(
            (a) => a.file === rel && content.toLowerCase().includes(a.phrase.toLowerCase())
          );
          if (!isAllowed) {
            hits.push(`${rel}: matched "${m[0]}"`);
          }
        }
      }
    }
    expect(hits).toEqual([]);
  });
});
