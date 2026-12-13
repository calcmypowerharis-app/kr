/**
 * CalcMyPower - Amazon Associates Affiliate Configuration
 *
 * Complies with Rule 11 (Amazon Affiliate Rules):
 * - Central single source of truth for the Amazon Associates tracking ID.
 * - Uses static constants only (no runtime env reads) for static export compatibility.
 * - Supports optional per-cluster tracking IDs with fallback to 'thedeskriser2-20'.
 * - Generates Amazon search URLs with rel="sponsored nofollow noopener noreferrer".
 */

export const AMAZON_ASSOCIATE_TAG = "thedeskriser2-20";

export type AffiliateCluster =
  | "generators"
  | "batteries"
  | "solar"
  | "electrical";

/**
 * Optional per-cluster tracking IDs. Leave empty until created in Associates Central;
 * empty values automatically fall back to AMAZON_ASSOCIATE_TAG.
 */
export const AMAZON_CLUSTER_TAGS: Record<AffiliateCluster, string> = {
  generators: "",
  batteries: "",
  solar: "",
  electrical: "",
};

/**
 * High-intent calculator slugs eligible for affiliate hardware boxes.
 * Conversion and cost tools are intentionally excluded.
 */
export const HIGH_INTENT_AFFILIATE_SLUGS = [
  "generator-size-calculator",
  "generator-fuel-consumption-calculator",
  "battery-capacity-calculator",
  "ups-battery-backup-calculator",
  "inverter-size-calculator",
  "solar-battery-calculator",
  "solar-system-size-calculator",
  "solar-charge-controller-calculator",
] as const;

export function isHighIntentAffiliateSlug(slug?: string): boolean {
  if (!slug) return false;
  return (HIGH_INTENT_AFFILIATE_SLUGS as readonly string[]).includes(slug);
}

export function getAffiliateClusterForSlug(slug?: string): AffiliateCluster {
  switch (slug) {
    case "generator-size-calculator":
    case "generator-fuel-consumption-calculator":
      return "generators";
    case "battery-capacity-calculator":
    case "ups-battery-backup-calculator":
    case "solar-battery-calculator":
      return "batteries";
    case "solar-system-size-calculator":
    case "solar-charge-controller-calculator":
      return "solar";
    case "inverter-size-calculator":
    default:
      return "electrical";
  }
}

export function getAffiliateTagForCluster(cluster?: AffiliateCluster): string {
  if (cluster && AMAZON_CLUSTER_TAGS[cluster]) {
    return AMAZON_CLUSTER_TAGS[cluster];
  }
  return AMAZON_ASSOCIATE_TAG;
}

/**
 * Generates an Amazon keyword search URL tagged with the cluster or default Associate ID.
 */
export function getAmazonSearchUrl(
  query: string,
  cluster?: AffiliateCluster
): string {
  const sanitized = query.trim().replace(/\s+/g, "+");
  const tag = getAffiliateTagForCluster(cluster);
  return `https://www.amazon.com/s?k=${encodeURIComponent(sanitized).replace(/%2B/g, "+")}&tag=${tag}`;
}

/**
 * Standard rel attribute for Amazon affiliate links per Google Search Essentials and FTC guidelines.
 */
export const AMAZON_LINK_REL = "sponsored nofollow noopener noreferrer";

export const AMAZON_DISCLOSURE_TEXT =
  "As an Amazon Associate I earn from qualifying purchases.";
