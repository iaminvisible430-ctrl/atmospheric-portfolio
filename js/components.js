export function renderMetrics(metrics) {
  return metrics
    .map(
      (m) => `
      <div class="metric-box">
        <div class="metric-value">${m.value}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
    )
    .join('');
}

export function renderBentoCards(capabilities) {
  return capabilities
    .map(
      (cap) => `
      <article class="bento-card ${cap.span} reveal">
        <h3>${cap.title}</h3>
        <p>${cap.description}</p>
        <div class="tag-cloud">
          ${cap.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');
}

export function renderProjectCards(projects) {
  return projects
    .map(
      (p) => `
      <article class="project-card reveal" data-id="${p.id}">
        <div class="project-thumb" style="background: ${p.gradient};">
          <span class="tag">${p.category}</span>
          <span class="mono-label">${p.impact}</span>
        </div>
        <div class="project-body">
          <div class="project-meta">
            <span>${p.year}</span>
            <span>Case Study</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="tag-cloud" style="margin-bottom: 18px;">
            ${p.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button type="button" class="project-link-btn" data-open-project="${p.id}">
              View Case Study →
            </button>
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="mono-label">
              GitHub ↗
            </a>
          </div>
        </div>
      </article>`
    )
    .join('');
}

export function renderTimeline(items) {
  return items
    .map(
      (item) => `
      <article class="timeline-item reveal">
        <div class="timeline-period">${item.period}</div>
        <div>
          <h3 class="timeline-role">${item.role}</h3>
          <div class="timeline-org">${item.organization}</div>
          <p class="timeline-desc">${item.description}</p>
        </div>
      </article>`
    )
    .join('');
}

export function renderProjectModal(project) {
  return `
    <span class="section-eyebrow">${project.category} · ${project.year}</span>
    <h2 id="modal-title" class="section-title" style="margin-bottom: 12px;">${project.title}</h2>
    <p style="color: var(--text-secondary); margin-bottom: 18px;">${project.summary}</p>
    <div class="tag-cloud" style="margin-bottom: 20px;">
      ${project.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
    </div>
    <h3 style="font-family: var(--font-display); font-size: 1.05rem; margin: 0;">Key Outcomes</h3>
    <ul class="modal-list">
      ${project.highlights.map((h) => `<li>${h}</li>`).join('')}
    </ul>
    <div class="hero-cta">
      <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Repository ↗</a>
      <a href="${project.liveUrl}" class="btn btn-ghost btn-sm" id="modal-close-secondary">Back to Work</a>
    </div>
  `;
}
