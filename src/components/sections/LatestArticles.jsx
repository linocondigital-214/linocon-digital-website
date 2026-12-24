import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import { articles, formatDate } from '../../lib/articles'

// The newest free guides, linked from the homepage. Besides helping visitors,
// these links help Google find and index each new article sooner.
export default function LatestArticles() {
  const latest = articles.slice(0, 3)
  if (latest.length === 0) return null

  return (
    <section id="guides" className="py-28 md:py-36 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <span className="text-xs font-bold tracking-widest uppercase text-text-tertiary">Free guides</span>
          <h2 className="font-display font-bold text-4xl md:text-6xl leading-tight mt-4">
            Learn before you spend.
          </h2>
          <p className="text-lg text-text-secondary mt-4 max-w-2xl">
            Plain-English guides on websites, SEO and backlinks for small businesses. A new one every week.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {latest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06} y={16}>
              <Link
                to={`/articles/${a.slug}`}
                className="h-full flex flex-col rounded-2xl border border-border p-6 md:p-7 hover:border-blue transition-colors"
              >
                <span className="text-xs font-bold tracking-widest uppercase text-text-tertiary">
                  {a.category} &middot; {a.minutes} min read
                </span>
                <h3 className="font-display font-bold text-xl leading-snug mt-3">{a.title}</h3>
                {a.description && <p className="text-sm text-text-secondary mt-3">{a.description}</p>}
                <span className="text-sm text-text-tertiary mt-auto pt-5">{formatDate(a.date)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Link
            to="/articles"
            className="inline-flex items-center h-12 px-7 mt-10 rounded-full border border-white/15 text-sm font-bold hover:border-white/40 transition-colors"
          >
            See all articles
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
