import { SITE_CONFIG } from '../data/config.js';
import { head, nav, ctaBlock, footer, escapeHtml, linkAccountant, productJsonLd, faqJsonLd } from './shared-components.js';
import { FEATURE_ROWS, FRESHLEDGER_VALUES, COMPETITOR_MATRIX } from '../data/feature-matrix.js';

const UPDATE_NOTE = `<p style="font-size:14px;color:#42526e">$${SITE_CONFIG.price} is the license, for businesses you own or operate. It includes 12 months of updates; after that, tax-table and version updates are optional at $99 per year ($1,195 over five years if you take every one). Five-year figures here that show FreshLedger Pro at $${SITE_CONFIG.price} are the license alone.</p>`;

function renderMatrix(competitor) {
  const compVals = COMPETITOR_MATRIX[competitor.slug] || {};
  const rows = FEATURE_ROWS.map(r => {
    const fl = FRESHLEDGER_VALUES[r.key] || '—';
    const co = compVals[r.key] || '—';
    return `<tr><td>${escapeHtml(r.label)}</td><td>${escapeHtml(fl)}</td><td>${escapeHtml(co)}</td></tr>`;
  }).join('');
  return `<div style="overflow-x:auto"><table class="matrix"><thead><tr>
    <th>Feature</th><th>FreshLedger Pro</th><th>${escapeHtml(competitor.name)}</th>
  </tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function renderComparison(competitor, content) {
  const path = `/vs/${competitor.slug}/`;
  const wins = content[`where${competitor.name.replace(/[^A-Za-z]/g, '')}Wins`] || content.whereCompetitorWins || '';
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
  <span class="pill">Comparison</span>
  <h1>${escapeHtml(content.h1)}</h1>
  <p class="lead">${linkAccountant(escapeHtml(content.introParagraph))}</p>
  <p><a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a></p>
</div></header>

<section class="section"><div class="wrap prose">
  <h2>Pricing: ${competitor.pricingDetail} vs $${SITE_CONFIG.price} once</h2>
  <p>${linkAccountant(escapeHtml(content.pricingComparison))}</p>
  <div class="tag-row">
    <span class="tag">${competitor.name}: ${escapeHtml(competitor.pricingModel)}</span>
    <span class="tag">5-yr cost ${escapeHtml(competitor.fiveYearCost)}</span>
    <span class="tag">FreshLedger: $${SITE_CONFIG.price} once</span>
  </div>
  ${UPDATE_NOTE}
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Where FreshLedger Pro wins</h2>
  <p>${linkAccountant(escapeHtml(content.whereFreshLedgerWins))}</p>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Where ${escapeHtml(competitor.name)} wins</h2>
  <p>${linkAccountant(escapeHtml(wins))}</p>
</div></section>

<section class="section"><div class="wrap">
  <h2>FreshLedger Pro vs ${escapeHtml(competitor.name)} at a glance</h2>
  ${renderMatrix(competitor)}
</div></section>

<section class="section"><div class="wrap prose">
  <div class="tradeoff">
    <h3>Honest tradeoff</h3>
    <p>${linkAccountant(escapeHtml(content.honestTradeoff))}</p>
  </div>
</div></section>

<section class="section"><div class="wrap prose">
  <h2>Who should switch</h2>
  <p>${linkAccountant(escapeHtml(content.whoShouldSwitch))}</p>
  <h2>Who should stay on ${escapeHtml(competitor.name)}</h2>
  <p>${linkAccountant(escapeHtml(content.whoShouldStay))}</p>
</div></section>

${ctaBlock()}

<section class="section"><div class="wrap">
  <h2>Frequently asked questions</h2>
  <div>${faqHtml}</div>
</div></section>

${footer()}`;
}
