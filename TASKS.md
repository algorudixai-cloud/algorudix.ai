# Algorudix.ai redesign: live task list

**Last updated:** 2026-12-22
**Now working on:** SaaS redesign, new logo and real content, ready for your review
**Branch:** `claude/admiring-turing-vz86p3` (nothing goes live until you approve a PR to `main`)

Legend: ✅ done · 🔄 in progress · ⏳ to do

## ✅ The SaaS redesign (current)
White, navy and one blue; Host Grotesk type; no gradients, glows, icon cards or fake devices.

- ✅ **New logo:** one line that draws an "A" and loops back into itself (site, favicon, admin)
- ✅ **Hero:** a working invoice-matching demo. The matching runs in the browser on sample data, and any amount can be changed
- ✅ **Projects:** drawn diagrams instead of pasted screenshots, with a live link for the Chrome extension
- ✅ **How a project runs:** a real ten-week plan
- ✅ In the demo and the task steps, blue marks work the AI does and navy marks work your team keeps
- ✅ Dark mode, phone layout, Dev Hub, pop-ups, 404 page and admin restyled to match

## Earlier: the first premium redesign (replaced)
You said the orange version looked too old, then pointed at saturam.com. This version takes that *style*
(light and airy, bold type, vivid gradients, product screens in device mockups, lots of motion), never
their logo, words or pictures. Every word on the page still comes from your content database.

- ✅ **Look:** white and soft-grey pages, Satoshi type, a violet → blue gradient for buttons and bands, pink → coral as a small warm accent
- ✅ **New logo mark:** an "A" drawn as three connected nodes, on the gradient (also the site icon)
- ✅ **Dark mode** redone for the new look (the moon button in the menu bar)
- ✅ **Sections, in order:**
  - Hero: "AI automation for…" with rotating words, live laptop and phone screens, floating result cards, your figures counting up
  - What we build: six service cards
  - We start with how you work: an animated map, your systems → Algorudix AI → dashboards, reports, alerts
  - Works with the tools you already use: a gradient band with moving columns of tool tiles
  - Pick a task your team repeats: the interactive "today vs once automated" screen
  - How a project runs: a 5-stage timeline that fills as you scroll
  - Selected work: four project cards with their screens
  - Industries (tabs), Who we are, Questions (accordion)
  - Contact: a gradient band with the enquiry form (still emails you and fills the Google Sheet)
- ✅ Pop-ups (booking, service details, case study, privacy and terms) restyled and centred
- ✅ Dev Hub page restyled; the 404 page too
- ✅ The old 1930s archive photos and video removed
- ✅ **Motion:** rotating headline words, floating dots that follow the mouse, drifting colour blobs, live app screens, counters, flowing data lines, moving tool columns, timeline fill, lifting cards, shining buttons. All of it switches off for visitors who ask their device for reduced motion.

### Checks
- ✅ Smoke test: **26/26 passed**
  - Covers: no errors, every menu link, the phone menu, dark mode remembered, the task tabs by keyboard, the FAQ, the pop-ups, the Dev Hub filters
  - No sideways scrolling at 390 to 1920px, nothing hidden with reduced motion, and `/CNAME` still deployed
- ✅ Form test: empty forms show errors and **nothing is sent** (tests never email you)
- ✅ Content check: seed → SQLite → JSON identical (14 tables, 87 rows)

## ✅ The admin editor at `/#admin`
- ✅ **Sign in with a GitHub token**: GitHub checks it, so this is real security (the old fake OTP is gone)
  - The token is kept only in that browser tab (never saved on the computer) and forgotten when you close it
  - Step-by-step instructions to create the token are on the sign-in page
- ✅ **Every table is editable**: company details, page sections, tasks, services, stages, case studies,
  industries, tools, key figures, questions, testimonials, Dev Hub, policies, picture credits
  - Add, edit, delete (with a "Delete for good?" check), move up and down, show or hide
  - Fields made for each kind of content: text, paragraphs, lists, steps (AI or your team), pictures
  - Each page section explains what its fields do (for example, the hero's rotating words)
- ✅ **Pictures**: upload PNG, JPEG, WebP or GIF up to 3 MB; they go into `public/uploads/`
- ✅ **Publish** checks for empty required fields, then commits the database to `main`. The site updates in about 2 minutes
- ✅ **Safe with two editors**: if someone else published first, nothing is overwritten and you're asked to load the latest version
- ✅ Unpublished edits survive a page refresh, and you're warned before closing with unpublished edits
- ✅ Works on phones too
- ✅ Admin test with GitHub mocked: **23/23 passed**
  - Covers sign-in, wrong tokens, editing, and checking that the published file really holds the edit
  - Also: reorder, add and delete, empty fields blocked, the two-editor clash, picture upload, SVG refused, sign-out
- ✅ Site smoke test still **26/26**

## ⏳ Next
- ⏳ Final report and a pull request for you to review (the admin edits `main`, so it works once that PR is merged)

## History
- ✅ Phase 1: all content moved into SQLite (`content/site.db`), commit `1e384d7`
- ✅ First redesign (orange "printed annual"), kept as checkpoint `8d151c6`
- ✅ 3 previews (clean / bold colour / dark) → you chose the saturam.com style instead

## Needs your input (all editable in the admin)
Updated 2026-12-22, when the placeholder content was replaced with real projects and links.

- **Hidden until confirmed:** the hero figures (99.4%, 150+, 3.8x), the four old case studies and the testimonials. Switch any of them back on in the admin if you can back it up.
- **Removed:** the "Example result" figure on each industry, and the Dev Hub links that didn't work.
- **Please confirm:** 24/7 priority support, the industries list, and the ten-week timeline.
- **Social media links:** GitHub and Instagram are in. Add LinkedIn, X or Facebook if you have them.
