import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, productJsonLd } from './shared-components.js';

export function renderPricing() {
  return `${head({
    title: `Pricing - ${SITE_CONFIG.name}: $${SITE_CONFIG.price} One-Time, No Subscription`,
    description: `FreshLedger Pro costs $${SITE_CONFIG.price} once. Optional $${SITE_CONFIG.payrollUpdatePrice}/${SITE_CONFIG.payrollUpdatePeriod} for payroll tax-table updates. No subscription, no per-user fees, no per-company fees.`,
    canonicalPath: '/pricing/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Pricing</span>
  <h1>$${SITE_CONFIG.price} once. That is the pricing page.</h1>
  <p class="lead">No subscription, no per-user fees, no per-company fees, no per-employee payroll surcharge, no "advanced" tier paywall.</p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>What's included in the $${SITE_CONFIG.price}</h2>
  <ul>
    <li>Full double-entry general ledger</li>
    <li>Customers, vendors, invoicing, bills, expenses</li>
    <li>Bank reconciliation with smart auto-categorization rules</li>
    <li>Built-in payroll: pay runs, paychecks, W-4 (2020+), 941, 940, W-2, 1099-NEC</li>
    <li>Full MACRS depreciation: all classes, all conventions, Section 179, bonus, CSV import of prior-year accumulated depreciation</li>
    <li>QuickBooks IIF import and CSV import from anywhere</li>
    <li>Multi-company file support &mdash; unlimited companies in one install</li>
    <li>Free Accountant Edition (a separate download you give to your CPA) for review and adjusting entries</li>
    <li>Local SQLite database. One file per company. Copy the file = full backup.</li>
    <li>All future point releases of the current major version</li>
  </ul>

  <h2>What costs extra</h2>
  <p>Exactly one thing, and only if you run payroll:</p>
  <ul>
    <li><strong>$${SITE_CONFIG.payrollUpdatePrice}/${SITE_CONFIG.payrollUpdatePeriod}</strong> &mdash; payroll tax-table update subscription. Federal withholding tables, FICA limits, FUTA/SUTA wage bases all change every year. The update keeps your payroll calculations correct for the new year. Skip the update and your payroll will still run, just with the prior year's tables.</li>
  </ul>

  <h2>What does NOT cost extra</h2>
  <ul>
    <li>Adding another company file: $0</li>
    <li>Adding a CPA via the Accountant Edition: $0</li>
    <li>Bookkeeping features, depreciation, reports, IIF/CSV import, bank rec: $0 forever</li>
    <li>Support email: $0 (response time: best-effort, single-developer shop &mdash; usually within a business day)</li>
  </ul>

  <h2>Honest about the limits</h2>
  <p>FreshLedger Pro is a Windows desktop app. It runs on macOS in a Windows VM (Parallels, UTM, etc.) but there is no native Mac or mobile build. It is single-user at a time per file. There is no automatic bank-feed integration &mdash; you import transactions from your bank's CSV/OFX/QFX/QBO download. If those constraints don't work for you, FreshLedger is not the right tool, and we'd rather tell you that now than after you bought it.</p>
</div></section>

${ctaBlock()}

${footer()}`;
}
