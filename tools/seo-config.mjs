// Only publish languages for which the source page has substantive content.
export const pages = {
  'index.html': { langs: ['en', 'pl', 'ja'], pl: ['Michal Maciej Mazur | Edukacja międzykulturowa, Japonia i gry', 'Michal Maciej Mazur: wykładowca APU w Beppu, badacz i autor. Warsztaty dydaktyczne, edukacja międzykulturowa oraz teksty o Japonii i grach.'], ja: ['マズル ミハウ マチェイ | 異文化学習・大学教育・執筆', '立命館アジア太平洋大学（APU）のマズル ミハウ マチェイ。異文化学習、大学教育、教育開発、ゲームと日本文化に関する研究・執筆活動。'] },
  'workshops.html': { langs: ['en', 'pl', 'ja'], pl: ['Warsztaty i dydaktyka akademicka | Michal Maciej Mazur', 'Kursy i warsztaty Michala Macieja Mazura: komunikacja międzykulturowa, nauczanie po angielsku, projektowanie zajęć, AI i gry w edukacji.'], ja: ['授業・ワークショップ・教育開発 | マズル ミハウ マチェイ', '異文化コミュニケーション、英語による授業、授業設計、AI、ゲームとメディア文化を扱う授業・ワークショップ・セミナー。'] },
  'research.html': { langs: ['en', 'pl', 'ja'], pl: ['Badania nad uczeniem międzykulturowym | Michal Maciej Mazur', 'Badania i publikacje Michala Macieja Mazura: kompetencje międzykulturowe, technologie nauki języków, szkolnictwo wyższe i udział studentów w uczeniu się.'], ja: ['異文化学習と大学教育の研究 | マズル ミハウ マチェイ', '異文化間能力、言語学習技術、大学教育、学習者の参加に関する研究と論文を紹介します。'] },
  'writing.html': { langs: ['en', 'pl', 'ja'], pl: ['Teksty o Japonii, grach i kulturze mediów | Michal Maciej Mazur', 'Publicystyka Michala Macieja Mazura: PSX Extreme, reportaże z Tokyo Game Show, wywiady z twórcami gier, książki i wybrane fragmenty tekstów.'], ja: ['日本・ゲーム・メディア文化の執筆 | マズル ミハウ マチェイ', 'PSX Extremeへの寄稿、東京ゲームショウ取材、ゲーム制作者へのインタビュー、書籍と記事を紹介します。'] },
  'case-studies.html': { langs: ['en', 'pl', 'ja'], pl: ['Projekty dydaktyczne i studia przypadków | Michal Maciej Mazur', 'Pięć projektów Michala Macieja Mazura: Pre-FD, edukacja międzykulturowa, gry w dydaktyce, program kosmiczny i Nitobe College.'], ja: ['教育実践のケーススタディ | マズル ミハウ マチェイ', 'Pre-FD、異文化学習、ゲームとメディアの教育、学際的なプロジェクト教育に関する4つの実践事例。'] },
  'achievements.html': { langs: ['en', 'pl', 'ja'], pl: ['Dorobek, wystąpienia i wywiady | Michal Maciej Mazur', 'Praca akademicka, zaproszone wystąpienia, projekty społeczne, wywiady i materiały dokumentujące działalność Michala Macieja Mazura.'], ja: ['研究教育活動・招待講演・インタビュー | マズル ミハウ マチェイ', '学術活動、招待講演、地域プロジェクト、インタビューなどの活動記録と関連資料。'] },
  'essay-games-culture-intercultural-learning.html': { langs: ['en', 'pl', 'ja'], pl: ['Światy bez instrukcji obsługi | Michal Maciej Mazur', 'Esej Michala Macieja Mazura o grach, życiu w Japonii, publicystyce i edukacji międzykulturowej.'], ja: ['説明書のない世界を読む | マズル ミハウ マチェイ', 'ゲーム、日本の日常、執筆、異文化教育についてのエッセイ。'] },
  'updates.html': { langs: ['en', 'pl', 'ja'], en: ['Recent Talks and Achievements | Michal Maciej Mazur', 'Recent invited talks and achievements by Michal Maciej Mazur.'], pl: ['Najnowsze wystąpienia i osiągnięcia | Michal Maciej Mazur', 'Najnowsze wystąpienia i osiągnięcia Michala Macieja Mazura.'], ja: ['最近の講演と実績 | マズル ミハウ マチェイ', 'マズル ミハウ マチェイの最近の招待講演と実績を紹介します。'] },
  'tokyo-game-show-reporting.html': { langs: ['en', 'pl', 'ja'], ja: ['東京ゲームショウ取材記と写真 | マズル ミハウ マチェイ', '東京ゲームショウでの取材風景や試遊の写真と、ポーランドのゲーム誌『PSX Extreme』に寄稿した2024年のレポートの一部を日本語で紹介します。'], en: ['Tokyo Game Show: reporting and photographs | Michal Maciej Mazur', 'Tokyo Game Show reporting by Michal Maciej Mazur: press photographs, playtests and Polish excerpts from a PSX Extreme manuscript.'], pl: ['Tokyo Game Show: reportaże i fotografie | Michal Maciej Mazur', 'Materiały reporterskie Michala Macieja Mazura z Tokyo Game Show: akredytacje, fotografie, testy gier i fragmenty tekstu dla PSX Extreme.'] },
  'apu-pre-fd.html': { langs: ['en', 'pl', 'ja'], en: ['APU Pre-FD: Foundations of Teaching & Learning | Michal Maciej Mazur', 'APU’s first Pre-FD pilot for graduate students. See what participants designed in July 2026 and how the January 2027 workshop explores becoming a teacher.'], pl: ['APU Pre-FD: warsztaty dydaktyczne | Michal Maciej Mazur', 'Pierwszy pilotaż Pre-FD na APU. Co uczestnicy przygotowali w lipcu 2026 i jak styczniowy warsztat pomoże im odnaleźć się w roli wykładowcy.'], ja: ['APU Pre-FD：Foundations of Teaching & Learning | マズル ミハウ マチェイ', 'APU初の大学院生向けPre-FDの試み。2026年7月に参加者が作成した授業案と、目指す教員像を考える2027年1月のワークショップを紹介します。'] },
  // Polish only for now. The EN and JP switch leads to the research page (see `elsewhere`).
  'co-mix.html': { langs: ['en', 'pl', 'ja'], en: ['My PhD in plain words: Co-MIX | Michal Maciej Mazur', 'Can you learn foreign words while reading in your own language? A plain account of my PhD and the Co-MIX program, with a short test to try yourself.'], pl: ['Mój doktorat po ludzku: Co-MIX | Michal Maciej Mazur', 'Czy da się uczyć obcych słów, czytając we własnym języku? Prosta opowieść o doktoracie i programie Co-MIX, z krótką próbą na sobie.'], ja: ['やさしく読む博士研究：Co-MIX | マズル ミハウ マチェイ', '母語の文章を読みながら、外国語の単語を覚えられるでしょうか。博士研究と学習プログラムCo-MIXを、短い体験つきでやさしく紹介します。'] },
  'invite.html': { langs: ['en', 'pl', 'ja'], en: ['Invite Me to Speak or Run a Workshop | Michal Maciej Mazur', 'For organisers: bios in three lengths, photos, workshop topics, formats and timing for inviting Michal Maciej Mazur to speak or run a workshop.'], pl: ['Zaproszenia na wykłady i warsztaty | Michal Maciej Mazur', 'Dla organizatorów: biogramy w trzech długościach, zdjęcia, tematy, formaty i czas trwania wykładów i warsztatów Michala Macieja Mazura.'], ja: ['講演・ワークショップのご依頼 | マズル ミハウ マチェイ', '主催者の方へ。3つの長さのプロフィール、写真、テーマ、形式と時間をまとめました。'] },
};

export function pagePath(file, lang = 'en') {
  const prefix = lang === 'en' ? '/' : `/${lang}/`;
  return prefix + (file === 'index.html' ? '' : file);
}

export function localHref(href, lang, source = 'index.html') {
  if (!href || /^(?:[a-z]+:|\/\/)/i.test(href)) return href;
  if (href.startsWith('#')) return href;
  const url = new URL(href, `https://mazur.jp/${source}`);
  const file = url.pathname.replace(/^\/(?:pl\/|ja\/)?/, '') || 'index.html';
  if (!pages[file]) return url.pathname + url.search + url.hash;
  const targetLang = [lang, 'en', pages[file].langs[0]].find(l => pages[file].langs.includes(l));
  return pagePath(file, targetLang) + url.search + url.hash.replace(/-(en|pl|ja)$/, `-${targetLang}`);
}
