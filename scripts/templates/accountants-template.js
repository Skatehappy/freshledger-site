import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, productJsonLd } from './shared-components.js';

export function renderAccountants() {
  return `${head({
    title: `For Accountants and CPAs - ${SITE_CONFIG.name} Accountant Edition (Free)`,
    description: `Free Accountant Edition for CPAs reviewing FreshLedger client books. Open a client package, run reports, post adjusting entries and return them to the client. CPA pays $0.`,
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
  <p>Your client chooses <strong>Send to Accountant</strong> in FreshLedger Pro and picks a through-date. FreshLedger makes one signed accountant package, a snapshot of the books, which your client sends you by email, USB or any file share. You open it in the Accountant Edition, a separate free download. The Accountant Edition opens only these packages, not the client's company file or backups. Sending a package locks the client's books through the package date, and only one package can be out at a time.</p>
  <p>The Accountant Edition can:</p>
  <ul>
    <li>Open a client package and run its reports and ledgers (P&L, Balance Sheet, Trial Balance, General Ledger, Audit Trail, aging and more)</li>
    <li>Post your own adjusting journal entries</li>
    <li>Reclassify expenses, with one adjusting entry for each</li>
    <li>Run Books Doctor to report integrity problems (it does not repair them there)</li>
    <li>Return your adjusting entries to the client as a small file they bring in with Import Adjustments</li>
  </ul>

  <h2>What you cannot do in Accountant Edition</h2>
  <p>Edit the client's customers, vendors or items. Run their payroll. Process their day-to-day transactions. Reconcile accounts, post depreciation runs or change entries the client made. Those stay in the client's copy &mdash; the Accountant Edition is for review and adjustment, not operational bookkeeping.</p>

  <h2>A typical round trip</h2>
  <p>The client closes the year and sends you a package. You post your adjusting entries (accruals, owner draws, reclassifications and so on), choose Finalize and Return Package, and send the return file back. The client reviews your entries and accepts them with Import Adjustments. No portal logins, no cloud, no per-client subscription.</p>

  <h2>Compared to QuickBooks Accountant Desktop</h2>
  <p>QuickBooks Accountant Desktop is an annual paid product. The Accountant Edition for FreshLedger is free, always. Your overhead per client is $0.</p>

  <h2>Where to download</h2>
  <p>The Accountant Edition is a separate download, free on Payhip: <a href="${SITE_CONFIG.accountantUrl}">get the free $0 Accountant Edition</a>.</p>
</div></section>

${ctaBlock()}

${footer()}`;
}
