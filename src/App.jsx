import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import Nav from './components/Nav'
import CursorGlow from './components/CursorGlow'
import Footer from './components/sections/Footer'
import Home from './pages/Home'
import useCanonical from './lib/useCanonical'
import usePrivatePage from './lib/usePrivatePage'
import { AREAS, areaPath } from './lib/areaPages'
import { loadArticleHtml } from './lib/articles'

// Public pages are split into their own files and load on demand. lazyPage
// also lets main.jsx load the opened page's file before the site takes over
// from the ready-made HTML, so the page never blinks empty (see preloadPage).
function lazyPage(load) {
  let loaded = null
  const Lazy = lazy(load)
  function Page(props) {
    const Component = loaded || Lazy
    return <Component {...props} />
  }
  Page.preload = () =>
    load().then((m) => {
      loaded = m.default
    })
  return Page
}

const BookCall = lazyPage(() => import('./pages/BookCall'))
const Articles = lazyPage(() => import('./pages/Articles'))
const Article = lazyPage(() => import('./pages/Article'))
const Service = lazyPage(() => import('./pages/Service'))
const Bundle = lazyPage(() => import('./pages/Bundle'))
const ProcessStep = lazyPage(() => import('./pages/ProcessStep'))
const About = lazyPage(() => import('./pages/About'))
const Privacy = lazyPage(() => import('./pages/Privacy'))
const Disclaimer = lazyPage(() => import('./pages/Disclaimer'))
const Pay = lazyPage(() => import('./pages/Pay'))
const Books = lazyPage(() => import('./pages/Books'))
const BooksDemo = lazy(() => import('./pages/BooksDemo'))
const Refer = lazyPage(() => import('./pages/Refer'))
const Switch = lazyPage(() => import('./pages/Switch'))
const Card = lazyPage(() => import('./pages/Card'))
const WhoWeWorkWith = lazyPage(() => import('./pages/WhoWeWorkWith'))
const UsBusinesses = lazyPage(() => import('./pages/UsBusinesses'))
const Area = lazyPage(() => import('./pages/Area'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Portal = lazy(() => import('./pages/Portal'))
const Admin = lazy(() => import('./pages/Admin'))
const ClientEdit = lazy(() => import('./pages/ClientEdit'))
const ClientPreview = lazy(() => import('./pages/ClientEdit').then((m) => ({ default: m.ClientPreview })))
const Finance = lazy(() => import('./pages/Finance'))
const ClientDocEdit = lazy(() => import('./pages/ClientDoc').then((m) => ({ default: m.ClientDocEdit })))
const ClientDocView = lazy(() => import('./pages/ClientDoc').then((m) => ({ default: m.ClientDocView })))

// Which page file a public address needs (used by main.jsx, see lazyPage).
const PUBLIC_PAGES = [
  [/^\/book$/, BookCall],
  [/^\/articles$/, Articles],
  [/^\/articles\/[^/]+$/, Article],
  [/^\/services\/[^/]+$/, Service],
  [/^\/bundles\/[^/]+$/, Bundle],
  [/^\/process\/[^/]+$/, ProcessStep],
  [/^\/about$/, About],
  [/^\/privacy$/, Privacy],
  [/^\/disclaimer$/, Disclaimer],
  [/^\/pay$/, Pay],
  [/^\/books$/, Books],
  [/^\/refer$/, Refer],
  [/^\/switch$/, Switch],
  [/^\/card$/, Card],
  [/^\/who-we-work-with$/, WhoWeWorkWith],
  [/^\/us-businesses$/, UsBusinesses],
]

export function preloadPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (AREAS.some((a) => areaPath(a) === path)) return Area.preload()
  const match = PUBLIC_PAGES.find(([pattern]) => pattern.test(path))
  const page = match ? match[1].preload() : Promise.resolve()
  // An article page also needs its own text before the site takes over.
  const slug = path.match(/^\/articles\/([^/]+)$/)?.[1]
  if (!slug) return page
  return Promise.all([page, loadArticleHtml(slug)])
}

// Client progress, admin and finance pages are private: no site menu or footer.
// The Books demo and the digital business card are full screen, so they skip them too.
const isPrivatePath = (path) => /^\/(progress|clients|admin|finance|books\/demo|card)(\/|$)/.test(path)

// /clients/<package|proposal|agreement> is the signed-in client's document. Lino's old
// editor links (/clients/<client id>/...) now live under /admin.
function ClientsSub() {
  const { sub, doc } = useParams()
  if (!doc && ['package', 'proposal', 'agreement'].includes(sub)) {
    return (
      <Suspense fallback={null}>
        <ClientDocView doc={sub} />
      </Suspense>
    )
  }
  return <Navigate to={`/admin/${sub}${doc ? `/${doc}` : ''}`} replace />
}

function App() {
  const { pathname } = useLocation()
  const isPrivate = isPrivatePath(pathname)
  useCanonical(pathname)
  usePrivatePage(pathname)

  return (
    <>
      <CursorGlow />
      {!isPrivate && <Nav />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/book"
            element={
              <Suspense fallback={null}>
                <BookCall />
              </Suspense>
            }
          />
          <Route
            path="/services/:slug"
            element={
              <Suspense fallback={null}>
                <Service />
              </Suspense>
            }
          />
          <Route
            path="/bundles/:slug"
            element={
              <Suspense fallback={null}>
                <Bundle />
              </Suspense>
            }
          />
          <Route path="/bundles" element={<Navigate to="/#bundles" replace />} />
          <Route
            path="/process/:slug"
            element={
              <Suspense fallback={null}>
                <ProcessStep />
              </Suspense>
            }
          />
          <Route
            path="/articles"
            element={
              <Suspense fallback={null}>
                <Articles />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={null}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="/privacy"
            element={
              <Suspense fallback={null}>
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="/disclaimer"
            element={
              <Suspense fallback={null}>
                <Disclaimer />
              </Suspense>
            }
          />
          <Route
            path="/books"
            element={
              <Suspense fallback={null}>
                <Books />
              </Suspense>
            }
          />
          <Route
            path="/books/demo"
            element={
              <Suspense fallback={null}>
                <BooksDemo />
              </Suspense>
            }
          />
          <Route
            path="/refer"
            element={
              <Suspense fallback={null}>
                <Refer />
              </Suspense>
            }
          />
          <Route
            path="/switch"
            element={
              <Suspense fallback={null}>
                <Switch />
              </Suspense>
            }
          />
          <Route
            path="/who-we-work-with"
            element={
              <Suspense fallback={null}>
                <WhoWeWorkWith />
              </Suspense>
            }
          />
          <Route
            path="/us-businesses"
            element={
              <Suspense fallback={null}>
                <UsBusinesses />
              </Suspense>
            }
          />
          {AREAS.map((a) => (
            <Route
              key={a.slug}
              path={areaPath(a)}
              element={
                <Suspense fallback={null}>
                  <Area area={a} />
                </Suspense>
              }
            />
          ))}
          <Route
            path="/card"
            element={
              <Suspense fallback={null}>
                <Card />
              </Suspense>
            }
          />
          <Route
            path="/pay"
            element={
              <Suspense fallback={null}>
                <Pay />
              </Suspense>
            }
          />
          {/* Old private links: clients now sign in at /clients. */}
          <Route path="/progress/*" element={<Navigate to="/clients" replace />} />
          <Route
            path="/clients"
            element={
              <Suspense fallback={null}>
                <Portal />
              </Suspense>
            }
          />
          <Route path="/clients/:sub/:doc?" element={<ClientsSub />} />
          <Route
            path="/admin"
            element={
              <Suspense fallback={null}>
                <Admin />
              </Suspense>
            }
          />
          <Route
            path="/admin/:id"
            element={
              <Suspense fallback={null}>
                <ClientEdit />
              </Suspense>
            }
          />
          <Route
            path="/admin/:id/preview"
            element={
              <Suspense fallback={null}>
                <ClientPreview />
              </Suspense>
            }
          />
          <Route
            path="/admin/:id/:doc"
            element={
              <Suspense fallback={null}>
                <ClientDocEdit />
              </Suspense>
            }
          />
          <Route
            path="/finance/:section?"
            element={
              <Suspense fallback={null}>
                <Finance />
              </Suspense>
            }
          />
          <Route
            path="/articles/:slug"
            element={
              <Suspense fallback={null}>
                <Article />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFound />
              </Suspense>
            }
          />
        </Routes>
      </main>
      {!isPrivate && <Footer />}
    </>
  )
}

export default App
