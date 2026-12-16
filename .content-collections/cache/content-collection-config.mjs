// content-collections.ts
import { defineCollection, defineConfig } from "@content-collections/core";

// src/lib/resume-content.ts
import { z } from "zod";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
var dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const date = /* @__PURE__ */ new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}, "Use a valid YYYY-MM-DD calendar date");
var entryFields = {
  summary: z.string().trim().min(1),
  startDate: dateSchema,
  endDate: dateSchema.optional(),
  tags: z.array(z.string().trim().min(1)).default([]),
  content: z.string()
};
var validRange = (entry) => !entry.endDate || entry.endDate >= entry.startDate;
var jobSchema = z.object({
  ...entryFields,
  jobTitle: z.string().trim().min(1),
  company: z.string().trim().min(1),
  client: z.string().trim().min(1).optional(),
  location: z.string().trim().min(1).optional()
}).refine(validRange, "End date must not precede start date");
var educationSchema = z.object({ ...entryFields, school: z.string().trim().min(1) }).refine(validRange, "End date must not precede start date");
function renderResumeMarkdown(content) {
  return sanitizeHtml(marked.parse(content, { async: false }), {
    allowedTags: sanitizeHtml.defaults.allowedTags,
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      code: ["class"]
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false
  });
}

// content-collections.ts
var jobs = defineCollection({
  name: "jobs",
  directory: "content/jobs",
  include: "**/*.md",
  schema: jobSchema,
  transform: (document) => ({
    ...document,
    html: renderResumeMarkdown(document.content)
  })
});
var content_collections_default = defineConfig({
  content: [jobs]
});
export {
  content_collections_default as default
};
