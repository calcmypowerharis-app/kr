# CalcMyPower Indexing Recovery & Redesign Plan

Date: 2026-12-13. Data source: Google Search Console (sc-domain:calcmypower.com), Bing Webmaster Tools, live crawl of all 31 sitemap URLs.

## 1. What GSC shows

| Bucket | Pages | What it is | Severity |
| :--- | :---: | :--- | :--- |
| Indexed | 7 | `/`, battery-capacity, amps-to-watts, generator-fuel, how-many-amp-hours, what-does-ah-mean, plus old `/how-to-calculate-electricity-bill` | |
| Crawled, currently not indexed | 23 | 21 live pages (most calculators, most guides, `/calculators`) + 2 retired URLs. Validation failed 2026-11-24 | **Critical** |
| Redirect error | 7 | Retired URLs (`/how-many-solar-panels-do-i-need` etc.) | Low. All now resolve in max 2 hops to a 200 (verified as Googlebot). Validation running since 2026-11-19 |
| Page with redirect | 3 | Redirecting variants | None. Expected |
| Discovered, not indexed | 4 | about, contact, privacy, terms | Low. Normal for a new site |

Other facts:
- External links: **0** (GSC Links report). Bing's top recommendation: not enough inbound links from high quality domains.
- Manual actions: none. No penalty.
- Pages were indexed earlier and then dropped: `/electricity-use-calculator` earned 839 impressions at avg position 16 and is now "Crawled, not indexed". Google tested the pages, then pruned them.
- Bing is healthy: 73 clicks, 6.8K impressions. Crawlability is not the problem.
- Technical SEO is clean: 200s, self canonicals, unique titles/descriptions, valid JSON-LD, sitemap, robots, no overflow at 390px.
- Cross-page duplication is low (under 4% shared sentences per page).

## 2. Root cause

"Crawled, currently not indexed" on 21 of 31 real pages is a site-level quality and trust decision, not a technical bug. Contributing causes, in order of weight:

1. **Zero authority.** A domain about 3 months old with no external links. Google indexes a small set from new sites and holds back the rest until other sites vouch for it.
2. **Weak trust signals on a safety topic.** Electrical sizing is close to YMYL. Every page is by "CalcMyPower Technical Publishing": no real person, no bio, no credentials, no editorial accountability.
3. **Unsupported experience claims.** "Practical trade insights ... from real-world installations" appears on 15 pages, and "Field Engineering Notes" badges imply hands-on work that is not documented. This conflicts with Rule 3 and with Google's E-E-A-T guidance.
4. **Text-heavy, hedge-heavy pages.** Calculator pages carry 2,400 to 4,500 words around the tool, and the word "illustrative" appears 103 times and "planning" 171 times. That reads as machine-written and buries the tool.
5. **Template visual signals.** Gradient cards, badge chips ("Instant Utility", "100% Client-Side Calculations", "Pure Math & Code Baselines"), and boilerplate trust strips match the "AI-built site" pattern the anti-slop rules ban.
6. **Edit churn.** Many sitewide meta rewrites on consecutive days (Tasks 26 to 30). Minor, but it adds re-evaluation noise.

What will not fix it: renaming URLs, changing canonicals or redirects, resubmitting the sitemap repeatedly, more pages, bought links.

## 3. Plan

### Phase 1: Trust (week 1)
- Real owner or author identity on `/about` and a byline component: name, role, a short honest background, and a contact. **Needs real information from the owner. Nothing will be invented.**
- Replace "real-world installations" and "Field Engineering Notes" wording with honest framing ("Common sizing mistakes", sourced to NEC, manufacturer manuals, NREL).
- Add an editorial and corrections policy section and a dated changelog for formula changes.
- Make the contact email a `mailto:` link.

### Phase 2: Content tightening (weeks 1 to 3), priority pages first
Priority by past impressions: electricity-use, home, amps-to-watts, generator-size, ups-battery-backup, solar-charge-controller, watts-to-amps, what-size-generator-for-house.
- Calculator above the fold on mobile. Direct answer in 1 to 2 sentences under the H1.
- Cut calculator page text by roughly 40%: remove repeated hedging, merge overlapping sections, keep formula, worked example, assumptions, FAQ, sources.
- One unique asset per page that competitors lack (a computed reference table, for example amps at 120V, 240V and 12V for common loads).
- Keep URLs, titles, canonicals and dates policy unchanged. Update `lastModified` only for real changes.
- Per AGENTS.md this is a rewrite of existing pages: **owner approval required before execution.**

### Phase 3: Anti-slop redesign (weeks 2 to 4)
- One restrained design system: neutral palette with a single accent, no gradients or glass, no badge chips, no decorative icons in headings.
- Homepage: tool-led hero (the Quick Checker), clear calculator grid by job ("Size a generator", "Run time on a battery"), no marketing strips.
- Calculator template: inputs and result first, then formula, worked example, sources. Consistent across all 15 tools.
- Keep the canonical article shell from `/solar-panels-series-vs-parallel`.
- Verify each template at 390px and 1280px. All quality gates must pass.

### Phase 4: Authority (ongoing, highest long-term impact)
- Embeddable calculator widget with an attribution link, offered to solar, RV and off-grid blogs.
- Promote existing linkable assets (wiring diagram PDF, reference tables) to resource pages and communities where they genuinely answer questions.
- Respond to journalist source requests on home backup power and electricity cost topics.
- List the tools in relevant, curated directories. No PBNs, link exchanges or paid links.

### Phase 5: Monetization (after pages are indexed)
- Amazon affiliate boxes only on high-intent pages (generator, battery, inverter, charge controller), matched to the calculated result, with FTC disclosure. No fake testing or ratings.
- **Confirm the Associates tag `thedeskriser2-20` belongs to this site before any affiliate box ships.**
- Fix the PWM result showing an MPPT product match.
- AdSense later, once indexed traffic is steady.

### Measurement
- After phases 1 and 2 ship: URL Inspection, then Request Indexing for the 8 priority pages (one time, not repeatedly).
- Weekly: indexed count, impressions, and a GSC export of the "Crawled, not indexed" list.
- Expect 4 to 12 weeks for Google to re-evaluate. Authority (Phase 4) decides the ceiling.
