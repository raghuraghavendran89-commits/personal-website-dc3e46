import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, LoaderCircle } from 'lucide-react'

type State = 'idle' | 'pending' | 'success' | 'error'

const field =
  'w-full rounded-md border border-ink-line bg-ink-2 px-3.5 py-2.5 text-ink-text placeholder:text-ink-muted/70 transition-colors focus:outline-none focus:border-signal-bright focus:ring-2 focus:ring-signal-bright/25 disabled:opacity-60'
const label = 'block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-2'

export default function ContactForm() {
  const [state, setState] = useState<State>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === 'pending') return
    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((value, key) =>
      body.append(key, String(value)),
    )
    setState('pending')
    try {
      const response = await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      if (/\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Form handling is unavailable')
      setState('success')
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        className="rounded-xl border border-ink-line bg-ink-2 p-8 flex flex-col items-start gap-4"
      >
        <span className="grid place-items-center size-11 rounded-full bg-signal text-accent-foreground">
          <Check className="size-5" aria-hidden />
        </span>
        <p className="font-display text-3xl text-ink-text">Message received.</p>
        <p className="text-ink-muted max-w-sm">
          Thanks for reaching out — I'll reply to the email address you gave
          as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => setState('idle')}
          className="font-mono text-xs uppercase tracking-[0.14em] text-signal-bright hover:underline underline-offset-4"
        >
          Send another
        </button>
      </div>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      action="/contact-form.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      onChange={() => {
        if (state === 'error') setState('idle')
      }}
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={state === 'pending'} className="space-y-5">
        <legend className="sr-only">Contact details</legend>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-name" className={label}>
              Name
            </label>
            <input
              id="cf-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your name"
              className={field}
            />
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>
              Email
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@company.com"
              className={field}
            />
          </div>
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>
            Company <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="cf-company"
            name="company"
            autoComplete="organization"
            maxLength={120}
            placeholder="Where you work"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="cf-message" className={label}>
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            required
            maxLength={2000}
            rows={5}
            placeholder="A role, a project, or a quality problem you'd like a second opinion on."
            className={`${field} resize-y min-h-32`}
          />
        </div>
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 font-medium text-accent-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70"
        >
          {state === 'pending' ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </>
          )}
        </button>
      </fieldset>
      {state === 'error' && (
        <p
          role="alert"
          className="rounded-md border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-ink-text"
        >
          That didn't go through, and nothing was sent. Your message is still
          here — please try again in a moment, or email me directly.
        </p>
      )}
    </form>
  )
}
