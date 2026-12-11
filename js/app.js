import { PORTFOLIO_DATA } from './data.js';
import {
  renderMetrics,
  renderBentoCards,
  renderProjectCards,
  renderTimeline,
  renderProjectModal
} from './components.js';

const $ = (selector) => document.querySelector(selector);

let activeCategory = 'All';
let toastTimer;

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateThemeIcon(theme) {
  const icon = $('#theme-icon');
  if (theme === 'dark') {
    icon.innerHTML =
      '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
  } else {
    icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
  }
}

function initTheme() {
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  $('#theme-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcon(next);
  });
}

function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function renderProjects() {
  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  $('#projects-grid').innerHTML = renderProjectCards(filtered);
  observeReveals();
}

function initFilters() {
  const categories = ['All', ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];
  const bar = $('#project-filters');
  bar.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-category="${cat}" role="tab" aria-selected="${cat === activeCategory}">
        ${cat}
      </button>`
    )
    .join('');

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    initFilters();
    renderProjects();
  });
}

function initModal() {
  const modal = $('#project-modal');
  const content = $('#modal-content');

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-project]');
    if (openBtn) {
      const project = PORTFOLIO_DATA.projects.find((p) => p.id === openBtn.dataset.openProject);
      if (project) {
        content.innerHTML = renderProjectModal(project);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      }
    }

    if (e.target === modal || e.target.id === 'modal-close-secondary') {
      closeModal();
    }
  });

  $('#modal-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

function hydrate() {
  const { profile, capabilities, experience } = PORTFOLIO_DATA;

  $('#brand-name').textContent = profile.name;
  $('#availability-text').textContent = profile.availability;
  $('#hero-subtitle').textContent = profile.subtitle;
  $('#avatar-initials').textContent = profile.initials;
  $('#panel-name').textContent = profile.name;
  $('#panel-role').textContent = profile.role;
  $('#hero-metrics').innerHTML = renderMetrics(profile.metrics);
  $('#bento-grid').innerHTML = renderBentoCards(capabilities);
  $('#experience-timeline').innerHTML = renderTimeline(experience);

  $('#social-links').innerHTML = profile.socials
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${s.label} ↗</a>`
    )
    .join('');

  $('#footer-copy').textContent = `© ${new Date().getFullYear()} ${profile.name} · ${profile.location}`;

  $('#copy-email-hero').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast(`Copied ${profile.email}`);
    } catch {
      showToast(profile.email);
    }
  });

  $('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      showToast('Please fill out all fields.');
      return;
    }
    form.reset();
    showToast('Message ready — connect Formspree or EmailJS in js/app.js');
  });
}

initTheme();
hydrate();
initFilters();
renderProjects();
initModal();
observeReveals();
