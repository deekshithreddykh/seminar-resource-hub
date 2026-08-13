// Replace these three PDF placeholders with your actual PDF URLs.
const resources = {
  seminarNotes: "#",
  gitGithubNotes: "#",
  vscodeShortcuts: "#",
  portfolio: "https://deekshithreddykh.netlify.app/"
};

const resourceMap = {
  "Complete Seminar Notes": resources.seminarNotes,
  "Git & GitHub Complete Notes": resources.gitGithubNotes,
  "VS Code Shortcuts": resources.vscodeShortcuts
};

document.querySelectorAll(".resource-card, .pdf-row").forEach((card) => {
  const title = card.querySelector("h3")?.textContent.trim();
  const url = resourceMap[title];
  if (!url) return;

  card.querySelectorAll("a").forEach((link) => {
    link.href = url;
    if (url !== "#") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
});

// No entrance animations: all content remains immediately visible.
document.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));

// Back-to-top button.
const backTop = document.querySelector(".back-top");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 600);
}, { passive: true });

// Prevent placeholder PDF links from jumping to the top.
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

// Keep the portfolio URL controlled from one place.
document.querySelectorAll(".footer-right a").forEach((link) => {
  link.href = resources.portfolio;
});
