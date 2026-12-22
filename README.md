# TTEC Bill Estimator

A small static website that estimates an electricity bill under the current TTEC rates and the new electricity surcharge, and shows the difference in dollars and percent.

**Source:** [TTEC rate hike – Guardian TT](https://www.guardian.co.tt/news/ttec-rate-hike-6.2.2731625.a16836fd17)

> Unofficial estimate based on the published tier rules. Not an official TTEC bill.

## How the new rates work

The existing rates are unchanged and are still taxed. The increase is a separate **electricity surcharge** that is added on top of the existing bill. It is **not taxed** and the first 2,000 units are not charged.

**New bill = current bill + electricity surcharge**

### Current rates (taxed)

Charged per unit (kWh), tier by tier. Each tier only applies to the units that fall inside it.

| Tier | Units | Rate / unit |
|------|-------|-------------|
| 1 | 0 – 400 | $0.26 |
| 2 | 401 – 1,000 (next 600) | $0.32 |
| 3 | Over 1,000 | $0.37 |

1. Energy charge = sum of the tiers above.
2. Customer charge: **$6.00** added to the energy charge.
3. Tax: **12.5%** of the subtotal, rounded to 2 decimal places.
4. Rebate: bills **under $300** (after tax) get a **35%** rebate, shown as a separate line item.

### Electricity surcharge (new, not taxed)

| Tier | Units | Rate / unit |
|------|-------|-------------|
| 1 | 0 – 2,000 | $0.00 (no charge) |
| 2 | 2,001 – 2,700 (next 700) | $0.85 |
| 3 | 2,701 – 3,000 (next 300) | $1.00 |
| 4 | 3,001 – 3,500 (next 500) | $1.20 |
| 5 | 3,501 – 6,000 (next 2,500) | $1.40 |
| 6 | Over 6,000 | $1.70 |

The surcharge is added to the bill after tax and rebate, with no tax on it.

### Worked example (2,560 units)

| Item | Amount |
|------|--------|
| Tier 1: 400 × $0.26 | $104.00 |
| Tier 2: 600 × $0.32 | $192.00 |
| Tier 3: 1,560 × $0.37 | $577.20 |
| Customer charge | $6.00 |
| Subtotal | $879.20 |
| Tax (12.5%) | $109.90 |
| **Current bill** | **$989.10** |
| Surcharge: 560 × $0.85 | $476.00 |
| **New bill** | **$1,465.10** |

## Pages

- `index.html` – by usage: enter usage, see old bill, new bill and % increase with the full calculation.
- `amount.html` – by amount: enter your bill amount and net arrears, which can be negative (actual bill = amount − net arrears); it works back to your usage and adds the new electricity surcharge.
- `rates.html` – the current rate tiers and the surcharge tiers.
- `examples.html` – typical increases from 1,500 units in steps of 500.

## Changing the rates

All rates and charges live in [`config.js`](config.js). Edit it and refresh; every page updates.

## Running locally

No build step. Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Hosting on GitHub Pages

Push to GitHub, then **Settings → Pages**, choose branch `main` and folder `/ (root)`.
