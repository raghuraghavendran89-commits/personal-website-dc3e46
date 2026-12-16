import { defineCollection, defineConfig } from '@content-collections/core'
import {
  jobSchema,
  renderResumeMarkdown,
} from './src/lib/resume-content'

const jobs = defineCollection({
  name: 'jobs',
  directory: 'content/jobs',
  include: '**/*.md',
  schema: jobSchema,
  transform: (document) => ({
    ...document,
    html: renderResumeMarkdown(document.content),
  }),
})

export default defineConfig({
  content: [jobs],
})
