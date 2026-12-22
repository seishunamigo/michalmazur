import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { parseHTML } from 'linkedom';
import { pages, pagePath, localHref } from './seo-config.mjs';

const root = resolve(import.meta.dirname,'..');
const read = f => readFileSync(resolve(root,f),'utf8');
const document = f => parseHTML(read(f)).document;
const variants = Object.entries(pages).flatMap(([file,c]) => c.langs.map(lang => ({file,lang,path: lang === 'en' ? file : `${lang}/${file}`})));
const shown = node => !node.closest('[hidden]');

test('every language has its own canonical, reciprocal alternates and static heading', () => {
  for (const {file,lang,path} of variants) {
    const doc = document(path);
    assert.equal(doc.documentElement.lang, lang,path);
    assert.equal(doc.documentElement.dataset.pageLanguage,lang,path);
    assert.equal(doc.querySelector('link[rel="canonical"]').href,`https://mazur.jp${pagePath(file,lang)}`,path);
    assert.equal([...doc.querySelectorAll('h1')].filter(shown).length,1,path);
    for (const other of pages[file].langs) {
      assert.equal(doc.querySelector(`link[hreflang="${other}"]`).href,`https://mazur.jp${pagePath(file,other)}`,path);
      assert.equal(doc.querySelector(`.language-switch a[data-lang="${other}"]`).getAttribute('href'),pagePath(file,other),path);
    }
    assert.equal(doc.querySelectorAll('.language-switch button').length,0,path);
    assert.equal(doc.querySelector('[data-i18n="navResearch"]').textContent,{en:'Research',pl:'Badania',ja:'研究'}[lang],path);
    assert.ok(!doc.querySelector('meta[name="robots"]')?.content.includes('noindex'),path);
  }
});

test('all internal page/resource links resolve, including fragments', () => {
  for (const {path} of variants) {
    const doc = document(path);
    const ids = [...doc.querySelectorAll('[id]')].map(n=>n.id);
    assert.equal(ids.length,new Set(ids).size,`duplicate IDs: ${path}`);
    for (const node of doc.querySelectorAll('[href], [src], [poster]')) {
      const value = node.getAttribute('href') || node.getAttribute('src') || node.getAttribute('poster');
      if (/^(?:mailto:|tel:|data:|javascript:)/.test(value)) continue;
      const url = new URL(value,`https://mazur.jp/${path}`);
      if (url.origin !== 'https://mazur.jp') continue;
      let target = decodeURIComponent(url.pathname).slice(1);
      if (!target || target.endsWith('/')) target += 'index.html';
      assert.ok(existsSync(resolve(root,target)),`${path}: missing ${value}`);
      if (url.hash && target.endsWith('.html')) {
        const targetDoc = target === path ? doc : document(target);
        assert.ok(targetDoc.getElementById(decodeURIComponent(url.hash.slice(1))),`${path}: missing fragment ${value}`);
        if (shown(node)) assert.ok(!targetDoc.getElementById(decodeURIComponent(url.hash.slice(1))).closest('[data-lang-panel][hidden]'),`${path}: fragment in hidden language panel ${value}`);
      }
    }
  }
});

test('updates and homepage news exist without JavaScript', () => {
  const dataContext = { window: {} };
  vm.runInNewContext(read('updates.js'), dataContext);
  const updates = [...dataContext.window.identitySiteUpdates.updates].sort((a, b) => b.date.localeCompare(a.date));
  for (const lang of ['en','pl','ja']) {
    const prefix = lang === 'en' ? '' : lang + '/';
    const archive = document(prefix+'updates.html');
    const home = document(prefix+'index.html');
    const latest = updates[0].url;
    const expectedHref = localHref(typeof latest === 'string' ? latest : latest[lang] || latest.en, lang);
    assert.equal(archive.querySelectorAll('.update-entry').length, updates.length);
    assert.equal(archive.querySelector('.update-entry a').getAttribute('href'), expectedHref);
    assert.ok(!archive.querySelector('[data-updates-status]'));
    assert.equal(home.querySelectorAll('[data-updates-list] .update-entry').length, Math.min(3, updates.length));
    assert.equal(home.querySelector('[data-updates-list] .update-entry a').getAttribute('href'), expectedHref);
    assert.ok(!home.querySelector('[data-updates-module]').hasAttribute('hidden'));
    assert.ok(!home.querySelector('.nav .nav-updates-link'), 'homepage menu matches the other pages');
    assert.ok(home.querySelector('#latest-updates[data-updates-module]'));
    const image = updates[0].image;
    if (image) {
      for (const page of [home, archive]) {
        const thumb = page.querySelector('.update-entry img');
        assert.equal(thumb.getAttribute('src'), image.src);
        assert.equal(thumb.getAttribute('alt'), image.alt[lang]);
        assert.equal(thumb.getAttribute('loading'), 'lazy');
      }
    }
  }
});

