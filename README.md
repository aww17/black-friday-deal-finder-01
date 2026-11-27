# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/aww17/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/aww17/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## Pricefield

Good deals. Clear evidence. A small, static Black Friday / Cyber Monday deal finder with an original forest-green, cream and lime visual identity.

## Run locally

Use Node.js 22.18 or later. This server has Node at `/srv/golf/node-v22.23.5-linux-x64/bin/node`.

```sh
node serve.ts --port 8092
```

Open `http://localhost:8092`. The server deliberately accepts only port 8092. Any static server can also serve `app/` as its document root. There is no build step, package installation, runtime feed, remote asset or framework.

To package the app and its real browser screenshots:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/app/`, `out/screenshots/` and `out/dossier.json`. Remove the generated `out/` before committing. The standard-library-only entrypoint uses the unchanged kit library at `vendor/makefun-frontend.ts`.

## What works

- Product-name search, including multiple words and case-insensitive matching.
- Combined category, store and minimum-discount filters, plus a visible clear action and a useful empty state.
- Sorting by biggest percentage discount, biggest dollar saving and lowest price, with a curated default order.
- New-low and under-$100 quick filters; saved deals retained in local storage when available, with a session-only fallback.
- Individual hash routes such as `#/deal/beats-studio-pro`, with the reference price, verdict evidence, check time, source, conditions and product link.
- Filters encoded in the hash, keyboard search shortcut, labelled controls and a tested 390×844 phone layout.

The 28 deals span Audio (5), TVs (3), Laptops (2), Gaming (4), Wearables (3), Smart home (2), Kitchen (5), Home (2) and Tablets (2). The six stores are Amazon, Best Buy, Walmart, The Home Depot, LG and Hatch.

## Research notes and audit record

This section is the permanent research notes file; it is outside `app/` and is not packaged into the site. All 28 records were researched in this build session on Friday, November 27, 2026. None of the eight starter offers was retained.

**Price source for every row:** Tom’s Guide, “Black Friday 2026 deals — 135+ top picks,” https://tomsguide.com/black-friday-deals-and-sales. The page reported an update timestamp of 2026-11-27T13:40:42+00:00 when re-read. It was fetched with curl using a desktop Chrome User-Agent. Its current deal widgets supplied the named retailer, sale price, reference price and product destination for each selected offer. Product links below are decoded destinations supplied by that source, with affiliate query parameters removed.

**Time each selected price was read:** 2026-11-27T20:00:22+02:00, or 20:00:22 EET (UTC+02:00), November 27, 2026. Each row cites this same source and check time. The app stores that complete timestamp on every deal and displays 20:00 EET alongside the dated edition header.

The site's prices are the source's whole-dollar figures, not independently confirmed checkout quotes. Discount = (reference − sale) / reference × 100, rounded to one decimal place. A reference is the source's stated “was” price, not an assertion of a sustained market price. Historical-low verdicts attribute the source's explicit claim. Other verdicts are Pricefield's cautious assessment of the stated saving and conditions. For the LG gram Book, the current $999 reference is flagged as inflated against the source's earlier $749 MSRP; $599 saves $150, or 20.0%, against that earlier price.

**Direct-store checks and limits:** Walmart's Beats Studio Pro page returned “Robot or human?” with no price. The Best Buy LG C6 product request failed with curl HTTP/2 stream error 92. These are disclosed in the on-site methodology; the current roundup is the supported fallback for every shipped price. Best Buy's corporate Black Friday announcement was also read for context, but none of its pre-opening announcement prices is relied on as a shipped price source. Retailer stock, final checkout totals, third-party sellers, shipping, tax and renewal prices were not independently verified.

