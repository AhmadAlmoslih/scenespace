/* nav.js — Scroll behaviour + mobile menu */

export function initNav() {
  const nav       = document.querySelector('nav');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');
  const links     = document.querySelectorAll('.nav-links a');

  // Scroll: add .scrolled class
  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Close mobile menu on link click + smooth scroll
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        navLinks.classList.remove('open');
        const target = document.querySelector(href);
        if (target) {
          // Lenis handles smooth scroll — just call scrollIntoView
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}
