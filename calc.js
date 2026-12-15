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

function calculate(tiers, usage) {
  const lines = withBounds(tiers).map((t) => {
    const upper = t.to === null ? usage : Math.min(usage, t.to);
    const units = Math.max(0, upper - t.from);
    return { ...t, units, cents: Math.round(units * t.rate * 100) };
  });
  const energy = lines.reduce((s, l) => s + l.cents, 0);
  const customer = toCents(CONFIG.customerCharge);
  const subtotal = energy + customer;
  const tax = Math.round(subtotal * CONFIG.taxRate);
  const beforeRebate = subtotal + tax;
  const rebate =
    beforeRebate < toCents(CONFIG.rebateThreshold) ? Math.round(beforeRebate * CONFIG.rebateRate) : 0;
  return { lines, energy, customer, subtotal, tax, beforeRebate, rebate, total: beforeRebate - rebate };
}

const calcOld = (usage) => calculate(CONFIG.current, usage);
const calcNew = (usage) => calculate(CONFIG.proposed, usage);

function tierLabel(t) {
  return t.to === null ? `Over ${t.from.toLocaleString()}` : `${t.from.toLocaleString()} – ${t.to.toLocaleString()}`;
}

if (typeof module !== "undefined") module.exports = { calcOld, calcNew, calculate, fmt };