test('original quotations remain unchanged on existing pages', () => {
  for (const file of Object.keys(pages)) {
    let published;
    try { published = execFileSync('git',['show',`origin/main:${file}`],{cwd:root,encoding:'utf8',stdio:['ignore','pipe','ignore']}); }
    catch { continue; } // a page that is not published yet has no original quotations to protect
    const old = parseHTML(published).document;
    const quotes = doc => [...doc.querySelectorAll('blockquote')].map(n=>n.textContent.replace(/\s+/g,' ').trim());
    const actual = quotes(document(file));

    // Translations are additions. Compare every original on its own page.
    if (file === 'tokyo-game-show-reporting.html' && !old.querySelector('[data-lang-panel="ja"]')) {
      const current = document(file);
      current.querySelector('[data-lang-panel="ja"]')?.remove();
      assert.deepEqual(quotes(current).sort(), quotes(old).sort(), file);
    } else assert.deepEqual(actual.sort(), quotes(old).sort(), file);
  }
});

test('reading order, skip links and responsive photos are available in static HTML', () => {
  for (const {path} of variants) {
    const doc = document(path);
    assert.equal(doc.body.firstElementChild.className,'skip-link',path);
    assert.equal(doc.querySelector('main').getAttribute('tabindex'),'-1',path);
    for (const img of doc.querySelectorAll('img[src^="/assets/"]')) {
      assert.ok(Number(img.getAttribute('width')) > 0,`${path}: image width`);
      assert.ok(Number(img.getAttribute('height')) > 0,`${path}: image height`);
      if (!img.closest('.site-header') && !img.classList.contains('hero-image')) assert.equal(img.getAttribute('loading'),'lazy');
      for (const candidate of (img.getAttribute('srcset') || '').split(',').filter(Boolean)) assert.ok(existsSync(resolve(root,'.'+candidate.trim().split(' ')[0])),candidate);
    }
  }
  for (const prefix of ['', 'pl/', 'ja/']) {
    const doc = document(prefix+'index.html');
    const sections = [...doc.querySelector('main').children];
    assert.ok(sections.indexOf(doc.querySelector('[data-updates-module]')) < sections.indexOf(doc.querySelector('.start-here')), 'recent updates come before the three routes');
    assert.equal(doc.querySelector('.hero-image').getAttribute('fetchpriority'),'high');
  }
});

test('sitemap covers all published variants, without query variants or fabricated dates', () => {
  const xml = read('sitemap.xml');
  assert.equal([...xml.matchAll(/<loc>/g)].length,variants.length);
  for (const {file,lang} of variants) assert.ok(xml.includes(`<loc>https://mazur.jp${pagePath(file,lang)}</loc>`));
  assert.ok(!/<loc>[^<]*\?/.test(xml) && !xml.includes('<lastmod>'));
});

test('runtime link routing matches build routing, including Japanese fallback', () => {
  const script = read('script.js');
  const fn = vm.runInNewContext(script.slice(script.indexOf('const portfolioHref ='),script.indexOf('const languageFromUrl ='))+'; portfolioHref', {window:{location:{origin:'https://mazur.jp'}},document:{documentElement:{lang:'en'}},URL});
  for (const href of ['workshops.html#teaching-design-studio','achievements.html#educational-spaces-2026-en','writing.html','/pl/updates.html','assets/story/klamka-ticket.png','https://example.com']) {
    for (const lang of ['en','pl','ja']) assert.equal(fn(href,lang),localHref(href,lang),`${lang}: ${href}`);
  }
});

test('build is deterministic and can run twice without accumulating content', () => {
  const hashes = () => Object.fromEntries(variants.map(({path})=>[path,createHash('sha256').update(read(path)).digest('hex')]));
  const before = hashes();
  execFileSync(process.execPath,['tools/build-seo.mjs'],{cwd:root});
  assert.deepEqual(hashes(),before);
});
