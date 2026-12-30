import { SITE_CONFIG } from '../data/config.js';

export function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function linkAccountant(html) {
  return html.split('free $0 Accountant Edition download').join(`<a href="${SITE_CONFIG.accountantUrl}">free $0 Accountant Edition download</a>`);
}

export function head({ title, description, canonicalPath, jsonLd = [] }) {
  // Canonical must equal the served 200 URL exactly, matching the sitemap: no trailing slash
  // (cleanUrls:true, trailingSlash:false). Templates historically passed a trailing-slash path
  // (e.g. "/pricing/"), which disagreed with the no-slash sitemap and internal links.
  const normPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
  const canonical = `https://${SITE_CONFIG.domain}${normPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="https://${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="https://${SITE_CONFIG.domain}${SITE_CONFIG.ogImage}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
${jsonLd.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
<style>
*,*::before,*::after{box-sizing:border-box}
body{margin:0;font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#0A1628;line-height:1.6;font-size:16px;-webkit-font-smoothing:antialiased}
a{color:${SITE_CONFIG.accentBlue};text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
.nav{background:${SITE_CONFIG.primaryColor};color:#fff;padding:16px 0;position:sticky;top:0;z-index:50}
.nav-inner{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.brand{color:#fff;font-weight:800;font-size:18px;text-decoration:none}
.brand:hover{text-decoration:none}
.brand .pro{color:${SITE_CONFIG.accentColor}}
.nav-links{display:flex;gap:22px;flex-wrap:wrap;align-items:center}
.nav-links a{color:#cdd5e0;font-size:14px;font-weight:500}
.nav-links a:hover{color:#fff;text-decoration:none}
.nav-drop{position:relative;display:inline-block}
.nav-drop>a{cursor:pointer}
.nav-drop>a::after{content:" \\25BE";font-size:11px;color:#8fa3bd}
.nav-drop-menu{display:none;position:absolute;top:100%;left:0;background:#fff;color:${SITE_CONFIG.primaryColor};border:1px solid #cdd5e0;border-radius:8px;padding:8px 0;min-width:230px;box-shadow:0 8px 24px rgba(0,0,0,.18);z-index:60}
.nav-drop:hover .nav-drop-menu,.nav-drop:focus-within .nav-drop-menu{display:block}
.nav-drop-menu a{display:block;padding:8px 16px;font-size:14px;color:${SITE_CONFIG.primaryColor};text-decoration:none}
.nav-drop-menu a:hover{background:#f6f8fb;text-decoration:none}
.nav-buy{background:${SITE_CONFIG.accentColor};color:${SITE_CONFIG.primaryColor};padding:8px 16px;border-radius:6px;font-weight:700;font-size:14px}
.nav-buy:hover{background:#15a387;text-decoration:none;color:${SITE_CONFIG.primaryColor}}
.hero{background:linear-gradient(180deg,${SITE_CONFIG.primaryColor} 0%,#142844 100%);color:#fff;padding:64px 0 56px}
.hero h1{font-size:40px;line-height:1.15;margin:0 0 16px;font-weight:800;letter-spacing:-0.02em}
.hero .lead{font-size:19px;color:#cdd5e0;margin:0 0 24px;max-width:760px}
.pill{display:inline-block;background:rgba(26,188,156,.15);color:${SITE_CONFIG.accentColor};padding:6px 12px;border-radius:99px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:16px}
.section{padding:48px 0}
.section h2{font-size:28px;margin:0 0 18px;letter-spacing:-0.01em}
.section h3{font-size:20px;margin:24px 0 10px}
.section p{margin:0 0 14px}
.prose{font-size:16.5px;line-height:1.7}
.cta-block{background:${SITE_CONFIG.primaryColor};color:#fff;padding:40px 0;margin:48px 0;border-radius:14px}
.cta-block .wrap{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}
.cta-block h3{color:#fff;font-size:24px;margin:0}
.cta-block .sub{color:#cdd5e0;font-size:15px;margin:0}
.cta-btn{display:inline-block;background:${SITE_CONFIG.accentColor};color:${SITE_CONFIG.primaryColor};padding:14px 28px;border-radius:8px;font-weight:800;font-size:17px;text-decoration:none;transition:background .15s}
.cta-btn:hover{background:#15a387;text-decoration:none;color:${SITE_CONFIG.primaryColor}}
.cta-note{color:#94a3b8;font-size:13px;margin-top:6px}
.grid{display:grid;gap:16px}
.grid-3{grid-template-columns:repeat(3,1fr)}
.grid-2{grid-template-columns:repeat(2,1fr)}
.card{background:#f6f8fb;border:1px solid #e3e8ef;border-radius:10px;padding:20px}
.card h4{margin:0 0 8px;font-size:16px}
.card p{margin:0;font-size:14.5px;color:#42526e}
.faq-item{border-bottom:1px solid #e3e8ef;padding:18px 0}
.faq-item:last-child{border-bottom:none}
.faq-q{font-weight:700;font-size:16.5px;margin-bottom:8px;color:${SITE_CONFIG.primaryColor}}
.faq-a{color:#42526e;font-size:15.5px}
.tag-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.tag{background:#eef2f7;color:${SITE_CONFIG.primaryColor};padding:5px 11px;border-radius:99px;font-size:12.5px;font-weight:600}
.matrix{width:100%;border-collapse:collapse;margin:14px 0;font-size:14.5px}
.matrix th,.matrix td{padding:11px 14px;border-bottom:1px solid #e3e8ef;text-align:left;vertical-align:top}
.matrix thead th{background:${SITE_CONFIG.primaryColor};color:#fff;font-weight:700;border-bottom:none}
.matrix tbody tr:nth-child(odd){background:#f6f8fb}
.matrix td:nth-child(2){color:${SITE_CONFIG.primaryColor};font-weight:600}
.matrix td:first-child{font-weight:600;color:#42526e;width:30%}
.tradeoff{background:#fff7ed;border-left:4px solid #f59e0b;padding:18px 22px;border-radius:6px;margin:18px 0}
.tradeoff h3{margin:0 0 8px;color:#92400e}
.footer{background:${SITE_CONFIG.primaryColor};color:#94a3b8;padding:40px 0 32px;margin-top:60px;font-size:14px}
.footer a{color:#cdd5e0}
.footer .cols{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}
.footer h5{color:#fff;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin:0 0 14px}
.footer ul{list-style:none;padding:0;margin:0}
.footer li{margin-bottom:6px}
.footer .copy{margin-top:30px;padding-top:20px;border-top:1px solid #1f3358;text-align:center;font-size:13px}
.cross-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}
.cross-link{display:block;background:#f6f8fb;border:1px solid #e3e8ef;padding:10px 14px;border-radius:8px;color:${SITE_CONFIG.primaryColor};font-weight:500;font-size:14.5px;transition:all .15s}
.cross-link:hover{background:${SITE_CONFIG.primaryColor};color:#fff;text-decoration:none;border-color:${SITE_CONFIG.primaryColor}}
@media(max-width:720px){
  .hero{padding:48px 0 40px}.hero h1{font-size:30px}.hero .lead{font-size:16.5px}
  .section{padding:36px 0}.section h2{font-size:23px}
  .grid-3,.grid-2,.cross-grid,.footer .cols{grid-template-columns:1fr}
  .nav-links{font-size:13px;gap:14px}
}
</style>
</head>
<body>`;
}

