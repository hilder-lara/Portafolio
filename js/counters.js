import { portfolioData } from './data.js';

const animateCounter = (element, value, suffix = '') => {
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const boundedValue = Math.floor(progress * value);
    element.textContent = `${boundedValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

export const initCounters = () => {
  const statsGrid = document.querySelector('#stats-grid');
  statsGrid.innerHTML = portfolioData.stats
    .map(
      (stat) => `
        <article class="stat-card glass-card">
          <div class="stat-value" data-value="${stat.value}">${stat.value}</div>
          <h3>${stat.label}</h3>
        </article>
      `
    )
    .join('');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const value = Number(element.dataset.value);
        animateCounter(element, value);
        observer.unobserve(element);
      });
    },
    { threshold: 0.5 }
  );

  statsGrid.querySelectorAll('.stat-value').forEach((item) => observer.observe(item));
};
