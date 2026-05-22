import { SITE_CONFIG } from '../data/config.js';
import { COMPETITORS } from '../data/competitors.js';
import { BUSINESS_TYPES } from '../data/business-types.js';
import { FEATURES } from '../data/features.js';
import { head, nav, ctaBlock, footer, escapeHtml, productJsonLd } from './shared-components.js';

export function renderHomepage() {
  const featuredFeatures = FEATURES.slice(0, 6);
  const featuredComps = COMPETITORS.slice(0, 6);
  const featuredFor = BUSINESS_TYPES.slice(0, 6);

  return `${head({
    title: `${SITE_CONFIG.name} - One-Time-Purchase Accounting + Payroll for $${SITE_CONFIG.price}`,
    description: `Full double-entry bookkeeping, built-in payroll with 941 and W-2, and complete MACRS depreciation. $${SITE_CONFIG.price} once. No subscription. Free Accountant Edition.`,
    canonicalPath: '/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Accounting &amp; Payroll &middot; The Super Simple Software Company</span>
  <h1>${escapeHtml(SITE_CONFIG.name)}</h1>
  <p class="lead">${escapeHtml(SITE_CONFIG.tagline)}</p>
  <p style="margin-top:24px"><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
  <p style="color:#94a3b8;font-size:14px;margin-top:10px">One-time purchase. $${SITE_CONFIG.payrollUpdatePrice}/${SITE_CONFIG.payrollUpdatePeriod} optional payroll tax-table updates.</p>
</div></header>

<section class="section"><div class="wrap">
  <h2>What you get for $${SITE_CONFIG.price}</h2>
  <div class="grid grid-3">
    ${featuredFeatures.map(f => `
    <div class="card">
      <h4><a href="/features/${f.slug}">${escapeHtml(f.name)}</a></h4>
      <p>${escapeHtml(f.angle.slice(0, 160))}${f.angle.length > 160 ? '...' : ''}</p>
    </div>`).join('')}
  </div>
</div></section>

<section class="section" style="background:#f6f8fb"><div class="wrap">
  <h2>Built for the buyer who said "no more subscriptions"</h2>
  <p>FreshLedger Pro is the desktop accounting tool for people who do real bookkeeping &mdash; S-corp owners, bookkeepers, CPAs, landlords, contractors, nonprofits &mdash; and who do not want to pay $30 to $200 a month forever to do it.</p>
  <div class="cross-grid">
    ${featuredFor.map(b => `<a class="cross-link" href="/for/${b.slug}">For ${escapeHtml(b.name)}</a>`).join('')}
  </div>
</div></section>

<section class="section"><div class="wrap">
  <h2>How it compares</h2>
  <p>Most accounting tools are subscriptions. Most one-time tools have no payroll. FreshLedger Pro is the one that gives you both, plus full depreciation, in a single $${SITE_CONFIG.price} purchase.</p>
  <div class="cross-grid">
    ${featuredComps.map(c => `<a class="cross-link" href="/vs/${c.slug}">vs ${escapeHtml(c.name)}</a>`).join('')}
  </div>
</div></section>

<section class="section" style="background:#f6f8fb"><div class="wrap">
  <h2>Why this exists</h2>
  <div class="prose" style="max-width:800px">
    <p>QuickBooks Online costs $360 to $2,400 a year. QuickBooks Desktop ended perpetual licenses for new customers. Xero is $180 to $960 a year. Wave's payroll is paywalled. The "free" tools either don't do payroll or don't do real double-entry.</p>
    <p>FreshLedger Pro is a real Windows desktop double-entry accounting system with built-in payroll, full MACRS depreciation, QuickBooks IIF/CSV import, bank reconciliation, and a free Accountant Edition you give to your CPA. You pay once. Your data lives on your computer. Backing up means copying a file.</p>
    <p>The optional $${SITE_CONFIG.payrollUpdatePrice}/${SITE_CONFIG.payrollUpdatePeriod} keeps payroll tax tables current for the next year. That is the only recurring spend, and only if you run payroll. Everything else &mdash; bookkeeping, depreciation, reports, IIF import, Accountant Edition &mdash; is yours forever.</p>
  </div>
</div></section>

${ctaBlock()}

${footer()}`;
}
