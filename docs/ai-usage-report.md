# AI Usage Report – Assignment 4

## 1. Tools Used & Use Cases

| Tool (model) | How I used it |
|--------------|---------------|
| Claude (Opus 5.5) | Understanding the assignment and AI declaration requirements; setting up the repository structure with Git; building the animated skills section; connecting the contact form to Formspree; reviewing my code for bugs; cleaning up code formatting; writing project card descriptions; drafting the README, technical documentation and this report template. |

## 2. Benefits & Challenges

**Benefits:**
- Claude reviewed my whole Assignment 3 site and found bugs I hadn't noticed, such as project cards sliding over the sticky navbar and the contact form showing a "received" message without actually sending anything.
- It explained Git errors step by step, for example when I accidentally created a nested folder and got "remote origin already exists".
- It helped me turn the requirements into a clear checklist so I didn't miss any deliverable.

**Challenges:**
- When I pasted AI code into my files, I sometimes put it in the wrong place. Once I added the `async` line as a new line instead of replacing the old one, which broke the entire script, so the theme toggle and filters stopped working too.
- The first descriptions it wrote for my ENGL 214 and BUS 200 cards were based only on my slides and PDF, so I had to check them and adjust the wording to match what I actually did.
- Some suggestions assumed things it couldn't see, so I had to test everything in the browser myself.

## 3. Learning Outcomes

- **CSS stacking:** a `transform` creates a new stacking layer, which is why hovered cards appeared above my navbar; `z-index` on the sticky navbar fixes it.
- **IntersectionObserver:** how to run code once when a section scrolls into view, and `disconnect()` it afterwards.
- **Sending forms with fetch:** using `FormData`, checking `response.ok`, and using `try/catch/finally` to show loading, success and error states.
- **Git:** how Git looks in parent folders for a repository, how to check and fix a remote with `git remote -v`, and how to credit AI in commit messages.
- **Image optimization:** converting large PNG screenshots to compressed JPGs with `sips`.

## 4. Responsible Use & Modifications

- I tested every change in the browser (and on my phone) before committing, including the error cases: I turned off Wi-Fi to check the form and GitHub error messages.
- I set my own skill levels instead of keeping the example percentages.
- I reviewed and edited the project descriptions, README and technical documentation so they describe my work accurately.
- I only kept code I understand and can explain, and I marked every AI-assisted commit with `Assisted-by: Claude (Opus 5.5)`.
- I did not share any passwords, API keys or personal data with the AI.

## 5. Usage Log

| ID  | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|-----|--------------|------|---------|----------------|--------------------------------------|
| C01 | Claude (Opus 5.5) | 2026-11-28 | Requirements checklist, Git setup, skills section, Formspree form, code review and cleanup, new project cards, README, technical docs, this report | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md` | Set my own skill levels, edited descriptions and docs, fixed paste mistakes; tested each feature locally, on GitHub Pages and on my phone |
| A01 | Claude (Opus 5.5) | 2026-11-28 | Skills section (HTML, CSS, JS) | `index.html`, `css/styles.css`, `js/script.js` | Changed skill levels; checked animation, dark mode and phone layout |
| A02 | Claude (Opus 5.5) | 2026-11-28 | Formspree contact form code | `index.html`, `css/styles.css`, `js/script.js` | Added my form ID; tested a real message and the offline error |
| A03 | Claude (Opus 5.5) | 2026-11-28 | Cleaned-up `index.html`, `styles.css`, `script.js` | `index.html`, `css/styles.css`, `js/script.js` | Compared with my version; clicked through every feature after replacing |
| A04 | Claude (Opus 5.5) | 2026-11-28 | New project cards and filters (ENGL 214, BUS 200) | `index.html`, `css/styles.css` | Edited descriptions; tested filters, search and sort |
| A05 | Claude (Opus 5.5) | 2026-11-28 | README and technical documentation drafts | `README.md`, `docs/technical-documentation.md` | Corrected the testing details and wording to match my work |
| A06 | Claude (Opus 5.5) | 2026-11-28 | AI usage report template and draft | `docs/ai-usage-report.md` | Rewrote sections in my own words and checked the log against my commits |

> C = conversation, A = AI-generated artifact. Each ID matches a file in the AI Evidence ZIP.

## 6. AI Used for the Presentation

[Fill in after making the slides and video: list any AI used for slides, script, voice-over or video editing, or write "No AI was used for the presentation."]

## 7. Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Maryam Albasri
**Student ID:** 202368350
**Date:** [YYYY-MM-DD]