import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config();
import { SITE_CONFIG } from './data/config.js';
import { COMPETITORS } from './data/competitors.js';
import { BUSINESS_TYPES } from './data/business-types.js';
import { FEATURES } from './data/features.js';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const GENERATED_DIR = path.join('scripts', 'data', 'generated');
const FAILURES_LOG = path.join(GENERATED_DIR, '_failures.log');

for (const sub of ['vs', 'for', 'features']) {
  const d = path.join(GENERATED_DIR, sub);
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
}

const HONEST_LIMITATIONS = [
  "FreshLedger Pro is a Windows desktop app. No native Mac or mobile app today (runs in a VM on macOS).",
  "No automatic bank feed integration. Bank transactions are imported via CSV/OFX/QFX/QBO download from your bank.",
  "No multi-user real-time collaboration over the network; the file is single-user at a time.",
  "Payroll tax tables ship for the current year. The optional $99/year update keeps them current.",
  "It is a real double-entry system, so it has a real learning curve compared to invoice-only tools."
];

function commonRules() {
  return `REQUIREMENTS:
- Output ONLY a single valid JSON object. No preamble. No markdown fence. No trailing prose.
- Honest content. Never invent product capabilities. FreshLedger Pro real-limitation list:
${HONEST_LIMITATIONS.map(l => '  - ' + l).join('\n')}
- Accurate accounting/tax terminology. When citing depreciation, reference IRS Pub 946 conventions (half-year, mid-quarter, mid-month) and real MACRS classes (5-yr, 7-yr, 15-yr, 27.5-yr residential, 39-yr commercial), Section 179, bonus depreciation. When citing payroll forms, use real line items (Form 941, Form 940, W-2, W-4 (2020+), 1099-NEC).
- Honest about cost: $799 one-time + optional $99/year payroll-table updates. Do not claim "free updates forever."
- Tone: plain language, direct, no SaaS-marketing fluff.
- Every page's CTA is "Buy FreshLedger Pro - $799" linking to ${SITE_CONFIG.payhipUrl}. Don't write CTA copy variants; the template handles the button.
- Total prose word count must meet the minimum stated per page type.`;
}

function comparisonPrompt(competitor) {
  return `You are writing a comparison landing page: FreshLedger Pro vs ${competitor.name}.

About FreshLedger Pro: $799 one-time-purchase Windows desktop accounting + payroll + full MACRS depreciation. Free Accountant Edition for the user's CPA. No subscription.

About ${competitor.name}: ${competitor.pricingModel}. ${competitor.pricingDetail}. Five-year cost: ${competitor.fiveYearCost}. Note: ${competitor.keyDifferentiator}.

Target search queries this page should win:
${competitor.targetQueries.map(q => '  - ' + q).join('\n')}

Output JSON with this exact schema:
{
  "h1": "FreshLedger Pro vs ${competitor.name}: <honest one-liner>",
  "metaTitle": "50-60 chars including 'FreshLedger Pro vs ${competitor.name}'",
  "metaDescription": "140-160 chars, compelling, mentions price difference",
  "introParagraph": "120-180 words: who this page is for and the bottom line up front",
  "pricingComparison": "180-280 words: real 5-year math, one-time vs subscription, what is and is not included on both sides",
  "whereFreshLedgerWins": "260-360 words: 3-5 specific areas where FreshLedger is a better fit (price, ownership of data, accountant edition, payroll included, etc) - each with a concrete example",
  "where${competitor.name.replace(/[^A-Za-z]/g,'')}Wins": "180-260 words: 2-3 areas where ${competitor.name} is genuinely the better choice - be honest, do not strawman",
  "honestTradeoff": "120-180 words: real limitations of switching to FreshLedger from ${competitor.name} (data migration effort, learning curve, desktop-only, no native mobile, etc) - pick from the limitation list above",
  "whoShouldSwitch": "120-180 words: specific profile of buyer for whom FreshLedger is the right answer",
  "whoShouldStay": "80-140 words: profile of buyer for whom ${competitor.name} is the right answer (be specific - e.g., 'multi-location service business with 20+ users needing real-time sync')",
  "faq": [
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"}
  ]
}

Total prose minimum: 1500 words across fields. Aim for 1800-2400.

${commonRules()}`;
}

