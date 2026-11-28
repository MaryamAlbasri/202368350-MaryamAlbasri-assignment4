# AI Usage Report – Assignment 4

## 1. Tools Used & Use Cases

| Tool (model) | How I used it |
|--------------|---------------|
| Claude (Opus 5.5) | Understanding the assignment and AI declaration requirements; setting up the repository structure with Git; building the animated skills section; connecting the contact form to Formspree; reviewing my code for bugs; cleaning up code formatting; writing project card descriptions; drafting the README, technical documentation and this report template; drafting the presentation slides, speaker notes and video script; troubleshooting the video recording and conversion; organizing the AI evidence ZIP. |

## 2. Benefits & Challenges

**Benefits:**
- Claude reviewed my whole Assignment 3 site and found bugs I hadn't noticed, such as project cards sliding over the sticky navbar and the contact form showing a "received" message without actually sending anything.
- It explained Git errors step by step, for example when I accidentally created a nested folder and got "remote origin already exists".
- It helped me turn the requirements into a clear checklist so I didn't miss any deliverable.

**Challenges:**
- When I pasted AI code into my files, I sometimes put it in the wrong place. Once I added the `async` line as a new line instead of replacing the old one, which broke the entire script, so the theme toggle and filters stopped working too.
- It wrote the descriptions for my ENGL 214 and BUS 200 cards from my slides and PDF, so I had to check that they matched what those projects were really about.
- Some suggestions assumed things it couldn't see, so I had to test everything in the browser myself.

## 3. Learning Outcomes

- **CSS stacking:** a `transform` creates a new stacking layer, which is why hovered cards appeared above my navbar; `z-index` on the sticky navbar fixes it.
- **IntersectionObserver:** how to run code once when a section scrolls into view, and `disconnect()` it afterwards.
- **Sending forms with fetch:** using `FormData`, checking `response.ok`, and using `try/catch/finally` to show loading, success and error states.
- **Git:** how Git looks in parent folders for a repository, how to check and fix a remote with `git remote -v`, and how to credit AI in commit messages.
- **Image optimization:** converting large PNG screenshots to compressed JPGs with `sips`.

## 4. Responsible Use & Modifications

- I tested every change in the browser (and on my phone) before committing, including the error cases: I turned off Wi-Fi to check the form and GitHub error messages.
- I chose which projects to add and gave the AI my own material (my ENGL 214 slides and BUS 200 PDF) to base the descriptions on.
- When AI code broke my site after I pasted it in the wrong place, I found the problem and replaced the code correctly.
- I only kept code I understand and can explain, and I marked every AI-assisted commit with `Assisted-by: Claude (Opus 5.5)`.
- I did not share any passwords, API keys or personal data with the AI.

## 5. Usage Log

| ID  | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|-----|--------------|------|---------|----------------|--------------------------------------|
| C01 | Claude (Opus 5.5) | 2026-11-28 | Requirements checklist, Git setup, skills section, Formspree form, code review and cleanup, new project cards, README, technical docs, this report, slides, video script, video conversion help, evidence ZIP | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md`, `presentation/slides.pdf` | Pasted and fixed the code myself, added my Formspree ID, chose the projects and creative feature, provided my own images and material; tested the site locally, on GitHub Pages and on my phone |
| A01 | Claude (Opus 5.5) | 2026-11-28 | Skills section (HTML, CSS, JS) | `index.html`, `css/styles.css`, `js/script.js` | Kept the example skill levels; checked the animation, dark mode and phone layout |
| A02 | Claude (Opus 5.5) | 2026-11-28 | Formspree contact form code | `index.html`, `css/styles.css`, `js/script.js` | Added my own Formspree form ID; sent a real test message and checked it arrived |
| A03 | Claude (Opus 5.5) | 2026-11-28 | Cleaned-up `index.html`, `styles.css`, `script.js` | `index.html`, `css/styles.css`, `js/script.js` | Replaced my files with these versions and checked the site still worked |
| A04 | Claude (Opus 5.5) | 2026-11-28 | New project cards and filters (ENGL 214, BUS 200) | `index.html`, `css/styles.css` | Used the AI-written descriptions; added my own screenshots as images; tested filters, search and sort |
| A05 | Claude (Opus 5.5) | 2026-11-28 | README and technical documentation drafts | `README.md`, `docs/technical-documentation.md` | Used the drafts as given; read them to check they describe my site |
| A06 | Claude (Opus 5.5) | 2026-11-28 | AI usage report template and draft | `docs/ai-usage-report.md` | Used the AI draft; read it and asked for corrections where it described things I hadn't done |
| A07 | Claude (Opus 5.5) | 2026-11-28 | Presentation slides, speaker notes and video script | `presentation/slides.pdf` | Used the slides and script as given; recorded, trimmed and exported the video myself |

> C = conversation, A = AI-generated artifact. Each ID matches a file in the AI Evidence ZIP (`202368350-MaryamAlbasri-assignment4-ai-evidence.zip`): `conversations/` holds C01 (the share link https://claude.ai/share/1f7bbcf7-f360-4274-af9b-3c69587b7bfd and a full PDF export of the chat), and `artifacts/` holds A01–A07 as the AI produced them, before my edits. The evidence ZIP is submitted on Blackboard only and is not committed to this repository.

## 6. AI Used for the Presentation

The slides, speaker notes and video script were drafted with Claude (Opus 5.5) and edited by me. I recorded the video myself with macOS screen recording, trimmed it with QuickTime, and converted it to MP4 with ffmpeg (Claude helped me with the conversion commands). No AI was used for the voice-over or to generate any video content.

## 7. Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

**Name:** Maryam Albasri
**Student ID:** 202368350
**Date:** 2026-11-28