// Takes the screenshots for the visual guide (taken out of README.md on 2026-12-18; last
// version at df6e4ec), from the built site with
// FICTIONAL data only (scripts/guide/fake-data.mjs). Writes docs/guide/img/*.jpg.
//   npm run build:gh-pages && npm run stage:pages
//   NODE_PATH=<dir containing playwright> node scripts/guide/capture.mjs
// Serves dist/ itself and blocks every outside request. Numbered yellow markers match the
// numbered points in the README; after a UI change, check the numbers still match.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contactsWorkbook, exportWorkbook } from './fake-data.mjs';

const root = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const dist = resolve(root, 'dist');
const OUT = resolve(root, 'docs/guide/img') + sep;
import { SITE_BASE as BASE } from '../site-base.mjs'; // the site's path on GitHub Pages
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.csv': 'text/csv', '.xlsx': 'application/octet-stream', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
let playwright;
for (const base of [root, process.env.NODE_PATH, '/opt/node22/lib/node_modules'].filter(Boolean)) { try { playwright = createRequire(resolve(base, 'x.js'))('playwright'); break; } catch { /* next */ } }
if (!playwright) throw new Error('Playwright not found; set NODE_PATH.');
const { chromium, devices } = playwright;

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'bmc-guide-'));
const EXPORT = join(tmp, 'Fictional_BMC_Export.xlsx'), CONTACTS = join(tmp, 'Fictional_Contacts.xlsx'), ROTA = join(tmp, 'Team_Rota.csv');
writeFileSync(EXPORT, exportWorkbook());
writeFileSync(CONTACTS, contactsWorkbook());
writeFileSync(ROTA, 'Name,Shift\nAlex Example,Morning\n');