// All 12 competitor slugs in the order they appear in nav + footer.
const COMPETITOR_LINKS = [
  { slug: 'quickbooks-online',  label: 'QuickBooks Online' },
  { slug: 'quickbooks-desktop', label: 'QuickBooks Desktop' },
  { slug: 'xero',               label: 'Xero' },
  { slug: 'wave',               label: 'Wave' },
  { slug: 'freshbooks',         label: 'FreshBooks' },
  { slug: 'sage-50',            label: 'Sage 50' },
  { slug: 'zoho-books',         label: 'Zoho Books' },
  { slug: 'zipbooks',           label: 'ZipBooks' },
  { slug: 'bench',              label: 'Bench' },
  { slug: 'gnucash',            label: 'GnuCash' },
  { slug: 'patriot-software',   label: 'Patriot' },
  { slug: 'manager-io',         label: 'Manager.io' },
];

export function nav() {
  const compareItems = COMPETITOR_LINKS.map(c =>
    `<a href="/vs/${c.slug}">vs ${escapeHtml(c.label)}</a>`).join('');
  return `<nav class="nav"><div class="wrap nav-inner">
<a class="brand" href="/">${SITE_CONFIG.brandIcon} FreshLedger <span class="pro">Pro</span></a>
<div class="nav-links">
  <a href="/features">Features</a>
  <div class="nav-drop"><a tabindex="0">Compare</a>
    <div class="nav-drop-menu">${compareItems}</div>
  </div>
  <a href="/pricing">Pricing</a>
  <a href="/accountants">For Accountants</a>
  <a href="/about">About</a>
  <a class="nav-buy" href="${SITE_CONFIG.payhipUrl}">Buy $${SITE_CONFIG.price}</a>
</div>
</div></nav>`;
}

