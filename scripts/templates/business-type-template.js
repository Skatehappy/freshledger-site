import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, escapeHtml, linkAccountant, productJsonLd, faqJsonLd } from './shared-components.js';

const UPDATE_NOTE = `<p style="font-size:14px;color:#42526e">$${SITE_CONFIG.price} is the license, for businesses you own or operate. It includes 12 months of updates; after that, tax-table and version updates are optional at $99 per year ($1,195 over five years if you take every one). Five-year figures here that show FreshLedger Pro at $${SITE_CONFIG.price} are the license alone.</p>`;

export function renderBusinessType(bt, content) {
  const path = `/for/${bt.slug}/`;
  const faqHtml = (content.faq || []).map(f =>
    `<div class="faq-item"><div class="faq-q">${escapeHtml(f.q)}</div><div class="faq-a">${linkAccountant(escapeHtml(f.a))}</div></div>`
  ).join('');

  return `${head({
    title: content.metaTitle,
    description: content.metaDescription,
    canonicalPath: path,
    jsonLd: [productJsonLd(), faqJsonLd(content.faq || [])]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">For ${escapeHtml(bt.name)}</span>
  <h1>${escapeHtml(content.h1)}</h1>
  <p class="lead">${linkAccountant(escapeHtml(content.introParagraph))}</p>
  <p><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>Why FreshLedger fits ${escapeHtml(bt.name)}</h2>
  <p>${linkAccountant(escapeHtml(content.whyItFits))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>How you'll actually use it</h2>
  <p>${linkAccountant(escapeHtml(content.specificWorkflows))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Industry-specific accounting handled</h2>
  <p>${linkAccountant(escapeHtml(content.industrySpecifics))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>The pricing math for ${escapeHtml(bt.name)}</h2>
  <p>${linkAccountant(escapeHtml(content.pricingForThisBuyer))}</p>
  ${UPDATE_NOTE}
</div></section>

<section class="section"><div class="wrap prose">
  <div class="tradeoff">
    <h3>Where FreshLedger is NOT the right fit</h3>
    <p>${linkAccountant(escapeHtml(content.honestTradeoff))}</p>
  </div>
</div></section>

${ctaBlock()}

<section class="section"><div class="wrap">
  <h2>Frequently asked questions</h2>
  <div>${faqHtml}</div>
</div></section>

${footer()}`;
}
