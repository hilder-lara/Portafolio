const observerOptions = {
  threshold: 0.2,
  rootMargin: '0px 0px -10% 0px'
};

export const initObservers = () => {
  const revealSections = document.querySelectorAll('.reveal-section');
  const revealItems = document.querySelectorAll('.reveal-item');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  revealSections.forEach((section) => revealObserver.observe(section));
  revealItems.forEach((item) => revealObserver.observe(item));
};
