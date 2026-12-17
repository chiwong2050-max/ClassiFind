// @ts-nocheck
// Single source of truth for all plan pricing across ClassiFind.
// Change prices HERE only — every page imports from this file.
// NOTE: The Stripe checkout API (/api/stripe-checkout-link) must match these values.
// Current Stripe checkout amounts: professional=2400, vip=4900, lifetime=19900 (AUD cents).

export const PRICING = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    currency: "AUD",
    priceDisplay: "$0",
    interval: "forever",
    tagline: "Everything you need to get online",
  },
  professional: {
    id: "professional",
    name: "Professional",
    price: 24,
    currency: "AUD",
    priceDisplay: "$24",
    interval: "month",
    tagline: "Custom URL + premium features",
    trialDays: 7,
  },
  vip: {
    id: "vip",
    name: "VIP Business",
    price: 49,
    currency: "AUD",
    priceDisplay: "$49",
    interval: "month",
    tagline: "Everything + marketing tools + account manager",
    trialDays: 7,
  },
  lifetime: {
    id: "lifetime",
    name: "Lifetime Professional",
    price: 199,
    currency: "AUD",
    priceDisplay: "$199",
    interval: "one-time",
    tagline: "Pay once, professional features forever",
  },
};

export default PRICING;
