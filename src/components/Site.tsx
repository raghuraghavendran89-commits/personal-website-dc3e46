import { useEffect } from 'react'
import type { Job } from 'content-collections'
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Download,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react'
import type { ResumeProfile } from '@/lib/profile'
import { chronologicalEntries, formatResumeDate } from '@/lib/chronology'
import TestRunner from '@/components/TestRunner'
import ContactForm from '@/components/ContactForm'

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#credentials', label: 'Credentials' },
]

function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    const targets = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) return
    root.classList.add('js-reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    targets.forEach((el) => {
      // Anything already on screen at load shows immediately.
      if (el.getBoundingClientRect().top < window.innerHeight)
        el.classList.add('is-visible')
      else observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
}

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-3">
      <span className="text-signal">{index}</span>
      <span className="h-px w-8 bg-border" aria-hidden />
      {children}
    </p>
  )
}

export default function Site({
  profile,
  jobs,
}: {
  profile: ResumeProfile
  jobs: Job[]
}) {
  useReveal()
  const [firstName, ...rest] = profile.name.split(' ')
  const timeline = chronologicalEntries(jobs)
  const currentRole = timeline.find((job) => !job.endDate)

  return (
    <div className="min-h-screen overflow-x-clip">
      {/* ---------- top bar ---------- */}
      <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 h-16">
          <a href="#top" className="flex items-center gap-3 group" aria-label="Back to top">
            <span className="grid place-items-center size-9 rounded-md bg-ink text-primary-foreground font-display text-lg leading-none">
              {profile.name.charAt(0)}
            </span>
            <span className="hidden sm:block font-mono text-xs tracking-wide text-muted-foreground group-hover:text-foreground transition-colors">
              {profile.name.toLowerCase().replace(/\s+/g, '.')}
            </span>
          </a>
          <nav aria-label="Sections" className="hidden md:flex items-center gap-7 text-sm">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="hidden sm:inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 text-sm hover:border-foreground transition-colors"
              >
                <Download className="size-3.5" aria-hidden />
                Résumé
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm text-primary-foreground hover:bg-ink-2 transition-colors"
            >
              Contact
              <ArrowDownRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ---------- hero ---------- */}
        <section className="relative isolate">
          <div className="grid-paper absolute inset-0 -z-10" aria-hidden />
          <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-20 lg:pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-14 items-center">
            <div>
              <p
                className="rise font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1"
                style={{ animationDelay: '0.05s' }}
              >
                {currentRole && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-2.5 py-1 text-signal normal-case tracking-normal">
                    <span className="size-1.5 rounded-full bg-signal pulse-dot" aria-hidden />
                    Currently at {currentRole.company}
                    {currentRole.client && ` · ${currentRole.client}`}
                  </span>
                )}
                {profile.location && <span>{profile.location}</span>}
              </p>
              <h1
                className="rise font-display text-[clamp(3rem,8vw,6.25rem)] leading-[0.9] mt-7 text-foreground"
                style={{ animationDelay: '0.12s' }}
              >
                {firstName}
                {rest.length > 0 && (
                  <>
                    {' '}
                    <em className="block text-signal">{rest.join(' ')}</em>
                  </>
                )}
              </h1>
              <p
                className="rise mt-7 text-xl sm:text-2xl font-medium text-foreground"
                style={{ animationDelay: '0.2s' }}
              >
                {profile.headline}
              </p>
              {profile.tagline && (
                <p
                  className="rise mt-3 max-w-xl text-lg text-muted-foreground leading-relaxed"
                  style={{ animationDelay: '0.26s' }}
                >
                  {profile.tagline} I design the automation, run the
                  releases, and make sure what ships is what was tested.
                </p>
              )}
              <div
                className="rise mt-9 flex flex-wrap items-center gap-3"
                style={{ animationDelay: '0.34s' }}
              >
                <a
                  href="#experience"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-primary-foreground hover:-translate-y-0.5 transition-transform"
                >
                  See my work
                  <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
                </a>
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-foreground/25 px-6 py-3 hover:border-foreground transition-colors"
                  >
                    <Download className="size-4" aria-hidden />
                    Download résumé
                  </a>
                )}
              </div>
            </div>
            <div className="lg:translate-y-6 lg:rotate-[0.6deg]">
              <div className="rise" style={{ animationDelay: '0.3s' }}>
                <TestRunner jobs={jobs} />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- stats ---------- */}
        {profile.stats.length > 0 && (
          <section aria-label="By the numbers" className="border-y border-border bg-card">
            <dl className="mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4">
              {profile.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`reveal px-5 sm:px-8 py-9 border-border ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-5xl sm:text-6xl leading-none text-foreground">
                      {stat.value}
                    </span>
                    <span className="mt-3 block text-sm text-muted-foreground max-w-[14rem] leading-snug">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ---------- about ---------- */}
        <section id="about" className="mx-auto max-w-6xl px-5 sm:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
            <div className="reveal">
              <SectionLabel index="01">About</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.02] mt-6">
                Quality is a design decision, <em className="text-signal">not a phase.</em>
              </h2>
              <p className="mt-8 text-lg leading-relaxed text-foreground/85">
                {profile.summary}
              </p>
            </div>
            <ol className="space-y-4 lg:pt-16">
              {profile.focus.map((item, i) => (
                <li
                  key={item.title}
                  className={`reveal group rounded-xl border border-border bg-card p-6 sm:p-7 transition-all hover:border-foreground/30 hover:-translate-y-0.5 ${i === 1 ? 'lg:ml-10' : ''} ${i === 2 ? 'lg:ml-4' : ''}`}
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-signal">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-2 text-muted-foreground leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- skills ---------- */}
        {profile.competencies.length > 0 && (
          <section id="skills" className="border-t border-border">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 lg:py-28">
              <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <SectionLabel index="02">Skills</SectionLabel>
                  <h2 className="font-display text-4xl sm:text-5xl mt-6">The toolkit</h2>
                </div>
                <p className="max-w-sm text-muted-foreground">
                  From Selenium Grid and REST Assured to LLM agents — chosen
                  for what keeps suites trustworthy at bank scale.
                </p>
              </div>
              <div className="mt-14 divide-y divide-border border-y border-border">
                {profile.competencies.map((group, i) => (
                  <div
                    key={group.area}
                    className="reveal grid md:grid-cols-[16rem_1fr] gap-4 md:gap-10 py-7"
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <h3 className="font-medium flex items-baseline gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {group.area}
                    </h3>
                    <ul aria-label={group.area} className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm transition-colors hover:border-signal hover:text-signal"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---------- experience ---------- */}
        <section id="experience" className="border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 lg:py-28">
            <div className="reveal">
              <SectionLabel index="03">Experience</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl mt-6 max-w-2xl">
                Fifteen years inside some of the world's largest banks.
              </h2>
            </div>
            {!timeline.length && (
              <p className="mt-10 text-muted-foreground">No roles added yet.</p>
            )}
            <ol className="mt-16 relative">
              {timeline.map((job) => {
                const current = !job.endDate
                return (
                  <li
                    key={job._meta.path}
                    className="reveal relative grid md:grid-cols-[11rem_1fr] gap-3 md:gap-12 pb-14 last:pb-0 pl-7 md:pl-0"
                  >
                    {/* rail */}
                    <span
                      aria-hidden
                      className="absolute left-[5px] md:left-[calc(11rem+1.5rem-0.5px)] top-2 bottom-0 w-px bg-border"
                    />
                    <span
                      aria-hidden
                      className={`absolute left-0 md:left-[calc(11rem+1.5rem-6px)] top-1.5 size-[11px] rounded-full border-2 ${current ? 'border-signal bg-signal pulse-dot' : 'border-foreground/40 bg-card'}`}
                    />
                    <p className="font-mono text-xs text-muted-foreground md:text-right md:pt-0.5">
                      <time dateTime={job.startDate}>{formatResumeDate(job.startDate)}</time>
                      {' — '}
                      {job.endDate ? (
                        <time dateTime={job.endDate}>{formatResumeDate(job.endDate)}</time>
                      ) : (
                        <span className="text-signal">Present</span>
                      )}
                    </p>
                    <article className="md:pl-6">
                      <h3 className="text-xl sm:text-2xl font-semibold leading-tight">
                        {job.jobTitle}
                      </h3>
                      <p className="mt-1.5 text-muted-foreground">
                        <span className="text-foreground font-medium">{job.company}</span>
                        {job.client && <> · {job.client}</>}
                        {job.location && <> · {job.location}</>}
                      </p>
                      <p className="mt-4 text-foreground/85 leading-relaxed max-w-2xl">
                        {job.summary}
                      </p>
                      {job.html && (
                        <div
                          className="role-prose mt-5 max-w-2xl text-[15px] text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: job.html }}
                        />
                      )}
                      {job.tags.length > 0 && (
                        <ul aria-label={`Tools at ${job.client ?? job.company}`} className="mt-5 flex flex-wrap gap-1.5">
                          {[...new Set(job.tags)].map((tag) => (
                            <li
                              key={tag}
                              className="font-mono text-[11px] rounded bg-secondary px-2 py-1 text-secondary-foreground"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* ---------- credentials ---------- */}
        <section id="credentials" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 lg:py-28">
            <div className="reveal">
              <SectionLabel index="04">Credentials</SectionLabel>
              <h2 className="font-display text-4xl sm:text-5xl mt-6">
                Certified, <em className="text-signal">and recognised.</em>
              </h2>
            </div>
            <div className="mt-14 grid lg:grid-cols-[1.3fr_1fr] gap-6">
              <div className="reveal rounded-xl border border-border bg-card p-7 sm:p-9">
                <h3 className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  <BadgeCheck className="size-4 text-signal" aria-hidden />
                  Certifications
                </h3>
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                  {profile.certifications.map((cert) => (
                    <li key={cert.name} className="border-l-2 border-signal/60 pl-4">
                      <p className="font-semibold">{cert.name}</p>
                      {cert.detail && (
                        <p className="text-sm text-muted-foreground mt-0.5">{cert.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-6">
                <div className="reveal rounded-xl border border-border bg-card p-7" style={{ transitionDelay: '80ms' }}>
                  <h3 className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    <GraduationCap className="size-4 text-signal" aria-hidden />
                    Education
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {profile.education.map((item) => (
                      <li key={item.name}>
                        <p className="font-semibold">{item.name}</p>
                        {item.detail && (
                          <p className="text-sm text-muted-foreground mt-0.5">{item.detail}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="reveal rounded-xl bg-ink text-ink-text p-7" style={{ transitionDelay: '160ms' }}>
                  <h3 className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                    <Award className="size-4 text-signal-bright" aria-hidden />
                    Awards
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {profile.awards.map((award) => (
                      <li key={award.name} className="flex items-baseline justify-between gap-4">
                        <p>{award.name}</p>
                        {award.detail && (
                          <p className="shrink-0 font-mono text-xs text-signal-bright">{award.detail}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" className="bg-ink text-ink-text">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-24 lg:py-32 grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-20">
            <div className="reveal">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted flex items-center gap-3">
                <span className="text-signal-bright">05</span>
                <span className="h-px w-8 bg-ink-line" aria-hidden />
                Contact
              </p>
              <h2 className="font-display text-5xl sm:text-6xl leading-[0.98] mt-6">
                Got a release that has to land <em className="text-signal-bright">cleanly?</em>
              </h2>
              <p className="mt-6 text-lg text-ink-muted max-w-md leading-relaxed">
                I'm open to conversations about test architecture, automation
                strategy, AI in QA, and quality leadership roles.
              </p>
              <ul className="mt-10 space-y-4">
                {profile.email && (
                  <li>
                    <a
                      href={`mailto:${profile.email}`}
                      className="group inline-flex items-center gap-3 text-lg hover:text-signal-bright transition-colors break-all"
                    >
                      <Mail className="size-5 shrink-0 text-signal-bright" aria-hidden />
                      {profile.email}
                      <ArrowUpRight className="size-4 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden />
                    </a>
                  </li>
                )}
                {profile.location && (
                  <li className="inline-flex items-center gap-3 text-ink-muted">
                    <MapPin className="size-5 text-signal-bright" aria-hidden />
                    {profile.location}
                  </li>
                )}
                {profile.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} className="inline-flex items-center gap-2 hover:text-signal-bright">
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal" style={{ transitionDelay: '100ms' }}>
              <ContactForm />
            </div>
          </div>
          <footer className="border-t border-ink-line">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 py-7 flex flex-col sm:flex-row justify-between gap-3 font-mono text-xs text-ink-muted">
              <p>© {new Date().getFullYear()} {profile.name}</p>
              <p>
                <span className="text-signal-bright">✓</span> all checks passed
              </p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  )
}
