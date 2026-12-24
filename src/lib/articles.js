// Every .md file in src/content/articles becomes an article. The file name is the URL slug.
// Lists and links only need each article's details (?meta); the full text (?html)
// is a separate small file per article, loaded only when that article is opened.
// Both are made by the article-files plugin in vite.config.js.
const metas = import.meta.glob('../content/articles/*.md', {
  query: '?meta',
  import: 'default',
  eager: true,
})
const bodies = import.meta.glob('../content/articles/*.md', {
  query: '?html',
  import: 'default',
})

const slugOf = (path) => path.split('/').pop().replace(/\.md$/, '')
const bodyLoaders = Object.fromEntries(Object.entries(bodies).map(([path, load]) => [slugOf(path), load]))

const all = Object.entries(metas)
  .map(([path, data]) => {
    const slug = slugOf(path)
    return {
      slug,
      title: data.title || slug,
      description: data.description || '',
      category: data.category || 'Guides',
      date: data.date || '1970-01-01',
      // Optional: the day an article was last changed a lot, for Google.
      updated: data.updated || '',
      image: data.image || '',
      imageAlt: data.imageAlt || '',
      draft: data.draft === 'true',
      minutes: data.minutes,
    }
  })
  .filter((a) => !a.draft)
  .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)))

// Scheduled articles appear on their own once their date and time has passed, checked in the
// visitor's browser, so no redeploy is needed. A date can include a time and zone,
// e.g. 2026-10-13T09:00:00-07:00 (9 AM Pacific).
function isPublished(article) {
  return Date.parse(article.date) <= Date.now()
}

export const articles = all.filter(isPublished)

// Adding ?preview to an article's URL shows it before its publish date.
export function getArticle(slug, { preview = false } = {}) {
  return all.find((a) => a.slug === slug && (preview || isPublished(a)))
}

// Up to `count` other published articles to read next: same topic first, then the newest.
export function relatedArticles(article, count = 3) {
  const others = articles.filter((a) => a.slug !== article.slug)
  const same = others.filter((a) => a.category === article.category)
  const rest = others.filter((a) => a.category !== article.category)
  return [...same, ...rest].slice(0, count)
}

const htmlCache = {}

// The article's full text as HTML, or undefined if it hasn't loaded yet.
export function articleHtml(slug) {
  return htmlCache[slug]
}

export function loadArticleHtml(slug) {
  if (slug in htmlCache) return Promise.resolve(htmlCache[slug])
  const load = bodyLoaders[slug]
  if (!load) return Promise.resolve(undefined)
  return load().then((html) => (htmlCache[slug] = html))
}

export function formatDate(date) {
  return new Date(`${date.slice(0, 10)}T12:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
