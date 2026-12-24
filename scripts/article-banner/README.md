# Article banners

Makes the 1600x900 LinoCon article banner and the two WebP files the site uses.

1. Copy `specs/local-seo-basics.json` to `specs/<slug>.json` and change the text (keep the items short).
2. From the repo root: `python3 scripts/article-banner/make_banner.py scripts/article-banner/specs/<slug>.json .`
3. Look at `/tmp/<slug>-banner.png` before committing.

The logo is an exact copy of `src/components/Logo.jsx` (its soft purple-pink look is correct; never recolor it).
Fonts: Space Grotesk Bold (headings) and Inter (body), both SIL Open Font License.
