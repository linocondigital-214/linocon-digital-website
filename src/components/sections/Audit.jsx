import { useState } from 'react'
import Reveal from '../Reveal'
import { mailtoLink, sendLead } from '../../lib/leads'
import SpamTrap, { isBot } from '../SpamTrap'
import { track } from '../../lib/analytics'

// "What do you need help with?" choices. The answer comes through in the
// audit email so the reply can start in the right place.
const NEEDS = [
  'Not sure yet',
  'A new website',
  'Fix or redesign my website',
  'Show up on Google (SEO)',
  'Backlinks',
  'Website and SEO together',
]

const SUBJECT = 'Free Website & SEO Audit Request — LinoCon Digital'

export default function Audit() {
  const [status, setStatus] = useState('form') // 'form' | 'sending' | 'sent' | 'mailto'

  async function handleSubmit(e) {
    e.preventDefault()
    if (isBot(e.target)) {
      setStatus('sent')
      return
    }
    const form = e.target
    const fields = {
      website: form.website.value.trim() || 'No website yet',
      email: form.email.value,
      location: form.location.value || 'Not given',
      need: form.need.value,
    }
    setStatus('sending')
    if (await sendLead(SUBJECT, fields)) {
      track('generate_lead', { form_name: 'free_audit', lead_delivery: 'web_form' })
      setStatus('sent')
    } else {
      // The visitor still has to press send in their email app, so this is
      // counted as a lead too, marked so it can be told apart.
      track('generate_lead', { form_name: 'free_audit', lead_delivery: 'email_app' })
      window.location.href = mailtoLink(SUBJECT, fields)
      setStatus('mailto')
    }
  }

  return (
    <section id="audit" className="py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal
          y={48}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue/25 via-surface-2 to-orange/20 p-8 sm:p-12 md:p-16 grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center"
        >
          <div className="flex flex-col gap-5">
            <span className="text-sm font-bold tracking-widest uppercase text-orange">Free audit</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl leading-tight">
              Find out what&#39;s costing you customers.
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Send us your website or Facebook page and we&#39;ll reply with the top fixes holding
              back your Google rankings and enquiries. No website yet? Leave it blank and we&#39;ll
              tell you where to start. Free, with no obligation.
            </p>
            <p className="text-base font-semibold text-text">We reply within one business day.</p>
          </div>

          {status === 'sent' || status === 'mailto' ? (
            <div className="rounded-2xl bg-ink/60 border border-border p-8 flex flex-col gap-3">
              <h3 className="font-display font-bold text-2xl">
                {status === 'sent' ? 'Got it, thanks!' : 'Almost there.'}
              </h3>
              <p className="text-text-secondary">
                {status === 'sent'
                  ? "We'll review your business online and email your audit soon."
                  : 'Your email app should have opened with your details filled in. Just hit send.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <SpamTrap />
              <label className="sr-only" htmlFor="audit-website">Your website or Facebook page (optional)</label>
              <input
                id="audit-website"
                name="website"
                type="text"
                placeholder="Website or Facebook page (optional)"
                className="h-14 rounded-xl bg-ink/60 border border-border px-5 text-base outline-none focus:border-blue transition-colors"
              />
              <label className="sr-only" htmlFor="audit-email">Your email</label>
              <input
                id="audit-email"
                name="email"
                type="email"
                required
                placeholder="you@yourbusiness.com"
                className="h-14 rounded-xl bg-ink/60 border border-border px-5 text-base outline-none focus:border-blue transition-colors"
              />
              <label className="sr-only" htmlFor="audit-location">Where are you based?</label>
              <input
                id="audit-location"
                name="location"
                type="text"
                placeholder="Where are you based? (e.g. Surrey, BC)"
                className="h-14 rounded-xl bg-ink/60 border border-border px-5 text-base outline-none focus:border-blue transition-colors"
              />
              <label className="sr-only" htmlFor="audit-need">What do you need help with?</label>
              <select
                id="audit-need"
                name="need"
                defaultValue="Not sure yet"
                className="h-14 rounded-xl bg-ink/60 border border-border px-4 text-base outline-none [color-scheme:dark] focus:border-blue transition-colors"
              >
                {NEEDS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="h-14 rounded-full bg-gradient-brand text-ink text-base font-bold disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Get my free audit'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
