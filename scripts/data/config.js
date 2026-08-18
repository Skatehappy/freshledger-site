export const SITE_CONFIG = {
  name: "FreshLedger Pro",
  // Canonical host = www. The live Vercel deployment serves https://www.freshledgerpro.com at 200
  // and 308-redirects the apex (https://freshledgerpro.com) to www. Declaring the apex as canonical
  // (as this site did at the May 2026 relaunch) made every canonical/sitemap URL a redirect hop —
  // the deindexing root cause. `domain` feeds canonical, og/twitter image, sitemap, and robots.
  domain: "www.freshledgerpro.com",
  payhipUrl: "https://payhip.com/b/xRgK4",
  price: 799,
  payrollUpdatePrice: 99,
  payrollUpdatePeriod: "year",
  primaryColor: "#0A1628",
  accentColor: "#1ABC9C",
  accentBlue: "#3498DB",
  brandIcon: "\u{1F4D2}",
  tagline: "One-time-purchase accounting software with built-in payroll, full depreciation handling, and a free Accountant Edition for your CPA.",
  supportEmail: "support@buyappsonce.com",
  ogImage: "/assets/freshledger-og.png"
};