function businessTypePrompt(bt) {
  return `You are writing a use-case landing page: FreshLedger Pro for ${bt.name}.

About FreshLedger Pro: $799 one-time-purchase Windows desktop accounting + payroll + full MACRS depreciation. Free Accountant Edition for the user's CPA.

What ${bt.name} need from accounting software: ${bt.keyNeeds}.

Proof point to use: ${bt.proofPoint}.

Target search queries:
${bt.targetQueries.map(q => '  - ' + q).join('\n')}

Output JSON with this exact schema:
{
  "h1": "Accounting Software for ${bt.name}: <one-liner that includes the key need>",
  "metaTitle": "50-60 chars including '${bt.name}' and 'accounting' or 'bookkeeping'",
  "metaDescription": "140-160 chars, compelling, names the specific need",
  "introParagraph": "120-180 words: the specific bookkeeping pain this buyer profile has and why FreshLedger fits",
  "whyItFits": "260-360 words: 4-6 specific FreshLedger capabilities that address the listed needs - each tied concretely to a workflow this buyer actually does",
  "specificWorkflows": "260-360 words: walk through 2-3 real workflows this buyer profile runs in FreshLedger (e.g., owner payroll for an S-corp, depreciation for a rental property)",
  "industrySpecifics": "180-260 words: industry-specific accounting concepts this buyer cares about - cite real tax forms, real accounting rules. Be technically accurate.",
  "pricingForThisBuyer": "100-160 words: how the $799 one-time + optional $99/year payroll updates math out vs subscription competitors for this specific buyer",
  "honestTradeoff": "100-160 words: where FreshLedger is NOT the right fit for this buyer profile (e.g., if they need real-time multi-user, if they need native mobile, if they need automatic bank feeds)",
  "faq": [
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"}
  ]
}

Total prose minimum: 1200 words across fields. Aim for 1400-1800.

${commonRules()}`;
}

function featurePrompt(feat) {
  return `You are writing a feature deep-dive landing page: FreshLedger Pro - ${feat.name}.

Feature angle: ${feat.angle}.
Competitor weakness this page exploits: ${feat.competitorWeakness}.

Target search queries:
${feat.targetQueries.map(q => '  - ' + q).join('\n')}

Output JSON with this exact schema:
{
  "h1": "${feat.name} in FreshLedger Pro",
  "metaTitle": "50-60 chars including the feature name",
  "metaDescription": "140-160 chars, compelling, names the user benefit",
  "introParagraph": "120-180 words: what the feature does and why a buyer cares",
  "howItWorks": "260-380 words: walk through how the feature works end-to-end with concrete steps and accurate accounting/tax terminology",
  "whyItMatters": "200-300 words: the business or compliance reason this feature exists - cite real tax forms, IRS rules, or accounting standards as appropriate",
  "comparedToCompetitors": "180-260 words: how the major alternatives (QuickBooks Online, QuickBooks Desktop, Xero, Wave as appropriate) handle this need - be accurate",
  "limitations": "100-160 words: what this feature does NOT do (be honest - e.g., depreciation: 'does not handle book depreciation separate from tax; no asset-impairment journal entries automated')",
  "faq": [
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"},
    {"q": "...", "a": "60-110 word answer"}
  ]
}

Total prose minimum: 1100 words across fields. Aim for 1300-1700.

${commonRules()}`;
}

