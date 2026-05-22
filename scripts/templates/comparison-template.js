import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, escapeHtml, productJsonLd, faqJsonLd } from './shared-components.js';

export function renderComparison(competitor, content) {
  const path = `/vs/${competitor.slug}/`;
  const wins = content[`where${competitor.name.replace(/[^A-Za-z]/g, '')}Wins`] || content.whereCompetitorWins || '';
  const faqHtml = (content.faq || []).map(f =>
    `<div class="faq-item"><div class="faq-q">${escapeHtml(f.q)}</div><div class="faq-a">${escapeHtml(f.a)}</div></div>`
  ).join('');

  return `${head({
    title: content.metaTitle,
    description: content.metaDescription,
    canonicalPath: path,
    jsonLd: [productJsonLd(), faqJsonLd(content.faq || [])]
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">Comparison</span>
  <h1>${escapeHtml(content.h1)}</h1>
  <p class="lead">${escapeHtml(content.introParagraph)}</p>
  <p><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>Pricing: ${competitor.pricingDetail} vs $${SITE_CONFIG.price} once</h2>
  <p>${escapeHtml(content.pricingComparison)}</p>
  <div class="tag-row">
    <span class="tag">${competitor.name}: ${escapeHtml(competitor.pricingModel)}</span>
    <span class="tag">5-yr cost ${escapeHtml(competitor.fiveYearCost)}</span>
    <span class="tag">FreshLedger: $${SITE_CONFIG.price} once</span>
  </div>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Where FreshLedger Pro wins</h2>
  <p>${escapeHtml(content.whereFreshLedgerWins)}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Where ${escapeHtml(competitor.name)} wins</h2>
  <p>${escapeHtml(wins)}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <div class="tradeoff">
    <h3>Honest tradeoff</h3>
    <p>${escapeHtml(content.honestTradeoff)}</p>
  </div>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Who should switch</h2>
  <p>${escapeHtml(content.whoShouldSwitch)}</p>
  <h2>Who should stay on ${escapeHtml(competitor.name)}</h2>
  <p>${escapeHtml(content.whoShouldStay)}</p>
</div></section>

${ctaBlock()}

<section class="section"><div class="wrap">
  <h2>Frequently asked questions</h2>
  <div>${faqHtml}</div>
</div></section>

${footer()}`;
}
