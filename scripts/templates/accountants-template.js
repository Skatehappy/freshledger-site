import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, productJsonLd } from './shared-components.js';

export function renderAccountants() {
  return `${head({
    title: `For Accountants and CPAs - ${SITE_CONFIG.name} Accountant Edition (Free)`,
    description: `Free Accountant Edition for CPAs reviewing FreshLedger client books. Post adjusting entries, run reports, export corrections back to the client. CPA pays $0.`,
    canonicalPath: '/accountants/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">For Accountants</span>
  <h1>FreshLedger Accountant Edition. Free.</h1>
  <p class="lead">Your client buys FreshLedger Pro for $${SITE_CONFIG.price}. You download the Accountant Edition for $0 and review their books.</p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>How it works</h2>
  <p>FreshLedger Pro stores each company's books in a single SQLite file. When tax season hits, your client emails you the file (or shares it through any file-share they like &mdash; Dropbox, Drive, email, USB). You open it in the Accountant Edition, which is a separate, free download.</p>
  <p>The Accountant Edition can:</p>
  <ul>
    <li>Open client packages and run full reports (P&L, Balance Sheet, Trial Balance, General Ledger, Account Detail, Sales Tax Liability, Payroll Summary, etc.)</li>
    <li>Post adjusting journal entries flagged as accountant entries</li>
    <li>Reclassify transactions in bulk</li>
    <li>Reconcile prior periods</li>
    <li>Export corrections back to the client as a small adjustments file they import in one click</li>
    <li>Generate year-end depreciation schedules and post the year's depreciation expense</li>
  </ul>

  <h2>What you cannot do in Accountant Edition</h2>
  <p>Edit the client's customers/vendors/items list. Run their payroll. Process their day-to-day transactions. Those stay in the client's copy &mdash; the Accountant Edition is for review and adjustment, not operational bookkeeping.</p>

  <h2>How CPAs already use it</h2>
  <p>The typical pattern: the client closes the year, sends you the file, you spend a couple hours on adjusting entries (depreciation, accruals, owner draws, reclassifications), export the adjustments file, email it back. They double-click the adjustments file, FreshLedger applies the entries, the books are closed. No portal logins, no proprietary cloud, no per-client subscription tax on you.</p>

  <h2>Compared to QuickBooks Accountant Desktop</h2>
  <p>QuickBooks Accountant Desktop is an annual paid product. The Accountant Edition for FreshLedger is free, always. Your overhead per client is $0.</p>

  <h2>Where to download</h2>
  <p>The Accountant Edition download link is on your client's purchase confirmation, or email <a href="mailto:${SITE_CONFIG.supportEmail}">${SITE_CONFIG.supportEmail}</a> and we'll send it directly.</p>
</div></section>

${ctaBlock()}

${footer()}`;
}
