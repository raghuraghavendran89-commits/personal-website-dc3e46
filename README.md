# Raghavendran TU — personal website

The personal website of Raghavendran TU, Test Architect & Associate Manager and quality engineering leader based in Chennai. It's a single-page site with an introduction, career highlights, the skills matrix, a timeline of roles from 2011 to today, certifications and awards, a downloadable résumé, and a contact form.

The hero's centrepiece is a small "test runner" that replays the career as a passing test suite, a nod to 15 years of quality engineering.

## Technologies

- [TanStack Start](https://tanstack.com/start) (React 19, server-rendered) deployed on Netlify
- Tailwind CSS v4 for styling (fonts: Instrument Serif, IBM Plex Sans, IBM Plex Mono)
- [Content Collections](https://www.content-collections.dev/) for the role entries written in Markdown
- Netlify Forms for the contact form (submissions show up in the Netlify dashboard)

## Editing the content

| What | Where |
| --- | --- |
| Name, headline, summary, stats, focus areas, skills, certifications, education, awards, email | `content/profile.json` |
| Roles (one Markdown file each; bullets go in the body) | `content/jobs/*.md` |
| Downloadable résumé PDF | `public/files/raghavendran-tu-resume.pdf` |
| Colours and fonts | `src/styles.css`, `src/routes/__root.tsx` |

Add a LinkedIn or GitHub profile by putting entries in `links` in `content/profile.json`, for example `{ "label": "LinkedIn", "url": "https://www.linkedin.com/in/…" }`. They show up in the contact section.

## Running locally

```bash
pnpm install
pnpm dev          # Vite dev server on http://localhost:3000
# or, with Netlify emulation (needed for real form submissions):
netlify dev
```

Other scripts: `pnpm test`, `pnpm typecheck`, `pnpm format`.
