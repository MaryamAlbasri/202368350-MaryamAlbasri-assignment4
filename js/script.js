/* Greeting based on the time of day, plus the visitor's saved name */
const greeting = document.getElementById("greeting");
const nameBox = document.getElementById("name-box");
const visitorNameInput = document.getElementById("visitor-name");
const saveNameBtn = document.getElementById("save-name");
const changeNameBtn = document.getElementById("change-name");

function showGreeting() {
  const hour = new Date().getHours();
  const name = localStorage.getItem("visitorName");

  let text = "Good evening";
  if (hour < 12) text = "Good morning";
  else if (hour < 18) text = "Good afternoon";

  greeting.textContent = name ? `${text}, ${name}! 👋` : `${text}! 👋`;

  /* Show the input if there is no name yet, otherwise the change button */
  nameBox.classList.toggle("hidden", Boolean(name));
  changeNameBtn.classList.toggle("hidden", !name);
}

saveNameBtn.addEventListener("click", () => {
  const name = visitorNameInput.value.trim();
  if (name === "") return; /* ignore empty names */
  localStorage.setItem("visitorName", name);
  visitorNameInput.value = "";
  showGreeting();
});

changeNameBtn.addEventListener("click", () => {
  localStorage.removeItem("visitorName");
  showGreeting();
});

showGreeting();

/* Highlight the nav link of the section in the middle of the screen */
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;

        /* Give the "active" class only to the matching link */
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" } /* trigger at the middle of the screen */
);

sections.forEach((section) => observer.observe(section));

/* Contact form with validation, sending and feedback */
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

/* Show an error under one field */
function showError(input, errorId, message) {
  document.getElementById(errorId).textContent = message;
  input.classList.toggle("invalid", message !== "");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault(); /* stop the page from reloading */

  let valid = true;
  formStatus.textContent = "";

  /* Name must not be empty */
  if (nameInput.value.trim() === "") {
    showError(nameInput, "name-error", "Please enter your name.");
    valid = false;
  } else {
    showError(nameInput, "name-error", "");
  }

  /* Email must look like name@example.com */
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailInput.value.trim() === "") {
    showError(emailInput, "email-error", "Please enter your email.");
    valid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "email-error", "Please enter a valid email address.");
    valid = false;
  } else {
    showError(emailInput, "email-error", "");
  }

  /* Message needs at least 10 characters */
  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "message-error", "Your message should be at least 10 characters.");
    valid = false;
  } else {
    showError(messageInput, "message-error", "");
  }

  if (!valid) return; /* stop here if something is wrong */

  /* Everything is valid: send the message to Formspree */
  const submitBtn = form.querySelector("button[type='submit']");
  const visitorName = nameInput.value.trim(); /* save before the form is reset */

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.classList.remove("failed");

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    /* fetch only fails on network errors, so check the status too */
    if (!response.ok) throw new Error(`Formspree returned ${response.status}`);

    formStatus.textContent = `Thanks, ${visitorName}! Your message has been sent.`;
    form.reset();
  } catch (error) {
    /* User-friendly message if sending fails */
    formStatus.textContent = "Sorry, your message couldn't be sent. Please try again later.";
    formStatus.classList.add("failed");
    console.error(error);
  } finally {
    /* Re-enable the button whether it worked or not */
    submitBtn.disabled = false;
    submitBtn.textContent = "Send";
  }

  formStatus.classList.add("show");
});

/* Open clicked project images in a popup */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("lightbox-close");

document.querySelectorAll(".project-card img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
}

/* Close with the ✕ button, a click on the dark background, or the Esc key */
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

/* Filter and search the projects */
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("project-search");
const cards = document.querySelectorAll(".project-card");
const noResults = document.getElementById("no-results");

let activeFilter = "all";