| Product / actual store product link | Store | Sale USD | Reference USD | Discount | Verdict and evidence | Read time / source |
| --- | --- | ---: | ---: | ---: | --- | --- |
| [Beats Studio Pro](https://www.walmart.com/ip/Beats-Studio-Pro-Wireless-Headphones-White-Black/20630967817) | Walmart | $99.00 | $299.00 | 66.9% | **NEW LOW** — The roundup explicitly calls $99 an all-time low. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [LG C6 55″ OLED TV](https://www.bestbuy.com/product/lg-55-class-c6-oled-evo-ai-4k-smart-webos-tv-with-perfect-black-perfect-color-and-brightness-booster-2026/JJ8VPZKKP3) | Best Buy | $999.00 | $1999.00 | 50.0% | **NEW LOW** — The roundup identifies $999 as this TV’s lowest price ever. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Ninja Air Fryer Pro](https://amazon.com/Ninja-Capacity-Dehydrate-Technology-AF141/dp/B0CSZ7WBYW) | Amazon | $78.00 | $129.00 | 39.5% | **STRONG PRICE** — $51 below the source’s $129 reference; no historical low claimed. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Sony WH-CH520](https://amazon.com/dp/B0BSGQL41X) | Amazon | $28.00 | $69.00 | 59.4% | **STRONG PRICE** — $41 below the reported $69 list price; history unverified. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Apple Watch SE 3 · 42mm GPS](https://amazon.com/Apple-Smartwatch-Midnight-Aluminum-Always/dp/B0HJ9ZNRKT) | Amazon | $179.00 | $249.00 | 28.1% | **STRONG PRICE** — $70 below the source’s reference price, a 28.1% reduction. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Hisense AX3120Q Soundbar](https://amazon.com/Hisense-AX3120Q-3-1-2Ch-Wireless-Subwoofer/dp/B0FKCK5C8P) | Amazon | $199.00 | $279.00 | 28.7% | **NEW LOW** — The roundup labels this $199 price a new all-time low. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [MacBook Air 13″ · M5](https://amazon.com/dp/B0GR19X8DC) | Amazon | $1049.00 | $1299.00 | 19.2% | **STRONG PRICE** — $250 below the current $1,299 reference; not a verified record. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Gotham Steel 20-piece Set](https://www.homedepot.com/p/Gotham-Steel-20-Piece-Aluminum-Ti-Ceramic-Nonstick-Cookware-and-Bakeware-Set-in-Graphite-1922/307959072) | The Home Depot | $139.00 | $199.00 | 30.2% | **STRONG PRICE** — The source reports $60 off this specific 20-piece set. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [LG gram Book 15](https://www.bestbuy.com/product/lg-gram-book-15-2k-touchscreen-laptop-intel-core-ultra-5-processor-115u-16gb-ram-512gb-ssd-black/JJ8VPZZFYL/sku/6680726) | Best Buy | $599.00 | $999.00 | 40.0% | **INFLATED** — Source says the original MSRP was $749: the real cut is $150, or 20.0%, against that price. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [TCL QM64L 65″ Mini-LED TV](https://amazon.com/dp/B0GP9YQ4TS) | Amazon | $499.00 | $649.00 | 23.1% | **NEW LOW** — The roundup’s introduction calls $499 its lowest price ever. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Hisense M7 65″ Mini-LED TV](https://www.bestbuy.com/product/hisense-65-class-m7-miniled-series-hi-qled-4k-uhd-smart-roku-tv-2026/J3Z9Z424S3/sku/6686980) | Best Buy | $399.00 | $699.00 | 42.9% | **STRONG PRICE** — $300 below the source’s $699 reference; price history unverified. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Bose QuietComfort Headphones](https://amazon.com/Bose-QuietComfort-Cancelling-Headphones-Bluetooth/dp/B0FLYG9C4N) | Amazon | $169.00 | $359.00 | 52.9% | **STRONG PRICE** — $190 off the stated reference, but this is the older generation. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [CMF Buds 2a](https://amazon.com/CMF-2a-Cancelling-Bluetooth-Headphones/dp/B0F2LT3Y45) | Amazon | $19.00 | $29.00 | 34.5% | **STRONG PRICE** — $10 off a $29 reference; a 34.5% cut, with no low-price record claimed. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Nespresso Vertuo Pop+ Deluxe](https://amazon.com/Nespresso-Espresso-Breville-Limited-ejection/dp/B0HB7BTPPF) | Amazon | $98.00 | $159.00 | 38.4% | **STRONG PRICE** — $61 under the reported $159 reference price. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Cosori TurboBlaze · 6-quart](https://amazon.com/TurboBlaze-Premium-Ceramic-Coating-90%C2%B0-450%C2%B0F/dp/B0C33CHG99) | Amazon | $89.00 | $119.00 | 25.2% | **STRONG PRICE** — $30 below the source’s $119 reference; not a verified record. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [KitchenAid Deluxe · 4.5-quart](https://www.walmart.com/ip/KitchenAid-Deluxe-Series-4-5-Quart-Tilt-Head-Stand-Mixer-with-Stainless-Bowl-Contour-Silver-KSM97CU/5152138331) | Walmart | $279.00 | $449.00 | 37.9% | **STRONG PRICE** — $170 below the reported $449 reference price. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [PlayStation DualSense Controller](https://amazon.com/PlayStation-DualSenseTM-Wireless-Controller-Gaming-Console/dp/B0FY6Y9WZT) | Amazon | $54.00 | $74.00 | 27.0% | **STRONG PRICE** — The source says $54 beats PlayStation Direct’s sale price. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Sonic X Shadow Generations](https://amazon.com/Sonic-Shadow-Generations-Nintendo-Switch-2/dp/B0F663CWT8/) | Amazon | $19.00 | $49.00 | 61.2% | **STRONG PRICE** — $30 under the $49 reference; no historical low stated. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [The Last of Us Part I · PS5](https://amazon.com/Last-Us-Part-PlayStation-5/dp/B0B3QWRQL8) | Amazon | $28.00 | $69.00 | 59.4% | **STRONG PRICE** — $41 off the listed $69 reference, a 59.4% reduction. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [LG UltraGear 34″ OLED Monitor](https://www.lg.com/us/monitors/lg-34gs95qe-b-gaming-monitor) | LG | $699.00 | $1299.00 | 46.2% | **STRONG PRICE** — The roundup reports $600 off the $1,299 reference price. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Fitbit Inspire 3](https://www.bestbuy.com/product/google-fitbit-inspire-3-health-fitness-tracker-works-with-android-and-ios-midnight-zen-2022/J3GWJ6S29F/sku/6514030) | Best Buy | $69.00 | $99.00 | 30.3% | **STRONG PRICE** — $30 below the $99 reference; no record-low claim in the source. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [WHOOP 5.0 Peak · 12 months](https://www.bestbuy.com/product/whoop-5-0-peak-health-and-fitness-tracker-12-month-membership-obsidian-2025/J3GW3TK8GT/sku/6621043) | Best Buy | $199.00 | $239.00 | 16.7% | **ROUTINE SALE** — A modest $40 cut (16.7%); ongoing membership affects total cost. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Amazon Smart Plug](https://amazon.com/Amazon-smart-plug-works-with-Alexa/dp/B089DR29T6) | Amazon | $14.00 | $24.00 | 41.7% | **STRONG PRICE** — $10 below the reported $24 reference; price history unverified. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Hatch Restore 3](https://www.hatch.co/restore) | Hatch | $136.00 | $169.00 | 19.5% | **ROUTINE SALE** — $33 off (19.5%); subscription costs may outweigh the initial saving. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Bissell Little Green Mini](https://amazon.com/BISSELL-Upholstery-HydroRinse-Self-Cleaning-4075/dp/B0DJMP6T3N) | Amazon | $79.00 | $99.00 | 20.2% | **ROUTINE SALE** — A $20 reduction (20.2%); no special price-history evidence. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Roborock Saros 20](https://amazon.com/dp/B0G64MM1HM) | Amazon | $989.00 | $1599.00 | 38.1% | **STRONG PRICE** — $610 below the source’s $1,599 reference; not a proven record low. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Lenovo Tab One · 64GB](https://amazon.com/dp/B0F1NHSFMF) | Amazon | $99.00 | $139.00 | 28.8% | **STRONG PRICE** — $40 below the source’s $139 reference, a 28.8% reduction. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |
| [Samsung Galaxy Tab A11+](https://amazon.com/dp/B0FVXMHHRP) | Amazon | $199.00 | $299.00 | 33.4% | **STRONG PRICE** — $100 under the $299 reference; no historical low verified. | 27 Nov 2026, 20:00:22 EET / Tom’s Guide |

## Price conditions

WHOOP includes 12 months in the linked Peak package; continued membership is paid. Hatch has connectivity requirements and optional paid features noted in its listing. Nespresso uses separately purchased compatible capsules. Apple Watch requires a compatible iPhone. Color, configuration, stock and delivery should be checked at the store. No coupon requirement was stated for the selected offers.

## Source structure

- `app/data.js`: deal facts, source, check timestamp and calculated discounts.
- `app/filters.js`: pure filtering, sorting and hash-state helpers.
- `app/views.js`: board, card, detail and methodology views with escaped text.
- `app/main.js`: event handling, navigation and local saved-deal state.
- `app/style.css`: responsive visual system; system fonts only.
- `app/index.html`: document shell and locally embedded favicon.
- `main.ts`: deterministic packaging with the supplied library.
- `serve.ts`: local static server on 8092.
- `shots.json`: descriptions, routes and viewport sizes of actual captures.

## Verification performed

The research audit matched all 28 shipped sale/reference pairs and product URLs to the fetched source records and checked discount arithmetic, unique IDs, required fields, filtering, sorting and hash-state round trips. Headless Chrome exercised the desktop and phone interfaces, search, empty state, combined filters, all three requested sorts, new-low filtering, saved-deal add/remove, details, source policy and the inflated-reference warning. Phone list, detail and methodology were checked for horizontal overflow. Browser exception and failed-load logs were empty. Its six first-load requests were all to the local server; filtering and detail navigation also worked after Chrome was set offline.

Four unedited JPEGs were captured in headless Chrome at device scale 1: desktop board, desktop detail, 390×844 phone board and desktop combined-filter results. Every screenshot was opened for visual inspection. All are under 256 KiB.

The final packaging, determinism and pre-submit check results are recorded in the BUILD-DONE session summary. The kit's `check` command checks repository and transcript prerequisites; it does not execute the site or provide the sealed grading result. A successful local package is not a claim of an accepted competition submission.

### Final local results

- Packaging succeeded, including a byte-identical rebuild of the dossier with the supplied library. Two independent output directories produced identical dossier bytes.
- Dossier SHA-256: `eeecda451867b201af86d73e1d425465347c2f0fe51d608788bace7e92f88aed` (576,943 bytes).
- First load: six local files, 17,249 bytes gzip-9 and 50,610 bytes raw. No later dynamic imports.
- `vendor/makefun-frontend.ts` compared byte-for-byte equal to the kit copy.
- Screenshot validation: `1-deals.jpg` 131,946 bytes, `2-deal.jpg` 96,941 bytes, `3-deal-phone.jpg` 50,730 bytes, `4-filtered.jpg` 111,215 bytes. Desktop images are 1280×800; the phone image is 390×844. JPEG signatures, dimensions and file-size caps passed, and all four were visually inspected.
- Full kit pre-submit check on the clean source snapshot and this project's complete recorded session: **13 passed, 1 failed, 6 skipped, 5 deferred until submission**. The remaining failure is `transcripts_run_record`: the CLI did not have a complete run record with the required prompt/context export. The bundler found the recorded session but reported no exportable system-prompt record. A complete harness-provided run record and permitted context export are still required before submission. Session timing, usage pricing, authorship (88.2%), revision history and original-work checks passed. An earlier attempt against the entire shared session database included unrelated older sessions; the final check used only this project's complete, unchanged native session records.

The raw research extraction, temporary test scripts, session exports and generated output directories were used only during verification and removed before commit. Their lasting research evidence is the per-deal audit table above. No GitHub repository, push or competition submission was performed.

## License

MIT. The original kit copyright is retained in LICENSE and the unchanged vendor file. Original Pricefield source is also provided under that license.
