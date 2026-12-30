import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, productJsonLd } from './shared-components.js';

export function renderPricing() {
  return `${head({
    title: `Pricing - ${SITE_CONFIG.name}: $${SITE_CONFIG.price} One-Time, No Subscription`,
    description: `FreshLedger Pro costs $${SITE_CONFIG.price} once. No subscription, no per-user fees. 12 months of updates included.`,
    canonicalPath: '/pricing/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Pricing</span>
  <h1>$${SITE_CONFIG.price} once. That is the pricing page.</h1>
  <p class="lead">No subscription, no per-user fees, no per-employee payroll surcharge, no "advanced" tier paywall. Updates after the first 12 months are optional at $99 per year.</p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>What's included in the $${SITE_CONFIG.price}</h2>
  <ul>
    <li>Full double-entry general ledger</li>
    <li>Customers, vendors, invoicing, bills, expenses</li>
    <li>Bank reconciliation, statement file import and auto-categorization rules</li>
    <li>Optional bank feeds through SimpleFIN, a separate service with its own terms and price paid to SimpleFIN: you press Sync, review each line and import it. Tested with the SimpleFIN demo account only, not with a real bank connection. Not in the Accountant Edition.</li>
    <li>Income tax worksheets: Schedule C, Schedule SE, 1120, 1120-S with K-1, 1120-H, 990-T and 990-EZ, plus an income tax summary. Worksheets only: they are not tax returns and are not filed.</li>
    <li>Built-in payroll: pay runs, paychecks, W-4 (2020+), and printable 941, 940, W-2 and 1099-NEC forms (no e-filing; some states by Import Payroll)</li>
    <li>MACRS (GDS and ADS), Section 179 and bonus depreciation, with import of assets and prior depreciation</li>
    <li>QuickBooks IIF import, and CSV import of bank statements and transaction lists</li>
    <li>Multi-company file support &mdash; unlimited company files for the businesses you own or operate (up to two computers)</li>
    <li>Free Accountant Edition (a separate download you give to your CPA) for review and adjusting entries</li>
    <li>Local SQLite database. One file per company. Copy the file = full backup.</li>
  </ul>

  <h2>What costs extra</h2>
  <p>Your purchase includes 12 months of updates. After that, tax-table and version updates are optional at $99 per year; the version you have keeps working, and nothing renews or charges automatically. Federal withholding tables, FICA limits and FUTA/SUTA wage bases change every year, so a later year's payroll needs a version that carries that year's figures.</p>

  <h2>Refunds and license</h2>
  <p>Refunds within 30 days if FreshLedger won't install or run on your computer. Read the <a href="/license">License Agreement</a> before you buy.</p>

  <h2>What does NOT cost extra</h2>
  <ul>
    <li>Adding a company file for another business you own or operate: $0 (each client business needs its own license)</li>
    <li>Adding a CPA via the Accountant Edition: $0</li>
    <li>Bookkeeping features, depreciation, reports, IIF/CSV import, bank rec: no added fee in the version you have</li>
    <li>Support email: $0 (response time: best-effort, single-developer shop &mdash; usually within a business day)</li>
  </ul>

  <h2>Honest about the limits</h2>
  <p>FreshLedger Pro is a Windows desktop app. There is no Mac or mobile build. It is single-user at a time per file. There is no automatic bank syncing &mdash; you import your bank's CSV/OFX/QFX/QBO download, or press Sync on the optional SimpleFIN bank feed. It does not e-file tax forms, its income tax worksheets are not tax returns, it does not compute state withholding for every state, and the installer is not code-signed. If those constraints don't work for you, FreshLedger is not the right tool, and we'd rather tell you that now than after you bought it.</p>
</div></section>

${ctaBlock()}

${footer()}`;
}
