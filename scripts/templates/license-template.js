import fs from 'fs';
import { SITE_CONFIG } from '../data/config.js';
import { head, nav, footer, escapeHtml } from './shared-components.js';

// The license agreement page. scripts/data/license.md is a copy of the app's docs/EULA.md, word for word;
// change the agreement in the app first, then copy the file here.
const inline = (s) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export function renderLicense() {
  const text = fs.readFileSync(new URL('../data/license.md', import.meta.url), 'utf8');
  const body = text.split(/\r?\n\s*\r?\n/).map(b => b.trim()).filter(b => b && !b.startsWith('# ')).map(b =>
    b.startsWith('## ') ? `  <h2>${inline(b.slice(3).replace(/\*\*/g, ''))}</h2>` : `  <p>${inline(b)}</p>`).join('\n');
  return `${head({
    title: `License Agreement - ${SITE_CONFIG.name}`,
    description: 'The FreshLedger License Agreement shown by the program before first use.',
    canonicalPath: '/license/'
  })}
${nav()}
<header class="hero"><div class="wrap">
  <span class="pill">License</span>
  <h1>FreshLedger License Agreement</h1>
  <p class="lead">The agreement FreshLedger Pro, the Trial and the Accountant Edition show before first use.</p>
</div></header>

<section class="section"><div class="wrap prose">
${body}
</div></section>

${footer()}`;
}
