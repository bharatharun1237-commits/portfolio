"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.remove("is-open");
    });
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

// Add project records here: { title, description, screenshot, github, liveDemo }.
const projects = [];
// Add certificate records here: { title, organization, issueDate, link }.
const certifications = [];

function createExternalLink(url, label) {
  if (!url) return null;

  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  return link;
}

const projectList = document.querySelector("#project-list");
const projectEmptyState = document.querySelector("#projects-empty");

if (projectList && projectEmptyState && projects.length > 0) {
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const visual = document.createElement("div");
    visual.className = "project-visual";
    if (project.screenshot) {
      const image = document.createElement("img");
      image.src = project.screenshot;
      image.alt = `${project.title} project screenshot`;
      image.loading = "lazy";
      image.decoding = "async";
      visual.append(image);
    } else {
      const visualPlaceholder = document.createElement("span");
      visualPlaceholder.className = "project-visual-empty";
      visualPlaceholder.setAttribute("aria-hidden", "true");
      visualPlaceholder.textContent = "</>";
      visual.append(visualPlaceholder);
    }

    const content = document.createElement("div");
    content.className = "project-card-content";
    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;
    const links = document.createElement("div");
    links.className = "project-card-links";
    const githubLink = createExternalLink(project.github, "GitHub ↗");
    const demoLink = createExternalLink(project.liveDemo, "Live demo ↗");
    if (githubLink) links.append(githubLink);
    if (demoLink) links.append(demoLink);

    content.append(title, description);
    if (links.childElementCount > 0) content.append(links);
    card.append(visual, content);
    projectList.append(card);
  });
  projectEmptyState.hidden = true;
}

const certificateList = document.querySelector("#certificate-list");
const certificateEmptyState = document.querySelector("#certifications-empty");

if (certificateList && certificateEmptyState && certifications.length > 0) {
  certifications.forEach((certification) => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    const icon = document.createElement("span");
    icon.className = "certificate-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "✧";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = certification.title;
    const metadata = document.createElement("p");
    metadata.textContent = [certification.organization, certification.issueDate].filter(Boolean).join(" · ");
    details.append(title, metadata);
    const link = createExternalLink(certification.link, "View certificate ↗");
    if (link) details.append(link);
    card.append(icon, details);
    certificateList.append(card);
  });
  certificateEmptyState.hidden = true;
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
