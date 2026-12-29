import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, escapeHtml, linkAccountant, productJsonLd, faqJsonLd } from './shared-components.js';

export function renderFeature(feat, content) {
  const path = `/features/${feat.slug}/`;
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
  <span class="pill">Feature</span>
  <h1>${escapeHtml(content.h1)}</h1>
  <p class="lead">${linkAccountant(escapeHtml(content.introParagraph))}</p>
  <p><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>How it works</h2>
  <p>${linkAccountant(escapeHtml(content.howItWorks))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Why it matters</h2>
  <p>${linkAccountant(escapeHtml(content.whyItMatters))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Compared to other accounting software</h2>
  <p>${linkAccountant(escapeHtml(content.comparedToCompetitors))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <div class="tradeoff">
    <h3>Honest limitations</h3>
    <p>${linkAccountant(escapeHtml(content.limitations))}</p>
  </div>
</div></section>

${ctaBlock()}

<section class="section"><div class="wrap">
  <h2>Frequently asked questions</h2>
  <div>${faqHtml}</div>
</div></section>

${footer()}`;
}