export function ctaBlock() {
  return `<section class="section"><div class="wrap"><div class="cta-block"><div class="wrap">
<h3>Ready to own your books?</h3>
<p class="sub">${SITE_CONFIG.tagline}</p>
<a class="cta-btn" href="${SITE_CONFIG.payhipUrl}">Buy FreshLedger Pro &mdash; $${SITE_CONFIG.price}</a>
<p class="cta-note">One-time purchase. No subscription. Free Accountant Edition for your CPA.</p>
</div></div></div></section>`;
}

export function footer() {
  return `<footer class="footer"><div class="wrap">
<div class="cols">
<div><h5>Product</h5><ul>
<li><a href="/pricing">Pricing</a></li>
<li><a href="/features/depreciation-schedule">Depreciation</a></li>
<li><a href="/features/payroll-built-in">Payroll</a></li>
<li><a href="/features/free-accountant-edition">Accountant Edition</a></li>
<li><a href="/features/iif-csv-import">QuickBooks Import</a></li>
</ul></div>
<div><h5>Compare</h5><ul>
${COMPETITOR_LINKS.map(c => `<li><a href="/vs/${c.slug}">vs ${escapeHtml(c.label)}</a></li>`).join('\n')}
</ul></div>
<div><h5>Company</h5><ul>
<li><a href="/about">About</a></li>
<li><a href="/license">License Agreement</a></li>
<li><a href="/accountants">For CPAs</a></li>
<li><a href="mailto:${SITE_CONFIG.supportEmail}">Support</a></li>
<li><a href="${SITE_CONFIG.payhipUrl}">Buy on Payhip</a></li>
</ul></div>
</div>
<p style="font-size:13px">Optional SimpleFIN bank feed (not in the Accountant Edition): a separate service with its own terms and price, paid to SimpleFIN. It syncs only when you press a button, and it has been tested with the SimpleFIN demo account only, not with a real bank connection.</p>
<p class="copy">&copy; ${new Date().getFullYear()} The Super Simple Software Company &middot; FreshLedger Pro is a one-time purchase.</p>
</div></footer>
</body></html>`;
}

export function productJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": SITE_CONFIG.name,
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Windows",
    "offers": {
      "@type": "Offer",
      "price": String(SITE_CONFIG.price),
      "priceCurrency": "USD",
      "url": SITE_CONFIG.payhipUrl,
      "availability": "https://schema.org/InStock"
    }
  };
}

export function faqJsonLd(faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };
}
