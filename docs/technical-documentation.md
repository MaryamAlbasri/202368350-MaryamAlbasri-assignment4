# Technical Documentation – Portfolio (Assignment 4)

## 1. Overview

A single-page personal portfolio built with plain HTML, CSS and JavaScript (no frameworks or build tools). It is hosted on GitHub Pages and uses two external services: the GitHub REST API (to list my repositories) and Formspree (to deliver contact form messages by email).

**Live site:** https://maryamalbasri.github.io/202368350-MaryamAlbasri-assignment4/

## 2. Architecture

| File | Responsibility |
|------|----------------|
| `index.html` | Page structure: navbar, About, Skills, Projects, GitHub, Contact, lightbox and footer |
| `css/styles.css` | Colors (CSS variables), layout, components, dark theme and media queries |
| `js/script.js` | All behavior, organized into independent feature blocks (listed below) |
| `assets/images/` | Project images, compressed to JPG |

The script is loaded at the end of `<body>`, so every element exists before the JavaScript runs.

## 3. Page Sections

1. **About** – time-based greeting, saved visitor name, introduction.
2. **Skills** – two groups of animated skill bars.
3. **Projects** – four project cards with filter, search and sort controls.
4. **GitHub** – cards generated from the GitHub API.
5. **Contact** – validated form connected to Formspree.

## 4. CSS Design

- **Theming:** all colors are CSS custom properties in `:root`. Adding the `dark` class to `<body>` overrides them, so one class switches the whole site's theme.
- **Layout:** Flexbox for the navbar, filter bar and form; CSS Grid for the project and skills cards.
- **Responsive breakpoints:**
  - `≤ 768px`: project and skills grids become one column; smaller heading.
  - `≤ 480px`: navbar wraps onto two lines; smaller nav text and section padding.
- **Sticky navbar:** `position: sticky` with `z-index: 100` so cards never cover it; `scroll-margin-top` stops it hiding section titles.
- **Accessibility:** a `prefers-reduced-motion` query turns off the skill bar animation for users who disable animations.

## 5. JavaScript Features

| Feature | How it works |
|---------|--------------|
| Greeting & visitor name | Picks morning/afternoon/evening from `getHours()`. The name is saved in `localStorage` (`visitorName`) and the input/Change button swap visibility. |
| Active nav link | An `IntersectionObserver` with `rootMargin: "-50% 0px -50% 0px"` detects the section in the middle of the screen and gives its nav link the `active` class. |
| Skills animation | A second `IntersectionObserver` (threshold 0.3) sets each bar's width from its `data-level` and counts the percentage up with `setInterval`. It disconnects after the first run so it animates once. |
| Filter & search | `updateProjects()` checks each card's `data-category` against the active filter and its text against the search box, hides non-matches, and shows a "No projects found" message when nothing matches. |
| Sort | Copies the cards into an array, sorts by `data-date` or title (`localeCompare`), and re-appends them in the new order. |
| Lightbox | Clicking a project image copies its `src`/`alt` into a full-screen popup. Closes with ✕, a background click or the Esc key. |
| Theme toggle | Toggles the `dark` class and saves the choice in `localStorage` (`theme`) so it is restored on the next visit. |
| GitHub repos | `async`/`await` `fetch` to `api.github.com/users/MaryamAlbasri/repos`, then builds a card per repo with `createElement` and `textContent`. |
| Contact form | Validates name, email (regex) and message length (≥ 10 characters), showing an error under each invalid field. Valid data is sent with `fetch` + `FormData` to Formspree. |
| Visit timer | `setInterval` updates the footer every second with time spent on the page. |

## 6. External Services

| Service | Use | Notes |
|---------|-----|-------|
| GitHub REST API | List my 6 most recently updated public repos | No key needed; unauthenticated requests are rate-limited per visitor IP. |
| Formspree | Email contact form messages to me | Endpoint is in the form's `action` attribute; requests send `Accept: application/json` so the page doesn't redirect. |

## 7. Error Handling

- **GitHub API:** both network errors and non-OK responses (`!response.ok`) are caught; the visitor sees "Sorry, my GitHub repositories couldn't be loaded right now" instead of an empty section. An empty account shows "No public repositories yet."
- **Contact form:** invalid fields get a message and red border; nothing is sent until all fields pass. While sending, the button is disabled and shows "Sending…". On failure the visitor sees a red "couldn't be sent" message; the button is always re-enabled in a `finally` block.
- **Safe rendering:** repo data from the API is inserted with `textContent`, not `innerHTML`, so it can't inject HTML.

## 8. Performance

- All images are compressed JPGs under ~250 KB, and use `loading="lazy"` so they load only when scrolled near.
- No frameworks or libraries; one CSS file and one JS file.
- The favicon is an inline SVG, so it needs no extra request.
- Unused code and duplicate blank lines were removed during cleanup.

## 9. Compatibility & Testing

Tested on Safari and Chrome (macOS) and on a mobile phone, at desktop, tablet and phone widths using browser developer tools.

| Test | Result |
|------|--------|
| Filters, search, sort, lightbox | Working |
| Theme toggle persists after refresh | Working |
| Skill bars animate once on scroll | Working |
| GitHub repos load / offline error message | Working |
| Form validation, sending, offline error | Working |
| Layout at 768px and 480px | Cards stack, navbar wraps |

## 10. User Guide

- **Navigate** with the top menu; the current section is highlighted as you scroll.
- **Personalize** the greeting by typing your name and pressing Save; use "Change name" to reset it.
- **Browse projects** with the category buttons, the search box, or the sort menu. Click an image to enlarge it; press Esc or click outside to close.
- **Switch theme** with the 🌙 / ☀️ button in the top-right corner; your choice is remembered.
- **Contact me** by filling in all three fields and pressing Send; you'll see a confirmation once the message is delivered.

## 11. Challenges & Solutions

- **Cards overlapping the sticky navbar:** the hover `transform` created a new stacking layer above the nav. Fixed with `z-index: 100` on `.navbar`.
- **Contact form only pretended to send:** replaced the fake confirmation with a real Formspree request, plus loading and error states.
- **Navbar overflowing on small phones** after adding more links: allowed it to wrap at 480px.

## 12. Known Limitations & Future Work

- The page briefly shows the light theme before a saved dark theme is applied, because the theme is set by JavaScript after the page loads.
- Skill levels are self-assessed and static in the HTML.
- The GitHub section depends on the API rate limit; heavy reloading can temporarily block it.
- **Future ideas:** move project data into a JSON file, add an Arabic version of the site, and add more project case studies with links to live demos.