import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, productJsonLd } from './shared-components.js';

export function renderAbout() {
  return `${head({
    title: `About - The Super Simple Software Company`,
    description: `${SITE_CONFIG.legalName}, builds one-time-purchase software for nonprofits, clubs, small businesses, and accountants. FreshLedger Pro is our accounting + payroll product.`,
    canonicalPath: '/about/',
    jsonLd: [productJsonLd()]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">About</span>
  <h1>The Super Simple Software Company</h1>
  <p class="lead">${SITE_CONFIG.legalName}.</p>
  <p class="lead">We build one-time-purchase software for buyers who do not want recurring software bills.</p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>Why "one-time-purchase" matters to us</h2>
  <p>Every modern software company has converged on subscription pricing because it's better for them. We don't think it's better for the buyer. A small business should be able to buy accounting software once and own it. A nonprofit should be able to buy meeting-management software once and not have to budget for it every year. A church or club should be able to run on a $200 program for a decade instead of paying $200 a month for a decade.</p>
  <p>So that's what we build.</p>

  <h2>Who FreshLedger Pro is for</h2>
  <p>Real bookkeepers, S-corp owners, CPAs reviewing client work, landlords with depreciation schedules to manage, contractors tagging income and expenses by job, restaurants running payroll, nonprofits tagging money by program, and people who just want their books to live on their own computer.</p>

  <h2>Who we are</h2>
  <p>${SITE_CONFIG.legalName}, is the developer, licensor and seller. BuyAppsOnce is the name of the store. The portfolio includes FreshLedger Pro (accounting), BoardroomHQ (board governance), VolunteerDesk (volunteer scheduling), CrewClock (timeclock), RinkOps (ice arena operations), EstateSafe Pro (estate management), and a handful of others. Every product is one-time-purchase. Every product runs locally or on the customer's own Supabase instance &mdash; we are never in the middle of your data.</p>

  <h2>How to get help</h2>
  <p>Email <a href="mailto:${SITE_CONFIG.supportEmail}">${SITE_CONFIG.supportEmail}</a>. We are a small shop with a single developer, so response time is best-effort &mdash; usually within a business day. We do not have phone support. We do not have live chat. If you need 24/7 enterprise support, we are not the right vendor, and that's fine.</p>

  <h2>How to buy</h2>
  <p>FreshLedger Pro is sold exclusively through Payhip at <a href="${SITE_CONFIG.payhipUrl}">${SITE_CONFIG.payhipUrl}</a>. After purchase you'll receive a download link for the Windows installer. There's no account to create on our side &mdash; the download is the product.</p>
</div></section>

${ctaBlock()}

${footer()}`;
}