const server = createServer((q, r) => {
  let url = decodeURIComponent((q.url || '/').split('?')[0]);
  if (!url.startsWith(BASE)) { r.writeHead(404); r.end(); return; }
  url = url.slice(BASE.length);
  if (url === '' || url.endsWith('/')) url += 'index.html';
  const file = resolve(dist, url);
  if (!file.startsWith(dist + sep)) { r.writeHead(403); r.end(); return; }
  try { r.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' }); r.end(readFileSync(file)); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const origin = `http://127.0.0.1:${server.address().port}`, site = origin + BASE;

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const failures = [];
const run = async (name, fn) => { try { await fn(); console.log('ok', name); } catch (e) { failures.push(name); console.log('FAIL', name, e.message.split('\n')[0]); } };

// Numbered markers: a yellow outline just outside each element, and a number badge in the
// first nearby spot (left, above, right, below ...) that covers no text, form control, image
// or other marker. Inside an open modal <dialog> they are drawn in the dialog (top layer).
async function mark(target, items) {
  await target.evaluate((items) => {
    const find = (s) => { if (s.css && !s.text) return document.querySelectorAll(s.css)[s.i || 0]; const all = [...document.querySelectorAll(s.css || 'button,a,label,h2,h3,summary,select,input,textarea,div,span,p,td,tr,legend,fieldset,dt')]; const hits = all.filter((e) => (e.textContent || '').trim().startsWith(s.text)); return hits[s.i || 0] || hits[0]; };
    const S = 30, G = 6, doc = document.documentElement;
    const toDoc = (r) => ({ l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY });
    const area = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
    function obstaclesIn(scope) {
      const out = [], walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT), range = document.createRange();
      // the visible part of a text box: text cut off with "…" (overflow) is not on screen
      const clipOf = (el) => { for (let a = el; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') return toDoc(a.getBoundingClientRect()); } return null; };
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent.trim() || n.parentElement?.closest('.gm')) continue;
        range.selectNodeContents(n);
        const c = clipOf(n.parentElement);
        for (const r of range.getClientRects()) if (r.width >= 1 && r.height >= 1) { const d = toDoc(r); out.push({ ...d, vis: c ? { l: Math.max(d.l, c.l), t: Math.max(d.t, c.t), r: Math.min(d.r, c.r), b: Math.min(d.b, c.b) } : d }); }
      }
      for (const el of scope.querySelectorAll('input,select,textarea,button,summary,img,svg,canvas,iframe,[role=img],[role=combobox]')) { const r = el.getBoundingClientRect(); if (r.width >= 1 && r.height >= 1) out.push(toDoc(r)); }
      return out;
    }
    const marks = [], cache = new Map(), placed = [];
    for (const [sel, n, o = {}] of items) {
      const el = find(typeof sel === 'string' ? { css: sel } : sel);
      if (!el) { window.__markerMissing = (window.__markerMissing || 0) + 1; continue; }
      const pad = o.pad ?? 4, e = toDoc(el.getBoundingClientRect());
      marks.push({ el, n, B: { l: e.l - pad, t: e.t - pad, r: e.r + pad, b: e.b + pad } });
    }
    for (const { el, n, B } of marks) {
      const host = el.closest('dialog[open]'), key = host || document.body;
      if (!cache.has(key)) cache.set(key, obstaclesIn(key));
      const obstacles = cache.get(key), others = marks.filter((m) => m.el !== el).map((m) => m.B);
      const bounds = host ? { l: scrollX + 2, t: scrollY + 2, r: scrollX + innerWidth - 2, b: scrollY + innerHeight - 2 } : { l: 2, t: 2, r: doc.clientWidth - 2, b: Math.max(doc.scrollHeight, innerHeight) - 2 };
      const midY = (B.t + B.b) / 2, midX = (B.l + B.r) / 2;
      const spots = [[B.l - S - G, midY - S / 2], [B.l - S / 2, B.t - S - 2], [B.r + G, midY - S / 2], [B.r - S / 2, B.t - S - 2], [B.l - S - G, B.t], [B.r + G, B.t], [midX - S / 2, B.t - S - 2], [B.l - S / 2, B.b + 2], [B.r - S / 2, B.b + 2], [B.l - S / 2, B.t - S / 2],
        // tried last, so markers that already sit clear keep their place: inside the top and bottom corners
        [B.r - S - G, B.t - S - 2], [B.l + G, B.t - S - 2], [B.r - S - G, B.b + 2], [B.l + G, B.b + 2]];
      let best = null, bestCost = Infinity;
      for (const [x0, y0] of spots) {
        const x = Math.min(Math.max(x0, bounds.l), bounds.r - S), y = Math.min(Math.max(y0, bounds.t), bounds.b - S); // past an edge: slide back inside
        const R = { l: x, t: y, r: x + S, b: y + S };
        let cost = area(R, B) * 4;
        for (const ob of obstacles) cost += area(R, ob);
        for (const ob of others) cost += area(R, ob) * 2;
        for (const pl of placed) cost += area(R, pl) * 8;
        if (cost < bestCost) { best = R; bestCost = cost; if (cost === 0) break; }
      }
      placed.push(best);
      window.__markerCost = (window.__markerCost || 0) + bestCost;
      window.__markerText = (window.__markerText || 0) + obstacles.filter((ob) => ob.vis).reduce((sum, ob) => sum + area(best, ob.vis), 0);
      let ox = 0, oy = 0;
      if (host) { const d = host.getBoundingClientRect(); host.style.overflow = 'visible'; ox = -(d.left + scrollX) - host.clientLeft + host.scrollLeft; oy = -(d.top + scrollY) - host.clientTop + host.scrollTop; }
      const box = document.createElement('div'); box.className = 'gm';
      Object.assign(box.style, { position: 'absolute', left: B.l + ox + 'px', top: B.t + oy + 'px', width: B.r - B.l + 'px', height: B.b - B.t + 'px', border: '3px solid #f2b300', borderRadius: '10px', boxShadow: '0 0 0 3px rgba(255,216,74,.35)', zIndex: 2147483646, pointerEvents: 'none', boxSizing: 'border-box' });
      const dot = document.createElement('div'); dot.className = 'gm'; dot.textContent = n;
      Object.assign(dot.style, { position: 'absolute', left: best.l + ox + 'px', top: best.t + oy + 'px', width: S + 'px', height: S + 'px', borderRadius: '50%', background: '#ffd84a', color: '#101418', border: '2px solid #101418', font: '800 16px/26px Arial,sans-serif', textAlign: 'center', zIndex: 2147483647, pointerEvents: 'none', boxSizing: 'border-box' });
      (host || document.body).append(box, dot);
    }
  }, items);
  const [cost, missing, onText] = await target.evaluate(() => { const r = [window.__markerCost || 0, window.__markerMissing || 0, window.__markerText || 0]; window.__markerCost = 0; window.__markerMissing = 0; window.__markerText = 0; return r; });
  if (missing) throw new Error(`${missing} marker target(s) not found: the screen changed`);
  if (onText > 0) console.log(`   WARNING: a marker covers text (${Math.round(onText)} px²): move it (see the spots list)`);
  else if (cost > 200) console.log(`   note: a marker touches something (${Math.round(cost)} px²): check the picture`);
}
const unmark = (target) => target.evaluate(() => document.querySelectorAll('.gm').forEach((e) => e.remove()));
const shoot = async (page, name, opts = {}) => { await page.waitForTimeout(300); await page.screenshot({ path: OUT + name + '.jpg', type: 'jpeg', quality: 80, ...(opts.clip ? { clip: opts.clip } : {}), ...(opts.fullPage ? { fullPage: true } : {}) }); };
const scrollTo = (frame, css, offset = 12) => frame.evaluate(([css, offset]) => { const el = document.querySelector(css); el.scrollIntoView({ block: 'start' }); scrollBy(0, -offset); }, [css, offset]);

async function newApp(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1536, height: 864 }, deviceScaleFactor: 1, timezoneId: 'Asia/Singapore', locale: 'en-SG', acceptDownloads: true, ...opts });
  await ctx.route((u) => !u.href.startsWith(origin) && !u.href.startsWith('data:') && !u.href.startsWith('blob:'), (route) => route.abort());
  const p = await ctx.newPage();
  await p.clock.setFixedTime(new Date('2026-12-16T17:30:00+08:00'));
  p.on('dialog', (d) => d.accept().catch(() => {}));
  return { ctx, p };
}
const settled = (p) => p.waitForFunction(() => document.querySelectorAll('.tool-tab-badge').length === 3 && !document.querySelector('.tool-tab-badge-busy'), null, { timeout: 60000 });
async function loadShared(p, file = EXPORT) { const fc = p.waitForEvent('filechooser'); await p.locator('.shared-file-button').click(); await (await fc).setFiles(file); await settled(p); await p.waitForTimeout(500); }
const frameOf = (p, part) => p.frames().find((f) => f.url().includes(part));

