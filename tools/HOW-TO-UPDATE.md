# How to update mazur.jp

A short checklist for everyday changes. The technical details are in `tools/README.md`.

## The rule that matters most

Edit the **English files in the main folder** (`index.html`, `writing.html`, `research.html` and so on). Each of them already holds the Polish and Japanese text in panels marked `data-lang-panel="pl"` and `data-lang-panel="ja"`. The build writes the `pl/` and `ja/` pages from these files.

- Photo descriptions (`alt`) shared by all languages: their Polish and Japanese versions are in `tools/accessibility-copy.mjs`.
- Text of buttons, menus and labels: `script.js`. Each word has an English, a Polish and a Japanese line.
- Tokyo Game Show and Pre-FD pages: edit `content/topics/…`, not the pages in the main folder.
- Co-MIX page about the doctorate (`/co-mix.html`, `/pl/co-mix.html`, `/ja/co-mix.html`): each language has its own file, because the story and quiz differ: `content/topics/co-mix.html` (Polish), `co-mix.en.html` and `co-mix.ja.html`. The quiz words and messages for all three are at the top of `co-mix.js`. After changing `co-mix.css` or `co-mix.js`, raise the `?v=` number in all three files.
- Illustrations are in `assets/illustrations/`. They contain no Polish text, so all languages share them.

## Adding a new talk, award or article to "Latest"

1. Open `updates.js` and copy the first entry, from `{` to the matching `},`.
2. Paste it at the top of the list and fill in:
   - `id`: a short name with hyphens, for example `kyoto-keynote-2027`;
   - `date`: as `2027-02-14`;
   - `url`: the page or PDF people should open;
   - `category`, `title`, `linkLabel`, `summary`: each in `en`, `pl` and `ja`;
   - `image`: the photo path, its width and height, and a short description (`alt`) in three languages.
3. If the picture is a slide or poster that must not be cropped, add `fit: "contain",` inside `image`.

The homepage shows the newest three entries; the Updates page shows all of them. The build also turns the list into RSS feeds (`feed.xml`, `pl/feed.xml`, `ja/feed.xml`), so followers see new entries automatically.

## Adding photos

1. Put the original JPG or PNG in `assets/…` (for example `assets/event-artifacts/`).
2. Phone photos: open and save them once in Photos or Preview first, so they are not shown sideways.
3. Run `npm run images`. This makes the smaller WebP copies the site uses.

## Before publishing

Run these in the folder, in this order:

```
npm run images     # only if you added or changed photos
npm run build      # writes the Polish and Japanese pages and the sitemap
npm run optimize   # rebuilds the compact CSS and JS files the pages load
npm test           # checks links, languages and pages
```

Then publish everything `git status` shows as changed or new, including new images in `assets/optimized/`.

If `npm` is not available, the site still works as long as the changed `.html`, `.css`, `.js` and image files are uploaded together.

## After publishing

- Wait about 10 minutes for GitHub Pages to show the new version.
- Check one page in each language: `/`, `/pl/`, `/ja/`.
- If you added a new page, resubmit `https://mazur.jp/sitemap.xml` in Google Search Console.

## Things not to publish

The site setting `_config.yml` already keeps internal files offline, such as `tools/`, `README` files, `node_modules/`, `tmp/` and `_to_delete/`.

## Visit statistics and the visitors' stamp

Both use GoatCounter: `https://mazzijp.goatcounter.com`. The build adds its script to every page. The Passport stamp is counted there as visits to `/passport-stamp`. The public number needs the setting "Allow adding visitor counts on your website". To leave your own visits out, open `https://mazur.jp/#toggle-goatcounter` once in each browser you use.
