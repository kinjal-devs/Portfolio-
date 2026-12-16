const grid = document.getElementById("project-grid");
const projects = Array.isArray(window.portfolioProjects) ? window.portfolioProjects : [];
document.getElementById("project-count").textContent = String(projects.length).padStart(2, "0");
document.getElementById("year").textContent = new Date().getFullYear();

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[char]));

grid.innerHTML = projects.length ? projects.map((project, index) => {
  const links = [
    project.demo ? `<a href="${escapeHTML(project.demo)}" target="_blank" rel="noreferrer">Live site ↗</a>` : "",
    project.github ? `<a href="${escapeHTML(project.github)}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ""
  ].filter(Boolean).join("");
  return `
    <article class="project-card">
      <div class="project-visual"><span class="project-symbol" aria-hidden="true">${escapeHTML(project.symbol || "✳")}</span></div>
      <div class="project-info">
        <div class="project-meta">PROJECT ${String(index + 1).padStart(2, "0")} · ${escapeHTML(project.category || "Personal")}</div>
        <h3>${escapeHTML(project.name)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="project-links">${links}</div>
      </div>
    </article>`;
}).join("") : '<p class="empty-state">A few ideas are growing. Come back soon.</p>';