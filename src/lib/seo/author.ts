/**
 * Single source of truth for the CalcMyPower author identity.
 * Only verified facts belong here: name and job title.
 * Do not add credentials, employers, locations, or profiles without owner confirmation.
 * This file must not import from registry.ts (registry re-exports from here).
 */

const AUTHOR_SITE_URL = "https://calcmypower.com";

export const AUTHOR = {
  name: "Muhammad Haris",
  jobTitle: "Software Engineer",
  url: `${AUTHOR_SITE_URL}/about`,
  path: "/about",
  sameAs: [] as readonly string[],
} as const;

export const AUTHOR_ID = `${AUTHOR_SITE_URL}/about#author`;

/** Person node used for Article and WebApplication author fields. */
export function generateAuthorPersonNode() {
  return {
    "@type": "Person" as const,
    "@id": AUTHOR_ID,
    name: AUTHOR.name,
    jobTitle: AUTHOR.jobTitle,
    url: AUTHOR.url,
    ...(AUTHOR.sameAs.length > 0 ? { sameAs: [...AUTHOR.sameAs] } : {}),
  };
}

/** Standalone Person JSON-LD for the About page. */
export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    ...generateAuthorPersonNode(),
  };
}
