#!/usr/bin/env python3
"""
Audit all Amazon search links, ASIN product pages, and manufacturer spec URLs
in src/lib/monetization/product-picks.ts.
Never disables TLS verification.
"""

import re
import sys
import urllib.request
import urllib.error

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
}


def check_url(url: str) -> tuple[int, str]:
    req = urllib.request.Request(url, headers=HEADERS, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, resp.geturl()
    except urllib.error.HTTPError as e:
        return e.code, url
    except Exception as e:
        return 0, str(e)


def main() -> int:
    src = open("src/lib/monetization/product-picks.ts", encoding="utf-8").read()
    asins = re.findall(r'asin:\s*"([A-Z0-9]{10})"', src)
    specs = re.findall(r'specSourceUrl:\s*\n?\s*"(https://[^"]+)"', src)

    print(f"Found {len(asins)} ASINs and {len(specs)} specSourceUrls.")
    print("\n--- Amazon ASIN Checks ---")
    for asin in asins:
        url = f"https://www.amazon.com/dp/{asin}?tag=thedeskriser2-20"
        code, final = check_url(url)
        print(f"{asin}: HTTP {code} ({final})")

    print("\n--- Manufacturer Spec URL Checks ---")
    for spec in specs:
        code, final = check_url(spec)
        print(f"HTTP {code}: {spec}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
