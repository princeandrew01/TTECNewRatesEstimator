// Calculation logic. All rates live in config.js.

// Work in cents to avoid floating point drift.
const toCents = (n) => Math.round(n * 100);
const fmt = (cents) =>
  "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Add from/to bounds to a tier list.
function withBounds(tiers) {
  let start = 0;
  return tiers.map((t) => {
    const from = start;
    const to = t.size === null ? null : start + t.size;
    if (to !== null) start = to;
    return { ...t, from, to };
  });
}

// Units and cost falling in each tier for a given usage.
function tierLines(tiers, usage) {
  return withBounds(tiers).map((t) => {
    const upper = t.to === null ? usage : Math.min(usage, t.to);
    const units = Math.max(0, upper - t.from);
    return { ...t, units, cents: Math.round(units * t.rate * 100) };
  });
}

// The existing bill: tiers + customer charge, taxed, with the low-bill rebate.
function calculate(tiers, usage) {
  const lines = tierLines(tiers, usage);
  const energy = lines.reduce((s, l) => s + l.cents, 0);
  const customer = toCents(CONFIG.customerCharge);
  const subtotal = energy + customer;
  const tax = Math.round(subtotal * CONFIG.taxRate);
  const beforeRebate = subtotal + tax;
  const rebate =
    beforeRebate < toCents(CONFIG.rebateThreshold) ? Math.round(beforeRebate * CONFIG.rebateRate) : 0;
  return { lines, energy, customer, subtotal, tax, beforeRebate, rebate, surcharge: 0, total: beforeRebate - rebate };
}

const calcOld = (usage) => calculate(CONFIG.current, usage);
// New bill = the existing taxed bill + the untaxed electricity surcharge.
function calcNew(usage) {
  const base = calculate(CONFIG.current, usage);
  const surchargeLines = tierLines(CONFIG.surcharge, usage);
  const surcharge = surchargeLines.reduce((s, l) => s + l.cents, 0);
  return { ...base, surchargeLines, surcharge, total: base.total + surcharge };
}

function tierLabel(t) {
  return t.to === null ? `Over ${t.from.toLocaleString()}` : `${t.from.toLocaleString()} – ${t.to.toLocaleString()}`;
}

// Every tier is always listed; the summary block is pushed to the bottom of the panel.
function breakdown(r) {
  const rowsFor = (lines) => lines.map((l) => l.units > 0
    ? `<tr><td>${tierLabel(l)}</td><td>${l.units.toLocaleString()} × $${l.rate.toFixed(2)}</td><td>${fmt(l.cents)}</td></tr>`
    : `<tr class="zero"><td>${tierLabel(l)}</td><td>–</td><td>–</td></tr>`).join("");
  const surchargeTable = r.surchargeLines
    ? `<table class="surtable"><tr><th colspan="3" class="sub">Electricity surcharge (not taxed)</th></tr>${rowsFor(r.surchargeLines)}</table>`
    : "";
  const row = (label, v, cls = "") => `<tr class="${cls}"><td colspan="2">${label}</td><td>${v}</td></tr>`;
  const rebateLabel = `Rebate (${CONFIG.rebateRate * 100}% if bill under $${CONFIG.rebateThreshold})`;
  return `<table><tr><th>Tier</th><th>Calc</th><th>Amount</th></tr>${rowsFor(r.lines)}</table>
    ${surchargeTable}
    <table class="sum">
      ${row("Energy charge", fmt(r.energy))}
      ${row("Customer charge", fmt(r.customer))}
      ${row("Subtotal", fmt(r.subtotal))}
      ${row("Tax (" + CONFIG.taxRate * 100 + "%)", fmt(r.tax))}
      ${row("Bill before rebate", fmt(r.beforeRebate))}
      ${row(rebateLabel, r.rebate ? "−" + fmt(r.rebate) : "–", "rebate")}
      ${row("Electricity surcharge (not taxed)", r.surcharge ? "+" + fmt(r.surcharge) : "–")}
      ${row("Total", fmt(r.total), "total")}
    </table>`;
}

// Reverse calculation: find the usage whose existing (taxed) bill equals `target` dollars.
// Totals only ever go up with usage, so a binary search works. Because of the
// rebate, some amounts just under the rebate threshold can't occur exactly;
// the search then lands on the closest usage.
function usageForTotal(tiers, targetDollars) {
  const target = toCents(targetDollars);
  let lo = 0, hi = 1e7;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (calculate(tiers, mid).total < target) lo = mid; else hi = mid;
  }
  return hi;
}

if (typeof module !== "undefined") module.exports = { usageForTotal, calcOld, calcNew, calculate, fmt };