function validate(parsed, minWords, requiredKeys) {
  if (!parsed) return 'parsing failed';
  for (const key of requiredKeys) {
    if (!(key in parsed)) return `missing field: ${key}`;
  }
  if (!Array.isArray(parsed.faq) || parsed.faq.length < 5) return 'faq must have 5 items';
  const proseFields = Object.entries(parsed).filter(([k]) => k !== 'faq' && k !== 'metaTitle' && k !== 'metaDescription' && k !== 'h1');
  const faqText = parsed.faq.map(f => (f.q || '') + ' ' + (f.a || '')).join(' ');
  const allText = proseFields.map(([_, v]) => typeof v === 'string' ? v : '').join(' ') + ' ' + faqText;
  const wordCount = allText.split(/\s+/).filter(Boolean).length;
  if (wordCount < minWords) return `word count too low: ${wordCount} (need ${minWords})`;
  return null;
}

async function generateOne(category, slug, prompt, minWords, requiredKeys) {
  const cacheFile = path.join(GENERATED_DIR, category, `${slug}.json`);
  if (fs.existsSync(cacheFile)) {
    console.log(`  SKIP ${category}/${slug} (cached)`);
    return { status: 'skipped' };
  }
  try {
    const response = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 8000,
      messages: [{ role: 'user', content: prompt }]
    });
    const text = response.content[0].text.trim();
    const jsonText = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      const err = `${category}/${slug}: JSON parse error: ${e.message}`;
      console.log(`  FAIL ${err}`);
      fs.appendFileSync(FAILURES_LOG, err + '\n');
      return { status: 'failed' };
    }
    const validationError = validate(parsed, minWords, requiredKeys);
    if (validationError) {
      const err = `${category}/${slug}: ${validationError}`;
      console.log(`  FAIL ${err}`);
      fs.appendFileSync(FAILURES_LOG, err + '\n');
      return { status: 'failed' };
    }
    fs.writeFileSync(cacheFile, JSON.stringify(parsed, null, 2));
    console.log(`  OK   ${category}/${slug}`);
    return { status: 'success' };
  } catch (e) {
    const err = `${category}/${slug}: API error: ${e.message}`;
    console.log(`  FAIL ${err}`);
    fs.appendFileSync(FAILURES_LOG, err + '\n');
    return { status: 'failed' };
  }
}

async function main() {
  console.log(`Generating content for ${SITE_CONFIG.name}...`);
  console.log(`Total pages: ${COMPETITORS.length + BUSINESS_TYPES.length + FEATURES.length} (${COMPETITORS.length} vs + ${BUSINESS_TYPES.length} for + ${FEATURES.length} features)`);

  const stats = { success: 0, failed: 0, skipped: 0 };

  const compReq = ['h1','metaTitle','metaDescription','introParagraph','pricingComparison','whereFreshLedgerWins','honestTradeoff','whoShouldSwitch','whoShouldStay','faq'];
  for (const c of COMPETITORS) {
    const r = await generateOne('vs', c.slug, comparisonPrompt(c), 1500, compReq);
    stats[r.status]++;
    await new Promise(r => setTimeout(r, 1000));
  }

  const btReq = ['h1','metaTitle','metaDescription','introParagraph','whyItFits','specificWorkflows','industrySpecifics','pricingForThisBuyer','honestTradeoff','faq'];
  for (const bt of BUSINESS_TYPES) {
    const r = await generateOne('for', bt.slug, businessTypePrompt(bt), 1200, btReq);
    stats[r.status]++;
    await new Promise(r => setTimeout(r, 1000));
  }

  const featReq = ['h1','metaTitle','metaDescription','introParagraph','howItWorks','whyItMatters','comparedToCompetitors','limitations','faq'];
  for (const f of FEATURES) {
    const r = await generateOne('features', f.slug, featurePrompt(f), 1100, featReq);
    stats[r.status]++;
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log('\n=== Summary ===');
  console.log(`Success: ${stats.success}`);
  console.log(`Failed:  ${stats.failed}`);
  console.log(`Skipped: ${stats.skipped}`);
  if (stats.failed > 0) console.log(`Failures logged to ${FAILURES_LOG}`);
}

main().catch(console.error);
