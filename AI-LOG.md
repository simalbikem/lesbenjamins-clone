# AI Usage Log

Records which AI tools were used, the important prompts, a short review of the output and the
manual corrections. The course requires at least 10 meaningful entries.

| # | Date | Tool | Prompt (summary) | Output review | Manual fixes |
|---|------|------|------------------|---------------|--------------|
| 1 | 2026-12-20 | Claude Code (Claude Opus 5.5) | "Read the project requirements PDF and draft a 2 to 4 step plan." | Produced a 4 step plan matching the course timeline (setup, API and components, shopping pages, user flows). | Added a final oral defense report as an extra deliverable. Chose English commit messages. |
| 2 | 2026-12-20 | Claude Code (Claude Opus 5.5) | "Scaffold Nuxt 3 with strict TS, Pinia, Atomic Design folders and routeRules." | Pinned Nuxt 3.21 and Pinia 3 with `@pinia/nuxt` 0.11 because newer Pinia targets Nuxt 4. Render rules match section 5 of the PDF. | Checked that `/checkout` and `/account` parent routes are also covered by CSR rules. |
| 3 | 2026-12-20 | Claude Code (Claude Opus 5.5) | "Create the page and modal inventory for the target site and map render modes." | 27 route files, 10 windows. Routes follow the target site's Shopify URL style. Noted the target has no FAQ page. | |
