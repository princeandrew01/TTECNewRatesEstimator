// ============================================================
//  RATES - edit this file to change anything about the pricing.
//  Every page (calculator, rates, examples) reads from here.
//
//  "current" = the existing rates (taxed, with customer charge).
//  "surcharge" = the new electricity surcharge added on top (untaxed).
//
//  Each tier list is in order. "size" is how many units that tier
//  covers; use null for the last tier (everything after).
//  "rate" is the price per unit in dollars.
// ============================================================
const CONFIG = {
  customerCharge: 6.0,
  taxRate: 0.125,
  rebateThreshold: 300, // bill (after tax) must be under this to get the rebate
  rebateRate: 0.35,
  current: [
    { size: 400, rate: 0.26 },
    { size: 600, rate: 0.32 },
    { size: null, rate: 0.37 },
  ],
  // NEW: electricity surcharge. Added on top of the bill above, NOT taxed,
  // and not subject to the rebate. Nothing is charged for the first 2,000 units.
  surcharge: [
    { size: 2000, rate: 0 },
    { size: 700, rate: 0.85 },
    { size: 300, rate: 1.0 },
    { size: 500, rate: 1.2 },
    { size: 2500, rate: 1.4 },
    { size: null, rate: 1.7 },
  ],
};

if (typeof module !== "undefined") module.exports = { CONFIG };
