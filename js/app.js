import { portfolioData } from './data.js';
import { initObservers } from './observer.js';
import { initTyping } from './animations.js';
import { initProjects } from './projects.js';
import { initCounters } from './counters.js';

const renderAbout = () => {
  const aboutStory = document.querySelector('#about-story');
  const aboutGoal = document.querySelector('#about-goal');
  const aboutSpecialties = document.querySelector('#about-specialties');
  const aboutTimeline = document.querySelector('#about-timeline');
  const aboutCertifications = document.querySelector('#about-certifications');
  const aboutAchievements = document.querySelector('#about-achievements');

  aboutStory.textContent = portfolioData.personal.story;
  aboutGoal.textContent = portfolioData.personal.goal;
  aboutSpecialties.innerHTML = portfolioData.personal.specialties
    .map((specialty) => `<span class="chip">${specialty}</span>`)
    .join('');
  aboutTimeline.innerHTML = portfolioData.timeline
    .map(
      (item) => `
        <div class="timeline-item">
          <strong>${item.period}</strong>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </div>
      `
    )
    .join('');
  aboutCertifications.innerHTML = portfolioData.personal.certifications
    .map((cert) => `<span class="cert-badge">${cert}</span>`)
    .join('');
  aboutAchievements.innerHTML = portfolioData.personal.achievements
    .map((achievement) => `<span class="cert-badge">${achievement}</span>`)
    .join('');
};

const renderApproach = () => {
  const approachGrid = document.querySelector('#approach-grid');
  approachGrid.innerHTML = portfolioData.approach
    .map(
      (item) => `
        <article class="approach-card glass-card">
          <div class="approach-icon">✦</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join('');
};

const renderProcess = () => {
  const processGrid = document.querySelector('#process-grid');
  processGrid.innerHTML = portfolioData.processSteps
    .map(
      (step, index) => `
        <article class="process-card glass-card">
          <div class="process-index">0${index + 1}</div>
          <h3>${step.title}</h3>
          <p>${step.description}</p>
        </article>
      `
    )
    .join('');
};

const renderSkills = () => {
  const skillsGrid = document.querySelector('#skills-grid');
  skillsGrid.innerHTML = portfolioData.skills
    .map(
      (category) => `
        <article class="skill-card glass-card">
          <h3>${category.category}</h3>
          <div class="skill-list">
            ${category.items.map((item) => `<span class="skill-tag">${item}</span>`).join('')}
          </div>
        </article>
      `
    )
    .join('');
};

const renderExperience = () => {
  const experienceTimeline = document.querySelector('#experience-timeline');
  experienceTimeline.innerHTML = portfolioData.experience
    .map(
      (item) => `
        <article class="experience-item">
          <div class="eyebrow">${item.period}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join('');
};

const renderCertifications = () => {
  const certificationGrid = document.querySelector('#certification-grid');
  certificationGrid.innerHTML = portfolioData.personal.certifications
    .map(
      (cert) => `
        <article class="cert-card glass-card">
          <div class="eyebrow">Credential</div>
          <h3>${cert}</h3>
          <p>Certificación demostrativa para destacar el diseño premium del portafolio.</p>
        </article>
      `
    )
    .join('');
};

const renderTestimonials = () => {
  const testimonialGrid = document.querySelector('#testimonial-grid');
  testimonialGrid.innerHTML = portfolioData.testimonials
    .map(
      (testimonial) => `
        <article class="testimonial-card glass-card">
          <p>“${testimonial.quote}”</p>
          <strong>${testimonial.name}</strong>
          <span>${testimonial.role}</span>
        </article>
      `
    )
    .join('');
};

const initNavigation = () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const menuToggle = document.querySelector('#menu-toggle');
  const navLinksContainer = document.querySelector('#nav-links');

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const updateActiveSection = () => {
    const scrollPosition = window.scrollY + 140;
    let currentSection = sections[0]?.id ?? '';

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  };

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();
};

const initScrollEffects = () => {
  const header = document.querySelector('.navbar');
  const progressBar = document.querySelector('#scroll-progress');
  const spotlight = document.createElement('div');
  spotlight.className = 'mouse-spotlight';
  document.body.appendChild(spotlight);

  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / Math.max(height, 1)) * 100;
      progressBar.style.width = `${progress}%`;
      header.classList.toggle('scrolled', scrollTop > 18);
    },
    { passive: true }
  );

  window.addEventListener(
    'mousemove',
    (event) => {
      spotlight.style.left = `${event.clientX}px`;
      spotlight.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );
};

const initButtonEffects = () => {
  document.querySelectorAll('.btn').forEach((button) => {
    button.addEventListener('click', (event) => {
      const ripple = document.createElement('span');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
};

const initForm = () => {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  const fields = {
    name: document.querySelector('#name'),
    email: document.querySelector('#email'),
    message: document.querySelector('#message')
  };

  const validators = {
    name: (value) => value.trim().length >= 2 || 'Ingresa un nombre válido.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Ingresa un correo válido.',
    message: (value) => value.trim().length >= 10 || 'El mensaje debe tener al menos 10 caracteres.'
  };

  const setError = (key, message) => {
    const field = document.querySelector(`#${key}-error`);
    field.textContent = message;
    fields[key].setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let hasError = false;

    Object.entries(fields).forEach(([key, input]) => {
      const message = validators[key](input.value);
      if (message !== true) {
        setError(key, message);
        hasError = true;
      } else {
        setError(key, '');
      }
    });

    if (!hasError) {
      localStorage.setItem('contact-message', JSON.stringify({
        name: fields.name.value,
        email: fields.email.value,
        message: fields.message.value,
        stamp: Date.now()
      }));
      status.textContent = 'Mensaje enviado con éxito. Gracias por contactarme.';
      form.reset();
    }
  });
};

const init = () => {
  renderAbout();
  renderApproach();
  renderProcess();
  renderSkills();
  renderExperience();
  renderCertifications();
  renderTestimonials();
  initProjects();
  initCounters();
  initTyping();
  initNavigation();
  initScrollEffects();
  initObservers();
  initButtonEffects();
  initForm();
};

window.addEventListener('DOMContentLoaded', init);