try {
  // ---------- 1. Getting started + WhatsApp Report ----------
  const { ctx, p } = await newApp();
  await p.goto(site);
  await p.waitForTimeout(1200);
  await run('s01', async () => { await mark(p, [['.tool-tabs', 1], ['.shared-file', 2], ['.theme-toggle', 3]]); await shoot(p, 's01-open'); await unmark(p); });
  await loadShared(p);
  await run('s02', async () => { await mark(p, [['.tool-tabs', 1], ['.shared-file', 2]]); await shoot(p, 's02-loaded', { clip: { x: 0, y: 0, width: 1536, height: 150 } }); await unmark(p); });
  await run('w01', async () => { await p.evaluate(() => scrollTo(0, 0)); await mark(p, [[{ css: 'main select', i: 0 }, 1], [{ text: 'Required columns are mapped', css: 'div,p' }, 2], [{ text: 'Save Mapping & Continue', css: 'button' }, 3]]); await shoot(p, 'w01-mapping', { fullPage: true }); await unmark(p); });
  await p.getByRole('button', { name: 'Save Mapping & Continue' }).click();
  await p.waitForTimeout(600);
  await run('w02', async () => {
    await p.getByRole('button', { name: 'Use BMC suggestions' }).click();
    await p.waitForTimeout(500);
    await mark(p, [[{ text: 'Use BMC suggestions', css: 'button' }, 1], [{ text: 'EUC', css: 'h2,h3' }, 2], [{ text: 'Review / Unassigned', css: 'h2,h3,div' }, 3]]);
    await shoot(p, 'w02-engineers', { fullPage: true }); await unmark(p);
  });
  await run('w03', async () => { await p.locator('nav, aside').getByText('Rules', { exact: true }).click(); await p.waitForTimeout(400); await shoot(p, 'w03-rules'); });
  await p.locator('nav, aside').getByText('Dashboard', { exact: true }).click();
  await p.waitForTimeout(900);
  await run('w04', async () => {
    const feedback = p.locator('input[type="number"]'); // fictional feedback-form counts
    for (let i = 0; i < Math.min(await feedback.count(), 3); i++) await feedback.nth(i).fill(String([3, 1, 0][i]));
    await p.waitForTimeout(300);
    await shoot(p, 'hero', { fullPage: true, clip: { x: 0, y: 0, width: 1536, height: 1000 } });
    await mark(p, [[{ text: 'Save as JPEG', css: 'button' }, 1], [{ text: 'Copy image', css: 'button' }, 2], ['.dashboard-filter-bar', 3], [{ css: 'input[type="number"]' }, 4]]);
    await shoot(p, 'w04-dashboard'); await unmark(p);
  });
  await run('w06', async () => { const dl = p.waitForEvent('download'); await p.getByRole('button', { name: 'Save as JPEG' }).click(); await (await dl).saveAs(OUT + 'w06-whatsapp-export.jpg'); });
  await run('w05', async () => { const s = p.getByText('Closed on report date', { exact: true }); await s.click(); await p.waitForTimeout(400); await s.evaluate((e) => { e.scrollIntoView({ block: 'start' }); scrollBy(0, -90); }); await shoot(p, 'w05-lists'); });
  await run('w07', async () => { await p.locator('nav, aside').getByText('Ticket Data', { exact: true }).click(); await p.waitForTimeout(600); await shoot(p, 'w07-ticketdata'); });
  await run('w09', async () => { await p.locator('nav, aside').getByText('Configuration', { exact: true }).click(); await p.waitForTimeout(400); await mark(p, [[{ text: 'Export configuration', css: 'button' }, 1], [{ text: 'Choose JSON', css: 'button,label' }, 2]]); await shoot(p, 'w09-config'); await unmark(p); });

  // ---------- 2. Email Reports ----------
  await p.locator('.tool-tab', { hasText: 'Email Reports' }).click();
  await p.waitForTimeout(900);
  const em = frameOf(p, '/daily-email/');
  await run('e01', async () => {
    await em.locator('#toInput').fill('it-team@example.com'); await em.locator('#ccInput').fill('manager@example.com');
    await mark(em, [['#toInput', 1], ['#ccInput', 2], ['#subjectInput', 3], ['#saveSettings', 4]]); await shoot(p, 'e01-setup'); await unmark(em);
    await em.locator('#saveSettings').click();
    await em.waitForFunction(() => !document.getElementById('toast')?.classList.contains('show'), null, { timeout: 10000 }); // the "Settings saved" pop-up has gone
    await p.waitForTimeout(400);
  });
  await run('e02', async () => { await em.evaluate(() => scrollTo(0, 0)); await mark(em, [['#reportContent', 1], [{ text: 'Report date', css: 'label,span,div' }, 2], ['#groupFilter', 3], [{ text: 'Contracts', css: 'label,span,div' }, 4], ['#eventFilter', 5], [{ text: 'Lists in the daily email', css: 'div,p,span,legend,fieldset' }, 6], ['#latestBtn', 7]]); await shoot(p, 'e02-options'); await unmark(em); });
  await run('e03', async () => {
    await scrollTo(em, '#detailsToggle', 140); await mark(em, [['#detailsToggle', 1]]); await shoot(p, 'e03-daily'); await unmark(em);
    await em.locator('#detailsToggle').click(); await p.waitForTimeout(400); await scrollTo(em, '#detailsToggle', 140); await shoot(p, 'e03b-lists'); await em.locator('#detailsToggle').click();
  });
  await run('e04', async () => { await scrollTo(em, '#emailVariant', 150); await mark(em, [['#emailVariant', 1], ['#clientChoice', 2], ['#signatureChoice', 3], ['#openOutlook', 4], ['#copyHtml', 5], ['#downloadHtml', 6]]); await shoot(p, 'e04-export'); await unmark(em); });
  await run('e05', async () => { await scrollTo(em, '#emailFrame', 20); await shoot(p, 'e05-email'); });
  await run('e07', async () => { await em.evaluate(() => scrollTo(0, 0)); await em.locator('#reportContent').selectOption('monthly'); await p.waitForTimeout(600); await shoot(p, 'e07-monthly-options'); await scrollTo(em, '#emailFrame', -200); await shoot(p, 'e07b-monthly'); });
  await run('e08', async () => {
    await em.evaluate(() => scrollTo(0, 0)); await em.locator('#reportContent').selectOption('pending'); await p.waitForTimeout(600); await shoot(p, 'e08-outstanding-options'); await scrollTo(em, '#emailFrame', -200); await shoot(p, 'e08b-outstanding');
    await em.evaluate(() => scrollTo(0, 0)); await em.locator('#reportContent').selectOption('daily'); await p.waitForTimeout(400);
  });
  await run('e09', async () => {
    await em.locator('#settingsBtn').click(); await p.waitForTimeout(400); await em.locator('#senderName').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await em.locator('#senderName').fill('Alex Example'); await em.locator('#senderTitle').fill('IT Service Desk Engineer'); await em.locator('#senderCompany').fill('Example Pte Ltd'); await em.locator('#senderPhone').fill('+65 5555 0000');
    await mark(em, [['#senderName', 1], ['#profileList', 2]]); await shoot(p, 'e09-signature'); await unmark(em); await em.locator('#modalClose').click();
  });

  // ---------- 3. Customer Survey ----------
  await p.locator('.tool-tab', { hasText: 'Customer Survey' }).click();
  await p.waitForTimeout(700);
  const sv = frameOf(p, '/customer-survey/');
  await run('v01', async () => { await mark(sv, [['#editDraft', 1], ['#tickets', 2], ['#directory', 3], ['#clear', 4]]); await shoot(p, 'v01-start'); await unmark(sv); });
  await run('v02', async () => {
    await sv.locator('#editDraft').click(); await sv.locator('#draftLink').fill('https://forms.example.com/r/survey'); await p.waitForTimeout(300);
    await mark(sv, [['#draftTo', 1], ['#draftSubject', 2], ['#draftLink', 3], ['#draftMessage', 4], ['#draftDone', 5]]); await shoot(p, 'v02-draft'); await unmark(sv); await sv.locator('#draftDone').click();
  });
  await run('v03', async () => {
    await sv.locator('#directoryFile').setInputFiles(CONTACTS); await sv.locator('#directory-email').waitFor(); await sv.locator('#directorySettings').evaluate((d) => { d.open = true; }); await p.waitForTimeout(300);
    await scrollTo(sv, '#directory', 12); await mark(sv, [['#directoryInfo', 1], ['#directoryMap', 2]]); await shoot(p, 'v03-directory'); await unmark(sv);
  });
  await run('v04', async () => {
    for (const g of await sv.locator('[data-group]').all()) if (!(await g.isChecked())) await g.check();
    await p.waitForTimeout(300);
    await scrollTo(sv, '#scope', 12); await mark(sv, [['#scopeDay', 1], ['#scopeGroups', 2], ['#scopeSummary', 3], ['#match', 4]]); await shoot(p, 'v04-scope'); await unmark(sv);
  });
  await sv.locator('#match').click();
  await sv.locator('#review').waitFor();
  await p.waitForTimeout(500);
  await run('v05', async () => {
    await scrollTo(sv, '#validation', 12); await mark(sv, [['#validationSummary', 1], ['#filter', 2], ['#confirmUnique', 3]]); await shoot(p, 'v05-review-top'); await unmark(sv);
    await scrollTo(sv, '#reviewRows', 60); await shoot(p, 'v05b-review-rows');
    const nora = sv.locator('#reviewRows tr', { hasText: 'Nora Example' }).first();
    await nora.evaluate((e) => { e.scrollIntoView({ block: 'start' }); scrollBy(0, -20); });
    const guessed = await nora.getAttribute('data-id'), noMatch = await sv.locator('#reviewRows tr', { hasText: 'Visitor Unknown' }).first().getAttribute('data-id');
    await mark(sv, [[`tr[data-id="${guessed}"] td:nth-child(2)`, 1], [`tr[data-id="${noMatch}"] td:nth-child(2)`, 2]]); await shoot(p, 'v05d-review-hard'); await unmark(sv);
  });
  await run('v06', async () => {
    const row = sv.locator('#reviewRows tr', { hasText: 'Chris Example' }).first();
    await row.evaluate((e) => { e.scrollIntoView({ block: 'center' }); });
    await row.locator('[data-search]').fill('chris'); await row.locator('[data-choice]').selectOption({ index: 1 }); await p.waitForTimeout(300);
    const id = await row.getAttribute('data-id');
    await mark(sv, [[`tr[data-id="${id}"] td:nth-child(2)`, 1], [`tr[data-id="${id}"] [data-search]`, 2], [`tr[data-id="${id}"] [data-choice]`, 3], [`tr[data-id="${id}"] [data-action="confirm"]`, 4]]); await shoot(p, 'v06-ambiguous'); await unmark(sv);
    await row.locator('[data-action="confirm"]').click(); await p.waitForTimeout(300);
  });
  await run('v07', async () => {
    await sv.locator('#confirmUnique:not([disabled])').click(); await p.waitForTimeout(500); await scrollTo(sv, '#preview', 12);
    await mark(sv, [['#confirmed', 1], ['#draftRecipients', 2], ['#openOutlook', 3], ['#openGmail', 4], ['#downloadEml', 5], ['#copyBcc', 6]]); await shoot(p, 'v07-step5'); await unmark(sv);
  });
  await run('v08', async () => { await sv.locator('#openOutlook').click(); await p.waitForTimeout(400); await mark(sv, [['#sendSummary', 1], ['#sendConfirm', 2]]); await shoot(p, 'v08-send'); await unmark(sv); await sv.locator('#sendCancel').click(); });
  await run('v09', async () => {
    await sv.locator('#editDraft').click(); await sv.locator('#draftTo').fill('alex@example.com'); await p.waitForTimeout(300);
    await mark(sv, [['#draftTo', 1], ['#draftDialogStatus', 2], ['#draftBadge', 3]]); await shoot(p, 'v09-to-refused'); await unmark(sv); await sv.locator('#draftTo').fill(''); await sv.locator('#draftDone').click();
  });
  await run('d01', async () => { await p.locator('.theme-toggle').click(); await p.waitForTimeout(600); await sv.evaluate(() => scrollTo(0, 0)); await shoot(p, 'd01-dark'); await p.locator('.theme-toggle').click(); await p.waitForTimeout(300); });
  await ctx.close();

  // ---------- 4. A tab that needs a look ----------
  await run('s03', async () => {
    const { ctx, p } = await newApp(); await p.goto(site + '#/survey'); await p.waitForTimeout(1000);
    await loadShared(p, ROTA);
    await mark(p, [['.tool-tabs', 1], ['.shared-file', 2]]); await shoot(p, 's03-warning', { clip: { x: 0, y: 0, width: 1536, height: 150 } }); await ctx.close();
  });

  // ---------- 5. On a phone ----------
  await run('m', async () => {
    const { ctx, p } = await newApp({ ...devices['iPhone 13'], deviceScaleFactor: 1.5 }); await p.goto(site + '#/survey'); await p.waitForTimeout(1000); await loadShared(p);
    await shoot(p, 'm01-phone-top');
    const sv = frameOf(p, '/customer-survey/'); await sv.locator('#directoryFile').setInputFiles(CONTACTS); await sv.locator('#directory-email').waitFor({ state: 'attached' }); await p.waitForTimeout(400);
    for (const g of await sv.locator('[data-group]').all()) if (!(await g.isChecked())) await g.check();
    await sv.locator('#match').click(); await sv.locator('#review').waitFor(); await p.waitForTimeout(400);
    await scrollTo(sv, '#reviewRows', 10); await shoot(p, 'm02-phone-review');
    await p.locator('.tool-tab', { hasText: /Email/ }).click(); await p.waitForTimeout(800);
    const em = frameOf(p, '/daily-email/'); if (await em.locator('#modal').isVisible()) await em.locator('#modalClose').click();
    await scrollTo(em, '#detailsToggle', 260); await shoot(p, 'm03-phone-email'); await ctx.close();
  });
} finally {
  await browser.close();
  server.close();
  rmSync(tmp, { recursive: true, force: true });
}
if (failures.length) { console.error('FAILED: ' + failures.join(', ')); process.exit(1); }
console.log('PASS: guide screenshots written to docs/guide/img/');
