# AGENTS.md

Personal website for Raghavendran TU (Test Architect & Associate Manager). Single page, TanStack Start + React 19 + Tailwind v4, deployed on Netlify. All content is local; there is no database, auth or API.

## Architecture

- `src/routes/index.tsx` renders `Site` with the validated profile and the `jobs` collection.
- `src/routes/__root.tsx` handles the document shell, meta tags (built from the profile), Google Fonts links, and the `grain` body class.
- `src/components/Site.tsx` contains the whole page: sticky top bar, hero, stats strip, About (01), Skills (02), Experience timeline (03), Credentials (04), Contact (05) and footer. Section anchors are `#about #skills #experience #credentials #contact`.
- `src/components/TestRunner.tsx` is the hero terminal that lists roles oldest to newest as passing suites. The current role (no `endDate`) shows as "running".
- `src/components/ContactForm.tsx` is a Netlify Forms AJAX form named `contact` (fields: name, email, company, message, plus the `bot-field` honeypot).
- `public/contact-form.html` is the static form registration that Netlify detects at deploy time. **Its fields must match ContactForm exactly.** The component POSTs to `/contact-form.html`, not `/`, because `/` is caught by the SSR function.
- `content/profile.json` is validated by `src/lib/profile.ts` (zod). It holds stats, focus, competencies, certifications, education and awards, all as arrays that default to empty.
- `content/jobs/*.md` are role entries validated by `jobSchema` in `src/lib/resume-content.ts`, with an optional `client` (e.g. Accenture → client Bank of America). Markdown is sanitized at build time.
- `src/lib/chronology.ts` handles sorting (ongoing first, then newest) and month/year formatting.

## Conventions and decisions

- The design is "paper and ink" with one accent, a desaturated passing-build green (`--signal`). Theme tokens live in `src/styles.css` and are exposed as Tailwind colours (`ink`, `ink-2`, `ink-line`, `ink-text`, `ink-muted`, `signal`, `signal-bright`, `amber`). Don't introduce a second accent hue.
- Typography: `font-display` (Instrument Serif) for headings and numbers, IBM Plex Sans for body, `font-mono` (IBM Plex Mono) for labels and metadata.
- Motion: `.rise` handles hero load-in, `.reveal` + `useReveal()` handle scroll reveals (hidden only after JS adds `js-reveal` to `<html>`, so there is no blank page without JS), and `prefers-reduced-motion` disables all of it.
- The phone number from the résumé is intentionally left off the page. It is still in the downloadable PDF.
- The NatWest role's end date is recorded as Dec 2025 because the résumé's "12/2026" overlaps the Jan 2026 start of the current role.
- No education Markdown collection: education is a plain list in `profile.json` because no dates were provided.
- `src/components/ui/*` are leftover shadcn primitives (unused but harmless).
- Don't edit generated `.content-collections/` or `src/routeTree.gen.ts`.
