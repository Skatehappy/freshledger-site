import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, escapeHtml, productJsonLd } from './shared-components.js';
import { FEATURE_ROWS, FRESHLEDGER_VALUES, COMPETITOR_MATRIX } from '../data/feature-matrix.js';

// One card per major capability. Each links to its deeper dedicated page when
// one exists; otherwise the link is omitted.
const FEATURE_CARDS = [
  { icon: '📒', heading: 'Double-Entry General Ledger',
    desc: 'Real chart of accounts, journal entries, and a balanced GL behind every transaction. Trial balance and audit trail are first-class — not bolt-ons.' },
  { icon: '💵', heading: 'Built-In Payroll',
    desc: 'Federal + state withholding, FICA, FUTA, SUTA. Quarterly 941 worksheet, annual 940, year-end W-2s, contractor 1099-NEC. W-4 2020+ supported.',
    extraNote: 'QuickBooks, Xero, and Wave all charge separately for payroll ($40–$150/month).',
    link: '/features/payroll-built-in' },
  { icon: '📉', heading: 'MACRS Depreciation',
    desc: '200% Declining Balance with crossover to Straight-Line, half-year convention, Section 179, bonus depreciation. Output matches IRS Publication 946 Table A-1.',
    extraNote: 'QBO has no native depreciation; QB Desktop\'s Fixed Asset Manager is a separate paid module.',
    link: '/features/depreciation-schedule' },
  { icon: '🗂️', heading: 'Fixed Asset Register',
    desc: 'Track every asset\'s cost basis, recovery period, accumulated depreciation, and disposal date. Disposal posts the proper 4-line gain/loss journal entry automatically.' },
  { icon: '🖨️', heading: 'Check Printing',
    desc: 'Print real bank-format checks with MICR encoding. Layout designer for standard / voucher / laser stock. Logo and signature per bank account. Positive Pay export.' },
  { icon: '📤', heading: 'Accounts Payable / Receivable',
    desc: 'Invoices, bills, estimates, purchase orders, credit memos, vendor credits, progress invoicing, finance charges. Standard AR/AP aging reports.' },
  { icon: '📊', heading: 'Budget vs Actual',
    desc: 'Annual or monthly budgets, category pairing, year-over-year comparisons. See variance against approved figures in one report.' },
  { icon: '📦', heading: 'Inventory Tracking',
    desc: 'Products and services with cost basis, qty on hand, reorder points. FIFO or weighted-average valuation. Low-stock alerts and full movement ledger.' },
  { icon: '🔁', heading: 'Recurring Transactions',
    desc: 'Mark any income or expense as recurring (weekly, biweekly, monthly, quarterly, yearly). The app auto-posts due occurrences and catches up missed cycles.' },
  { icon: '🏦', heading: 'ACH / Direct Deposit Export',
    desc: 'Generate NACHA-formatted .ach files for payroll direct deposit. Standard 94-character record format that any bank accepts for upload.',
    extraNote: 'QBO charges $6 per employee per direct deposit; Xero and Wave route to third parties.' },
  { icon: '👤', heading: 'Free Accountant Edition',
    desc: 'Your CPA downloads a separate free build to open client files, review the books, and post adjusting entries. They export an adjustments file you import in one click.',
    extraNote: 'QuickBooks Accountant Desktop is a paid annual product.',
    link: '/features/free-accountant-edition' },
  { icon: '💾', heading: 'Local Data — No Cloud',
    desc: 'One SQLite file per company on your computer. Backup = copy the file. No vendor lock-in, no subscription required to access your own books.',
    link: '/features/single-file-backup' },
];

function renderFeatureGrid() {
  return FEATURE_CARDS.map(c => {
    const titleHtml = c.link
      ? `<a href="${c.link}" style="color:inherit">${escapeHtml(c.heading)}</a>`
      : escapeHtml(c.heading);
    const note = c.extraNote
      ? `<p style="margin-top:8px;font-size:13px;color:#b45309;font-weight:600">⚠ Competitors charge extra: ${escapeHtml(c.extraNote)}</p>`
      : '';
    return `<div class="card" style="padding:22px">
      <div style="font-size:28px;margin-bottom:6px">${c.icon}</div>
      <h4 style="margin:0 0 8px">${titleHtml}</h4>
      <p style="color:#42526e">${escapeHtml(c.desc)}</p>${note}
    </div>`;
  }).join('');
}

function renderMatrixHeader() {
  // Master matrix: FreshLedger vs the 4 most-asked-about competitors.
  const competitors = ['quickbooks-online', 'xero', 'wave', 'sage-50'];
  const headerCols = competitors.map(slug => {
    const labels = { 'quickbooks-online': 'QuickBooks Online', 'xero': 'Xero', 'wave': 'Wave', 'sage-50': 'Sage 50' };
    return `<th>${escapeHtml(labels[slug])}</th>`;
  }).join('');
  const rows = FEATURE_ROWS.map(r => {
    const fl = FRESHLEDGER_VALUES[r.key] || '—';
    const cells = competitors.map(slug => {
      const v = (COMPETITOR_MATRIX[slug] || {})[r.key] || '—';
      return `<td>${escapeHtml(v)}</td>`;
    }).join('');
    return `<tr><td>${escapeHtml(r.label)}</td><td>${escapeHtml(fl)}</td>${cells}</tr>`;
  }).join('');
  return `<div style="overflow-x:auto"><table class="matrix"><thead><tr>
    <th>Feature</th><th>FreshLedger Pro</th>${headerCols}
  </tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function renderFeaturesOverview() {
  return `${head({
    title: 'FreshLedger Pro Features — Everything Included. Nothing Extra.',
    description: 'Full double-entry GL, payroll with 941/940/W-2, MACRS depreciation, check printing, AP/AR, inventory, ACH export, free Accountant Edition. One-time $799.',
    canonicalPath: '/features/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Features</span>
  <h1>Everything included. Nothing extra.</h1>
  <p class="lead">One-time $799. No add-on modules. No paywalled tax forms. No per-employee surcharges. Your CPA pays $0 to review your books. Your data lives on your computer.</p>
  <p style="margin-top:20px"><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
</div></header>

<section class="section"><div class="wrap">
  <h2>What's in the box</h2>
  <div class="grid grid-3" style="margin-top:14px">${renderFeatureGrid()}</div>
</div></section>

<section class="section" style="background:#f6f8fb"><div class="wrap">
  <h2>Full feature comparison</h2>
  <p style="color:#42526e">Everything below is part of the $799. Competitor pricing reflects current publicly listed plans; add-on pricing is what each vendor lists for the matching capability.</p>
  ${renderMatrixHeader()}
</div></section>

<section class="section"><div class="wrap prose">
  <div class="tradeoff">
    <h3>Honest limitations</h3>
    <p>FreshLedger Pro is a Windows desktop application — it runs on macOS in a Windows VM (Parallels, UTM) but there is no native Mac or mobile build. It does not include automatic bank-feed integration; transactions are imported via CSV / OFX / QFX / QBO files downloaded from your bank. Single-user at a time per company file. If those constraints do not work for you, FreshLedger Pro is not the right tool, and we would rather you know that now than after you bought it.</p>
  </div>
</div></section>

${ctaBlock()}

${footer()}`;
}
