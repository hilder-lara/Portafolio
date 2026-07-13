import { portfolioData } from './data.js';

const createProjectCard = (project) => `
  <article class="project-card glass-card" data-category="${project.category}">
    <img class="project-image" src="assets/images/project-placeholder.svg" alt="${project.title}" loading="lazy" />
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <div class="project-meta">
      <span>${project.category}</span>
      <span>${project.date}</span>
      <span>${project.status}</span>
    </div>
    <div class="metric-list">
      <span class="metric-item">Tiempo: ${project.responseTime}</span>
      <span class="metric-item">Disponibilidad: ${project.availability}</span>
      <span class="metric-item">Complejidad: ${project.complexity}</span>
    </div>
    <div class="project-links">
      <a class="btn btn-secondary" href="${project.github}">GitHub</a>
      <a class="btn btn-secondary" href="${project.demo}">Demo</a>
    </div>
  </article>
`;

export const initProjects = () => {
  const projectGrid = document.querySelector('#project-grid');
  const filters = document.querySelector('#project-filters');
  const items = portfolioData.projects;
  const categories = ['Todos', ...new Set(items.map((project) => project.category))];

  filters.innerHTML = categories
    .map(
      (category, index) => `<button class="filter-btn ${index === 0 ? 'active' : ''}" data-filter="${category}">${category}</button>`
    )
    .join('');

  projectGrid.innerHTML = items.map(createProjectCard).join('');

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;

    filters.querySelectorAll('.filter-btn').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const activeFilter = button.dataset.filter;
    const cards = projectGrid.querySelectorAll('.project-card');

    cards.forEach((card) => {
      const shouldShow = activeFilter === 'Todos' || card.dataset.category === activeFilter;
      card.style.display = shouldShow ? 'block' : 'none';
    });
  });
};
