// Lógica de renderizado e interacciones de la interfaz

let activePillar = 0;

function initGlobalLinks() {
    document.getElementById("year").textContent = new Date().getFullYear();
    document.getElementById("nav-github").href = PORTFOLIO_CONFIG.githubUrl;
    document.getElementById("hero-linkedin").href = PORTFOLIO_CONFIG.linkedinUrl;
    document.getElementById("hero-cv").href = PORTFOLIO_CONFIG.cvUrl;
    document.getElementById("contact-name").textContent = PORTFOLIO_CONFIG.name;

    const emailEl = document.getElementById("contact-email");
    emailEl.textContent = PORTFOLIO_CONFIG.email;
    emailEl.href = `mailto:${PORTFOLIO_CONFIG.email}`;

    const githubEl = document.getElementById("contact-github");
    githubEl.textContent = `github.com/${PORTFOLIO_CONFIG.githubUser}`;
    githubEl.href = PORTFOLIO_CONFIG.githubUrl;

    document.getElementById("contact-linkedin").href = PORTFOLIO_CONFIG.linkedinUrl;
}

function initCopyEmail() {
    document.getElementById("copy-email-btn").addEventListener("click", () => {
        navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
        const fb = document.getElementById("copy-feedback");
        fb.classList.add("is-visible");
        setTimeout(() => fb.classList.remove("is-visible"), 2500);
    });
}

function renderPillars() {
    if (!document.getElementById("pillars-menu") || !document.getElementById("pillar-counter")) {
        return;
    }
    const pillarsMenu = document.getElementById("pillars-menu");
    const pillarPreview = document.getElementById("pillar-preview");
    const pillarCounter = document.getElementById("pillar-counter");

    pillarsMenu.innerHTML = PILLARS.map((p, idx) => `
    <button type="button" data-index="${idx}" class="pillar-btn ${idx === activePillar ? "is-active" : ""}">
      <div class="pillar-top">
        <div class="pillar-heading">
          <span class="pillar-num">${p.num}</span>
          <span class="pillar-title">${p.title}</span>
        </div>
        <i data-lucide="chevron-right" class="icon icon-sm"></i>
      </div>
      ${idx === activePillar ? `<p class="pillar-desc">${p.desc}</p>` : ""}
    </button>
  `).join("");

    const current = PILLARS[activePillar];
    pillarCounter.textContent = `${current.num} / 0${PILLARS.length}`;
    pillarPreview.innerHTML = `
    <div class="preview-rows">
      ${current.preview.rows.map(([k, v]) => `
        <div class="preview-row">
          <span class="preview-key">${k}</span>
          <span class="preview-val">${v}</span>
        </div>
      `).join("")}
    </div>
    <div class="preview-note">${current.preview.note}</div>
  `;

    pillarsMenu.querySelectorAll(".pillar-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            activePillar = Number(btn.dataset.index);
            renderPillars();
        });
    });

    lucide.createIcons();
}

function renderProjects() {
    const projectsGrid = document.getElementById("projects-grid");
    projectsGrid.innerHTML = PROJECTS.map((proj, idx) => `
    <article class="glass-card project-card">
      <div>
        <div class="project-meta">
          <span class="project-role">${proj.role}</span>
          <span class="project-status">${proj.status}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-summary">${proj.summary}</p>
        <div class="tag-list">
          ${proj.stack.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}
          ${proj.stack.length > 4 ? `<span class="tag-more">+${proj.stack.length - 4}</span>` : ""}
        </div>
      </div>
      <div class="project-footer">
        <button type="button" data-proj="${idx}" class="link-btn open-modal">
          Ver arquitectura
          <i data-lucide="arrow-up-right" class="icon icon-sm"></i>
        </button>
        ${proj.repo
            ? `<a href="${proj.repo}" target="_blank" rel="noopener noreferrer" aria-label="Repositorio de ${proj.title}"><i data-lucide="github" class="icon icon-sm"></i></a>`
            : `<span class="repo-private">Privado</span>`}
      </div>
    </article>
  `).join("");
}

function renderStack() {
    const stackGrid = document.getElementById("stack-grid");
    stackGrid.innerHTML = TECH_STACK.map((group) => `
    <div class="glass-card stack-card">
      <div class="stack-icon">
        <i data-lucide="${group.icon}" class="icon icon-md"></i>
      </div>
      <h3 class="stack-title">${group.category}</h3>
      <div class="stack-items">
        ${group.items.map((item) => `<span class="stack-pill">${item}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function initModal() {
    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-content");

    const closeModal = () => {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll(".open-modal").forEach((btn) => {
        btn.addEventListener("click", () => {
            const p = PROJECTS[Number(btn.dataset.proj)];
            modalContent.innerHTML = `
        <span class="project-role">${p.role}</span>
        <h3 class="modal-title">${p.title}</h3>
        <p class="modal-summary">${p.summary}</p>
        <div class="modal-columns">
          <div class="modal-box">
            <h4 class="modal-box-title-gold">El problema</h4>
            <p class="modal-box-copy">${p.problem}</p>
          </div>
          <div class="modal-box">
            <h4 class="modal-box-title-green">La solución</h4>
            <p class="modal-box-copy">${p.solution}</p>
          </div>
        </div>
        <h4 class="modal-stack-label">Stack completo</h4>
        <div class="tag-list">
          ${p.stack.map((t) => `<span class="tag-gold">${t}</span>`).join("")}
        </div>
      `;
            modal.classList.add("is-open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    document.getElementById("close-modal").addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
            closeModal();
        }
    });
}

// Arranque
initGlobalLinks();
initCopyEmail();
renderPillars();
renderProjects();
renderStack();
initModal();
lucide.createIcons();
