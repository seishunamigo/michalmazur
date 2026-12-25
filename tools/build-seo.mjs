import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { pages, pagePath, localHref } from './seo-config.mjs';
import { polishLabels, polishAlts, japaneseLabels, japaneseAlts } from './accessibility-copy.mjs';

const root = resolve(import.meta.dirname, '..');
const read = (file) => readFileSync(resolve(root, file), 'utf8');
const write = (file, value) => {
  mkdirSync(dirname(resolve(root, file)), { recursive: true });
  writeFileSync(resolve(root, file), value);
};
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const script = read('script.js');
const translations = vm.runInNewContext(`${script.slice(script.indexOf('const translations ='), script.indexOf('if (year)'))}; translations;`);
const updateCopyStart = script.indexOf('  const copy =', script.indexOf('const archive = document.querySelector("[data-updates-archive]")'));
const updateCopy = vm.runInNewContext(`${script.slice(updateCopyStart, script.indexOf('  const locale =', updateCopyStart))}; copy;`);
const dataContext = { window: {} };
vm.runInNewContext(read('updates.js'), dataContext);
const updates = [...dataContext.window.identitySiteUpdates.updates].sort((a,b) => b.date.localeCompare(a.date));
const pick = (value, lang) => typeof value === 'string' ? value : value[lang] || value.en;
const sources = Object.fromEntries(Object.keys(pages).filter(f => !['apu-pre-fd.html', 'tokyo-game-show-reporting.html', 'co-mix.html', 'understanding-video-games.html'].includes(f)).map(f => [f, read(f)]));
const imageManifest = JSON.parse(read('tools/image-manifest.json'));

