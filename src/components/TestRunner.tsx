import type { Job } from 'content-collections'

/**
 * The hero centrepiece: the career rendered as a passing test run.
 * Every finished role is a green "passed" suite; the current role is "running".
 */
export default function TestRunner({ jobs }: { jobs: Job[] }) {
  const ordered = [...jobs].sort((a, b) =>
    a.startDate.localeCompare(b.startDate),
  )
  const passed = ordered.filter((job) => job.endDate).length
  const firstYear = Number(ordered[0]?.startDate.slice(0, 4) ?? 0)
  const years = firstYear ? new Date().getUTCFullYear() - firstYear : 0
  const step = 0.28
  const base = 0.6

  return (
    <figure
      aria-label="Career rendered as a test run"
      className="relative rounded-xl bg-ink text-ink-text shadow-[0_30px_80px_-30px_oklch(0.2_0.02_165/0.55)] ring-1 ring-ink-line overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-ink-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-ink-line" />
        <span className="size-2.5 rounded-full bg-ink-line" />
        <span className="size-2.5 rounded-full bg-ink-line" />
        <span className="ml-3 font-mono text-[11px] tracking-wide text-ink-muted">
          career.spec.ts — chennai
        </span>
      </div>

      <div className="font-mono text-[12.5px] leading-relaxed px-4 sm:px-5 py-5 space-y-1.5 overflow-x-auto">
        <p className="runner-line text-ink-muted" style={{ animationDelay: '0.3s' }}>
          <span className="text-signal-bright">$</span> run career.spec
          --env=production --reporter=human
        </p>
        <p className="h-2" aria-hidden />
        <ul className="space-y-1.5">
          {ordered.map((job, i) => {
            const current = !job.endDate
            return (
              <li
                key={job._meta.path}
                className="runner-line grid grid-cols-[1.1rem_2.8rem_1fr_auto] items-baseline gap-x-2"
                style={{ animationDelay: `${base + i * step}s` }}
              >
                {current ? (
                  <span
                    aria-hidden
                    className="pulse-dot mt-1 inline-block size-2 rounded-full bg-signal-bright"
                  />
                ) : (
                  <span aria-hidden className="text-signal-bright">
                    ✓
                  </span>
                )}
                <span className="text-ink-muted">
                  {job.startDate.slice(0, 4)}
                </span>
                <span className="min-w-0">
                  {job.jobTitle}
                  <span className="text-ink-muted">
                    {' '}
                    · {job.client ?? job.company}
                  </span>
                </span>
                <span
                  className={
                    current ? 'text-amber' : 'text-signal-bright/80 hidden sm:inline'
                  }
                >
                  {current ? 'running' : 'passed'}
                </span>
              </li>
            )
          })}
        </ul>
        <p className="h-2" aria-hidden />
        <div
          className="runner-line border-t border-dashed border-ink-line pt-3 space-y-1"
          style={{ animationDelay: `${base + ordered.length * step + 0.2}s` }}
        >
          <p>
            <span className="text-ink-muted">Suites </span>
            <span className="text-signal-bright">{passed} passed</span>
            <span className="text-ink-muted">, </span>
            <span className="text-amber">{ordered.length - passed} running</span>
          </p>
          <p>
            <span className="text-ink-muted">Elapsed </span>
            {years}+ years
            <span className="text-ink-muted"> · Regressions </span>0
          </p>
          <p className="text-ink-muted">
            <span className="text-signal-bright">$</span>{' '}
            <span className="caret inline-block w-2 h-3.5 align-middle bg-ink-text/80" />
          </p>
        </div>
      </div>
    </figure>
  )
}
