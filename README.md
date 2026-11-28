# Maryam Albasri – Portfolio (Assignment 4)

A personal portfolio web application built with HTML, CSS and vanilla JavaScript for SWE363 Web Engineering at KFUPM. This is the final version of my portfolio: it brings together the work from Assignments 1–3 and adds an animated skills section, a working contact form, more projects, and a cleaner, fully responsive design.

**Live site:** https://maryamalbasri.github.io/202368350-MaryamAlbasri-assignment4/

## Features

- **Personal greeting** – greets visitors by time of day and remembers their name (localStorage).
- **Animated skills section** – skill bars fill and count up the first time they scroll into view (IntersectionObserver).
- **Projects** – filter by category (Web, Hardware, Research, Business), live search, sort by date or name, and click any image to open it in a popup.
- **GitHub repositories** – my latest public repos are loaded live from the GitHub API, with a friendly message if the request fails.
- **Contact form** – validates each field, then sends the message through Formspree, with "Sending…", success and error states.
- **Dark/light theme** – toggle that is remembered after a refresh.
- **Active nav highlight** – the nav link for the section on screen is highlighted as you scroll.
- **Responsive design** – adapts to desktop, tablet and phone screens.

## Run It Locally

No installation or build step is needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/MaryamAlbasri/202368350-MaryamAlbasri-assignment4.git
   cd 202368350-MaryamAlbasri-assignment4
   ```
2. Open `index.html` in any modern browser, or right-click it in VS Code and choose **Open with Live Server**.

An internet connection is needed for the GitHub repositories section and the contact form.

## Project Structure

```
├── index.html                  # Page structure and content
├── css/styles.css              # All styles, themes and media queries
├── js/script.js                # All interactive features
├── assets/images/              # Project images (compressed JPGs)
├── docs/
│   ├── ai-usage-report.md      # Detailed AI usage log and declaration
│   └── technical-documentation.md
└── presentation/               # Slides and demo video
```

## Technologies

HTML5, CSS3 (Flexbox, Grid, custom properties, media queries), JavaScript (ES6+, Fetch API, IntersectionObserver, localStorage), GitHub API, Formspree, GitHub Pages.

## Testing

Tested in Safari and Chrome on macOS and on a mobile phone, at desktop, tablet and phone screen widths.

## AI Usage Summary

I used **Claude (Opus 5.5)** to understand the assignment requirements, build the animated skills section, connect the contact form to Formspree, review and clean up my code, and draft documentation. I reviewed, tested and adjusted all AI suggestions before committing them, and AI-assisted commits are marked with an `Assisted-by:` line. Full details are in [docs/ai-usage-report.md](docs/ai-usage-report.md).

## Author

Maryam Albasri – Computer Science student, KFUPM