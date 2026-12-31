export const SITE_CONFIG = {
  name: "FreshLedger Pro",
  // Canonical host = www. The live Vercel deployment serves https://www.freshledgerpro.com at 200
  // and 308-redirects the apex (https://freshledgerpro.com) to www. Declaring the apex as canonical
  // (as this site did at the May 2026 relaunch) made every canonical/sitemap URL a redirect hop —
  // the deindexing root cause. `domain` feeds canonical, og/twitter image, sitemap, and robots.
  domain: "www.freshledgerpro.com",
  payhipUrl: "https://payhip.com/b/xRgK4",
  price: 799,
  primaryColor: "#0A1628",
  accentColor: "#1ABC9C",
  accentBlue: "#3498DB",
  brandIcon: "\u{1F4D2}",
  tagline: "One-time-purchase accounting software with built-in payroll, depreciation schedules, and a free Accountant Edition for your CPA.",
  // PLACEHOLDER until the $0 Accountant Edition product is published on Payhip: put its Payhip link here.
  accountantUrl: '/accountant-download',
  // Licensor and seller of FreshLedger (BuyAppsOnce is only the store name). Same wording as the app and its agreement.
  legalName: "Robert Francis, doing business as The Super Simple Software Company",
  supportEmail: "support@buyappsonce.com",
  ogImage: "/assets/freshledger-og.png"
};
