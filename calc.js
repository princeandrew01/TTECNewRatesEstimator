// Shared rate configuration and calculation logic.
// Edit the numbers here and both pages update.
const CONFIG = {
  customerCharge: 6.0,
  taxRate: 0.125,
  rebateThreshold: 300, // bill (after tax) must be under this to get the rebate
  rebateRate: 0.35,
  // size = units in this tier (null = everything after), rate = $ per unit
  current: [
    { size: 400, rate: 0.26 },
    { size: 600, rate: 0.32 },
    { size: null, rate: 0.37 },
  ],
  proposed: [
    { size: 400, rate: 0.26 },
    { size: 600, rate: 0.32 },
    { size: 1000, rate: 0.37 },
    { size: 700, rate: 0.85 },
    { size: 300, rate: 1.0 },
    { size: 500, rate: 1.2 },
    { size: 2500, rate: 1.4 },
    { size: null, rate: 1.7 },
  ],
};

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

if (typeof module !== "undefined") module.exports = { CONFIG, calcOld, calcNew, calculate, fmt };