function updateProjects() {
  const text = searchInput.value.trim().toLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const matchesFilter =
      activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesText = card.textContent.toLowerCase().includes(text);

    if (matchesFilter && matchesText) {
      card.classList.remove("hidden");
      visible++;
    } else {
      card.classList.add("hidden");
    }
  });

  /* Show the empty-state message only when nothing matched */
  noResults.classList.toggle("hidden", visible > 0);
}

/* Filter buttons */
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    updateProjects();
  });
});

/* Live search while typing */
searchInput.addEventListener("input", updateProjects);

/* Dark/light theme toggle, remembered with localStorage */
const themeToggle = document.getElementById("theme-toggle");

/* Load the saved theme when the page opens */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";

  /* Save the choice so it is still there after a refresh */
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

/* Fetch my public repositories from the GitHub API */
const GITHUB_USER = "MaryamAlbasri";
const repoList = document.getElementById("repo-list");
const repoStatus = document.getElementById("repo-status");

async function loadRepos() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`
    );

    /* fetch only fails on network errors, so check the status too */
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    const repos = await response.json();

    if (repos.length === 0) {
      repoStatus.textContent = "No public repositories yet.";
      return;
    }

    repoStatus.textContent = "";

    /* Build one card per repository */
    repos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "project-card repo-card";

      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = repo.name;
      title.appendChild(link);

      const desc = document.createElement("p");
      desc.textContent = repo.description || "No description provided.";

      const meta = document.createElement("p");
      meta.className = "repo-meta";
      const updated = new Date(repo.updated_at).toLocaleDateString();
      meta.textContent = `${repo.language || "—"} · ⭐ ${repo.stargazers_count} · Updated ${updated}`;

      card.append(title, desc, meta);
      repoList.appendChild(card);
    });
  } catch (error) {
    /* User-friendly message if the API fails */
    repoStatus.textContent =
      "Sorry, my GitHub repositories couldn't be loaded right now. Please try again later.";
    console.error(error);
  }
}

loadRepos();

/* Sort the project cards by date or name */
const sortSelect = document.getElementById("project-sort");
const projectGrid = document.querySelector("#projects .project-grid");

function sortProjects() {
  const sorted = [...cards].sort((a, b) => {
    if (sortSelect.value === "az") {
      return a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent);
    }
    const diff = new Date(a.dataset.date) - new Date(b.dataset.date);
    return sortSelect.value === "newest" ? -diff : diff;
  });

  /* appendChild moves existing cards into the new order */
  sorted.forEach((card) => projectGrid.appendChild(card));
}

sortSelect.addEventListener("change", sortProjects);
sortProjects(); /* apply the default order on page load */

/* Show how long the visitor has been on the page */
const visitTimer = document.getElementById("visit-timer");
const startTime = Date.now();

function updateTimer() {
  const seconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(seconds / 60);

  /* Show minutes only after the first minute */
  visitTimer.textContent =
    minutes > 0
      ? `You've been here for ${minutes}m ${seconds % 60}s`
      : `You've been here for ${seconds}s`;
}

setInterval(updateTimer, 1000); /* update every second */

/* Animate the skill bars the first time the skills section is visible */
const skillsSection = document.getElementById("skills");
const skills = document.querySelectorAll(".skill");

/* Count a percentage up from 0 to the target, in about 1.2 seconds */
function countUp(element, target) {
  let current = 0;
  const timer = setInterval(() => {
    current++;
    element.textContent = `${current}%`;
    if (current >= target) clearInterval(timer);
  }, 1200 / target);
}

function fillSkills() {
  skills.forEach((skill) => {
    const level = Number(skill.dataset.level);
    skill.querySelector(".skill-fill").style.width = `${level}%`;
    countUp(skill.querySelector(".skill-percent"), level);
  });
}

const skillsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      fillSkills();
      skillsObserver.disconnect(); /* only animate once */
    }
  },
  { threshold: 0.3 } /* start when 30% of the section is visible */
);

skillsObserver.observe(skillsSection);