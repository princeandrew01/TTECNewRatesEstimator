# TTEC Bill Estimator

A small static website that estimates an electricity bill under the current TTEC rates and the proposed increase, and shows the difference in dollars and percent.

**Source:** [TTEC rate hike – Guardian TT](https://www.guardian.co.tt/news/ttec-rate-hike-6.2.2731625.a16836fd17)

> Unofficial estimate based on the published tier rules. Not an official TTEC bill.

## Rates

Rates are charged per unit (kWh), tier by tier. Each tier only applies to the units that fall inside it.

### Current

| Tier | Units | Rate / unit |
|------|-------|-------------|
| 1 | 0 – 400 | $0.26 |
| 2 | 401 – 1,000 (next 600) | $0.32 |
| 3 | Over 1,000 | $0.37 |

### Proposed

| Tier | Units | Rate / unit |
|------|-------|-------------|
| 1 | 0 – 400 | $0.26 |
| 2 | 401 – 1,000 (next 600) | $0.32 |
| 3 | 1,001 – 2,000 (next 1,000) | $0.37 |
| 4 | 2,001 – 2,700 (next 700) | $0.85 |
| 5 | 2,701 – 3,000 (next 300) | $1.00 |
| 6 | 3,001 – 3,500 (next 500) | $1.20 |
| 7 | 3,501 – 6,000 (next 2,500) | $1.40 |
| 8 | Over 6,000 | $1.70 |

### Other charges (both scenarios)

1. Energy charge = sum of the tiers above.
2. Customer charge: **$6.00** added to the energy charge.
3. Tax: **12.5%** of the subtotal, rounded to 2 decimal places.
4. Rebate: bills **under $300** (after tax) get a **35%** rebate, shown as a separate line item.

### Worked example (2,560 units, current rates)

| Item | Amount |
|------|--------|
| Tier 1: 400 × $0.26 | $104.00 |
| Tier 2: 600 × $0.32 | $192.00 |
| Tier 3: 1,560 × $0.37 | $577.20 |
| Customer charge | $6.00 |
| Subtotal | $879.20 |
| Tax (12.5%) | $109.90 |
| **Total** | **$989.10** |

## Pages

- `index.html` – by usage: enter usage, see old bill, new bill and % increase with the full calculation.
- `amount.html` – by amount: enter your bill amount and net arrears, which can be negative (actual bill = amount − net arrears); it works back to your usage and applies the new rates.
- `rates.html` – the tier tables.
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