// Same rule as shortSummary in script.js: homepage cards show the first two sentences.
function shortSummary(text, lang, max = 2) {
  if (lang === 'ja') return text.split(/(?<=[。！？])/).slice(0, max).join('').trim();
  const boundary = /([.!?])([”’"»)]?)\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ0-9“„‘"«(])/gu;
  let count = 0;
  let match;
  while ((match = boundary.exec(text))) {
    const before = text.slice(0, match.index);
    if (match[1] === '.' && (/(?:^|\D)\d{1,3}$/.test(before) || /\b(?:np|m\.in|dr|prof|ok|tzw|ul|nr|st|mr|ms|mrs|vs|e\.g|i\.e)$/i.test(before))) continue;
    count += 1;
    if (count === max) return text.slice(0, match.index + match[1].length + match[2].length);
  }
  return text;
}

function updateEntries(lang, items, compact = false) {
  return items.map(item => `<article class="update-entry${item.related ? ' with-related' : ''}" id="post-${esc(item.id)}"><a href="${esc(localHref(pick(item.url, lang), lang))}" aria-labelledby="post-${esc(item.id)}-title"><div class="update-entry-meta"><time datetime="${item.date}">${esc(new Intl.DateTimeFormat({en:'en-GB',pl:'pl-PL',ja:'ja-JP'}[lang], {dateStyle:'long',timeZone:'UTC'}).format(new Date(item.date)))}</time><span>${esc(pick(item.category, lang))}</span></div><h3 id="post-${esc(item.id)}-title">${esc(pick(item.title, lang))}</h3>${updateImage(item.image, lang)}<p>${esc(compact ? (item.short ? pick(item.short, lang) : shortSummary(pick(item.summary, lang), lang)) : pick(item.summary, lang))}</p><span class="update-entry-open">${esc(item.linkLabel ? pick(item.linkLabel, lang) : updateCopy[lang].open)} →</span></a>${item.related ? `<a class="update-entry-open related-link" href="${esc(localHref(item.related.url, lang))}">${esc(pick(item.related.label, lang))} →</a>` : ''}</article>`).join('\n');
}

// RSS feeds of the updates, one per language.
const feedCopy = {
  en: { title: 'mazur.jp · Updates', description: 'New talks, publications and achievements by Michal Maciej Mazur.' },
  pl: { title: 'mazur.jp · Nowości', description: 'Nowe wystąpienia, publikacje i osiągnięcia Michala Macieja Mazura.' },
  ja: { title: 'mazur.jp・新着情報', description: 'マズル ミハウ マチェイの最近の講演、出版物、実績。' },
};
const feedPath = (lang) => lang === 'en' ? '/feed.xml' : `/${lang}/feed.xml`;
const xml = (s) => esc(s).replaceAll('>', '&gt;');
function feed(lang) {
  const page = `https://mazur.jp${pagePath('updates.html', lang)}`;
  const items = updates.map(item => {
    const link = `${page}#post-${item.id}`;
    return `    <item>\n      <title>${xml(pick(item.title, lang))}</title>\n      <link>${xml(link)}</link>\n      <guid isPermaLink="true">${xml(link)}</guid>\n      <pubDate>${new Date(item.date + 'T00:00:00Z').toUTCString()}</pubDate>\n      <category>${xml(pick(item.category, lang))}</category>\n      <description>${xml(pick(item.summary, lang))}</description>\n    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>${xml(feedCopy[lang].title)}</title>\n    <link>${xml(page)}</link>\n    <atom:link href="https://mazur.jp${feedPath(lang)}" rel="self" type="application/rss+xml"/>\n    <description>${xml(feedCopy[lang].description)}</description>\n    <language>${lang}</language>\n${items.join('\n')}\n  </channel>\n</rss>\n`;
}

function updateImage(image, lang) {
  if (!image) return '';
  const img = `<img class="update-entry-image${image.fit === 'contain' ? ' is-contain' : ''}" src="${esc(image.src)}" width="${esc(image.width)}" height="${esc(image.height)}" alt="${esc(pick(image.alt, lang))}" loading="lazy" decoding="async">`;
  return image.credit
    ? `<figure class="update-entry-figure">${img}<figcaption>${esc(pick(image.credit, lang))}</figcaption></figure>`
    : img;
}

function renderUpdates(doc, lang) {
  doc.querySelectorAll('[data-update-label]').forEach(node => {
    const value = updateCopy[lang][node.dataset.updateLabel];
    if (value) node.textContent = value;
  });
  doc.querySelectorAll('[data-updates-module]').forEach(module => {
    module.removeAttribute('hidden');
    const list = module.querySelector('[data-updates-list]');
    list.innerHTML = updateEntries(lang, updates.slice(0, Number(list.dataset.updatesLimit) || 3), true);
  });
  const archive = doc.querySelector('[data-updates-archive]');
  if (archive) {
    const years = [...new Set(updates.map(i => i.date.slice(0,4)))];
    archive.innerHTML = years.map(year => `<section class="updates-year"><h2>${year}</h2><div class="updates-archive-list">${updateEntries(lang, updates.filter(i => i.date.startsWith(year)))}</div></section>`).join('\n');
  }
}

function topicSource(file, source = file) {
  const doc = parseHTML(sources['workshops.html']).document;
  doc.querySelectorAll('[data-topic-link]').forEach(n => n.remove());
  doc.querySelector('main').outerHTML = read(`content/topics/${source}`);
  // Use the existing header, footer and interactive passport; no invented dates or quotes.
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(n => n.remove());
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}

function addTopicLinks(doc, file) {
  doc.querySelectorAll('[data-topic-link]').forEach(n => n.remove());
  if (file === 'writing.html') {
    doc.querySelector('#key-tgs-ja .record-body')?.insertAdjacentHTML('beforeend', '<p data-topic-link><a class="text-link" href="tokyo-game-show-reporting.html">東京ゲームショウの取材写真と記事の抜粋を見る →</a></p>');
  }
  if (file === 'writing.html') for (const lang of ['en', 'pl']) {
    const article = doc.querySelector(`#key-tgs-${lang} .record-body`);
    article.querySelector('details')?.remove();
    article.insertAdjacentHTML('beforeend', `<p data-topic-link><a class="text-link" href="tokyo-game-show-reporting.html">${lang === 'pl' ? 'Tokyo Game Show: fotografie i fragmenty reportażu' : 'Tokyo Game Show: photographs and reporting excerpts'} →</a></p>`);
  }
  if (file === 'workshops.html') for (const lang of ['en','pl','ja']) {
    doc.querySelector(`#apu-prefd-spring-2026-${lang} .course-record-evidence`)?.remove();
    doc.querySelector(`#apu-prefd-spring-2026-${lang} .course-record-copy`).insertAdjacentHTML('beforeend', `<p data-topic-link><a href="apu-pre-fd.html">${{en:'Explore the Pre-FD programme and materials',pl:'Program Pre-FD i materiały z warsztatów',ja:'Pre-FDのプログラムと資料'}[lang]} →</a></p>`);
  }
}

function polishAccessibility(doc, lang) {
  doc.querySelectorAll('.skip-link').forEach(n => n.remove());
  const main = doc.querySelector('main');
  main.setAttribute('tabindex','-1');
  doc.body.insertAdjacentHTML('afterbegin', `<a class="skip-link" href="#${main.id}">${{en:'Skip to content',pl:'Przejdź do treści',ja:'本文へ移動'}[lang]}</a>`);
  if (lang === 'en') return;
  const [labels, alts] = lang === 'pl' ? [polishLabels, polishAlts] : [japaneseLabels, japaneseAlts];
  doc.querySelectorAll('[aria-label]').forEach(n => {
    const original = n.getAttribute('aria-label');
    if (labels[original]) n.setAttribute('aria-label',labels[original]);
  });
  doc.querySelectorAll('img[alt]').forEach(n => {
    if (alts[n.alt]) n.alt = alts[n.alt];
  });
}

function optimiseImages(doc) {
  for (const img of doc.querySelectorAll('img')) {
    const original = img.getAttribute('data-original-src') || img.getAttribute('src');
    const info = imageManifest[original?.split('?')[0]];
    const hero = img.classList.contains('hero-image');
    const logo = Boolean(img.closest('.site-header'));
    img.setAttribute('decoding','async');
    img.setAttribute('loading', hero || logo ? 'eager' : 'lazy');
    if (hero) img.setAttribute('fetchpriority','high');
    if (!info) continue;
    img.setAttribute('width',info.width); img.setAttribute('height',info.height);
    if (!info.variants) continue;
    img.setAttribute('data-original-src',original);
    img.src = info.variants.at(-1).src;
    img.setAttribute('srcset',info.variants.map(v=>`${v.src} ${v.width}w`).join(', '));
    // The landscape hero covers a tall phone viewport, so size it for the crop.
    img.setAttribute('sizes', hero ? '(max-width: 600px) 180vh, 100vw' : logo ? '64px' : '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 800px');
  }
}

function transform(html, file, lang) {
  const { document: doc } = parseHTML(html);
  const config = pages[file];
  const url = `https://mazur.jp${pagePath(file,lang)}`;
  doc.documentElement.lang = lang;
  doc.documentElement.setAttribute('data-page-language', lang);
  doc.documentElement.setAttribute('data-page-file', file);
  doc.documentElement.setAttribute('data-page-languages', config.langs.join(' '));
  const [title, description] = config[lang] || [doc.title, doc.querySelector('meta[name="description"]').content];
  doc.title = title;
  const meta = (attr, key, content) => {
    let node = doc.querySelector(`meta[${attr}="${key}"]`);
    if (!node) { node = doc.createElement('meta'); node.setAttribute(attr,key); doc.head.append(node); }
    node.setAttribute('content', content);
  };
  meta('name','description',description);
  meta('property','og:title',title); meta('property','og:description',description); meta('property','og:url',url);
  meta('property','og:locale',{en:'en_US',pl:'pl_PL',ja:'ja_JP'}[lang]);
  meta('name','twitter:title',title); meta('name','twitter:description',description);
  doc.querySelector('link[rel="canonical"]').href = url;
  doc.querySelectorAll('link[hreflang]').forEach(n => n.remove());
  for (const alternative of [...config.langs,'x-default']) {
    const node = doc.createElement('link'); node.rel = 'alternate'; node.hreflang = alternative;
    node.href = `https://mazur.jp${pagePath(file, alternative === 'x-default' ? (config.langs.includes('en') ? 'en' : config.langs[0]) : alternative)}`;
    doc.head.append(node);
  }
  doc.querySelectorAll('link[type="application/rss+xml"]').forEach(n => n.remove());
  const feedLink = doc.createElement('link'); feedLink.rel = 'alternate'; feedLink.type = 'application/rss+xml';
  feedLink.title = feedCopy[lang].title; feedLink.href = feedPath(lang);
  doc.head.append(feedLink);
  doc.querySelectorAll('[data-feed-link]').forEach(n => n.setAttribute('href', feedPath(lang)));
  const dictionary = translations[lang];
  doc.querySelectorAll('[data-i18n]').forEach(n => { const key = n.getAttribute('data-i18n'); if (dictionary[key]) { if (n.hasAttribute('data-i18n-html')) n.innerHTML = dictionary[key]; else n.textContent = dictionary[key]; } });
  doc.querySelectorAll('[data-i18n-aria-label]').forEach(n => { const key = n.getAttribute('data-i18n-aria-label'); if (dictionary[key]) n.setAttribute('aria-label',dictionary[key]); });
  doc.querySelectorAll('[data-person-name], [data-person-name-headline]').forEach(n => { n.textContent = lang === 'ja' ? 'マズル ミハウ マチェイ' : 'Michal Maciej Mazur'; });
  doc.querySelectorAll('[data-lang-panel]').forEach(n => {
    if (n.dataset.langPanel === lang) n.removeAttribute('hidden'); else n.setAttribute('hidden','');
  });
  // Keep shared fragment URLs pointing at the visible language panel.
  if (lang !== 'en') for (const node of [...doc.querySelectorAll('[id]')]) {
    if (node.closest('[data-lang-panel]')?.dataset.langPanel !== 'en' || /-(en|pl|ja)$/.test(node.id)) continue;
    const chapter = node.getAttribute('data-portfolio-chapter-target');
    let counterpart = chapter ? [...doc.querySelectorAll(`[data-portfolio-chapter-target="${chapter}"]`)].find(n => n.closest('[data-lang-panel]')?.dataset.langPanel === lang) : null;
    if (!counterpart && node.id === 'research-method') counterpart = doc.querySelector(`[data-lang-panel="${lang}"] .comix-demo`);
    if (!counterpart && node.matches('[data-lang-panel]')) counterpart = [...doc.querySelectorAll(`[data-lang-panel="${lang}"]`)].find(n => n.className === node.className);
    if (counterpart) {
      const anchor = doc.createElement('span'); anchor.id = node.id; anchor.className = 'anchor-target'; anchor.setAttribute('aria-hidden','true');
      node.id += '-en'; counterpart.before(anchor);
    }
  }
  addTopicLinks(doc,file);
  renderUpdates(doc,lang);
  doc.querySelectorAll('.language-switch').forEach(n => {
    n.innerHTML = ['en','pl','ja'].filter(l => config.elsewhere || config.langs.includes(l)).map(l => `<a data-lang="${l}" href="${pagePath(config.langs.includes(l) ? file : config.elsewhere,l)}" hreflang="${l}" lang="${l}" ${l === lang ? 'class="is-active" aria-current="page"' : ''}>${l === 'ja' ? 'JP' : l.toUpperCase()}</a>`).join('');
  });
  doc.querySelectorAll('a[href]').forEach(n => {
    if (n.hasAttribute('data-lang')) return;
    const panelLang = n.closest('[data-lang-panel]')?.dataset.langPanel || lang;
    let href = localHref(n.getAttribute('href'),panelLang,file);
    if (href.startsWith('#') && /-(en|pl|ja)$/.test(href)) {
      const translated = href.replace(/-(en|pl|ja)$/, `-${panelLang}`);
      if (doc.getElementById(translated.slice(1))) href = translated;
    }
    n.setAttribute('href',href);
  });
  // Root-relative resource paths work in /pl/ and /ja/ without a <base> that breaks fragments.
  for (const attr of ['src','poster','href']) doc.querySelectorAll(`[${attr}]`).forEach(n => {
    if (attr === 'href' && n.tagName === 'A') return;
    const value = n.getAttribute(attr);
    if (value && !/^(?:[a-z]+:|\/|#)/i.test(value)) n.setAttribute(attr, '/' + value);
  });
  doc.querySelectorAll('[srcset]').forEach(n => n.setAttribute('srcset',n.getAttribute('srcset').replace(/(^|,\s*)(assets\/)/g,'$1/$2')));
  doc.querySelectorAll('[style]').forEach(n => n.setAttribute('style',n.getAttribute('style').replace(/url\((["']?)(assets\/)/g,'url($1/$2')));
  if (file === 'updates.html') {
    const photo = updates.find(item => item.image)?.image;
    if (photo) doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(node => {
      node.content = new URL(photo.src, 'https://mazur.jp/').href;
    });
  }
  polishAccessibility(doc,lang);
  optimiseImages(doc);
  doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(n => n.content = new URL(n.content,'https://mazur.jp/').href);
  doc.querySelectorAll('script[type="application/ld+json"]').forEach(n => {
    const data = JSON.parse(n.textContent);
    for (const entity of data['@graph'] || [data]) {
      if (['ProfilePage','Article','WebPage'].includes(entity['@type'])) {
        entity.inLanguage = lang; entity.url = url;
        if (entity['@type'] === 'ProfilePage') entity['@id'] = `${url}#profile`;
        if (entity['@type'] === 'Article') entity.headline = doc.querySelector(`[data-lang-panel="${lang}"] h1, h1`)?.textContent || title;
      }
    }
    n.textContent = JSON.stringify(data,null,2);
  });
  doc.querySelectorAll('script[src^="/updates.js?"]').forEach(node => node.setAttribute('src', '/updates.js?v=137'));
  doc.querySelectorAll('link[data-seo-layout]').forEach(n => n.remove());
  doc.head.insertAdjacentHTML('beforeend','<link data-seo-layout rel="stylesheet" href="/seo-layout.css?v=2">');
  if (file === 'apu-pre-fd.html') doc.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/pre-fd.css?v=2">');
  if (['index.html', 'essay-games-culture-intercultural-learning.html', 'workshops.html', 'apu-pre-fd.html', 'tokyo-game-show-reporting.html'].includes(file)) {
    for (const [selector, attr, url] of [
      ['link[href^="/styles.css?"]', 'href', '/styles.css?v=134'],
      ['script[src^="/script.js?"]', 'src', '/script.js?v=134'],

    ]) doc.querySelectorAll(selector).forEach(node => node.setAttribute(attr, url));
  }
  if (['apu-pre-fd.html','tokyo-game-show-reporting.html'].includes(file)) {
    doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(node => {
      node.content = 'https://mazur.jp/assets/apu-campus-spring.jpg';
    });
  }
  if (file === 'understanding-video-games.html') doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(node => {
    node.content = 'https://mazur.jp/assets/documentary/video-games-course-plan.jpg';
  });
  if (file === 'co-mix.html') doc.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(node => {
    node.content = `https://mazur.jp/assets/co-mix/co-mix-share${lang === 'pl' ? '' : '-' + lang}.png`;
  });
  // Cookie-free visit statistics.
  doc.querySelectorAll('script[data-goatcounter]').forEach(n => n.remove());
  const stats = doc.createElement('script');
  stats.setAttribute('data-goatcounter','https://mazzijp.goatcounter.com/count');
  stats.setAttribute('async',''); stats.setAttribute('src','https://gc.zgo.at/count.js');
  doc.body.append(stats);
  // Localized documents contain only their language. The English source retains
  // all editorial panels for rebuilding; language links navigate between files.
  if (lang !== 'en') doc.querySelectorAll('[data-lang-panel]').forEach(n => {
    if (n.dataset.langPanel !== lang) n.remove();
  });
  return '<!doctype html>\n' + doc.documentElement.outerHTML.replace(/[\t ]+$/gm, '') + '\n';
}

for (const file of ['apu-pre-fd.html','tokyo-game-show-reporting.html','co-mix.html','understanding-video-games.html']) sources[file] = topicSource(file);
// The PhD page has one source file per language: its story and quiz differ in each.
for (const lang of ['en','ja']) sources[`co-mix.html@${lang}`] = topicSource('co-mix.html', `co-mix.${lang}.html`);
// The video games course page is written in English, with one more source file for Polish and one for Japanese.
for (const lang of ['pl','ja']) sources[`understanding-video-games.html@${lang}`] = topicSource('understanding-video-games.html', `understanding-video-games.${lang}.html`);
for (const [file, config] of Object.entries(pages)) for (const lang of config.langs) {
  write(lang === 'en' ? file : `${lang}/${file}`, transform(sources[`${file}@${lang}`] || sources[file],file,lang));
}
for (const lang of ['en','pl','ja']) write(feedPath(lang).slice(1), feed(lang));
const urls = Object.entries(pages).flatMap(([file,config]) => config.langs.map(lang => `  <url><loc>https://mazur.jp${pagePath(file,lang)}</loc></url>`));
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Built ${urls.length} static pages. Original language panels and quotations preserved.`);

await import('./optimize.mjs');
