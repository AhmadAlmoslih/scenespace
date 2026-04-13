/* animations.js — All GSAP + ScrollTrigger animations
   Requires: gsap, ScrollTrigger, SplitType (loaded via CDN in index.html)
*/

export function initAnimations() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) {
    console.warn('GSAP or ScrollTrigger not loaded');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ────────────────────────────────────────
     0. Lenis smooth scroll → GSAP ticker
  ──────────────────────────────────────── */
  const lenis = new window.Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  /* ────────────────────────────────────────
     1. Hero entrance
  ──────────────────────────────────────── */
  const heroTl = gsap.timeline({ delay: 0.2 });

  // Eyebrow fade
  heroTl.to('.hero-eyebrow', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
  });

  // Title words slide up one by one
  const titleInners = document.querySelectorAll('.title-inner');
  heroTl.to(
    titleInners,
    {
      y: '0%',
      duration: 1,
      ease: 'power4.out',
      stagger: 0.12,
    },
    '-=0.4'
  );

  // Sub + CTA fade
  heroTl.to(
    ['.hero-sub', '.hero-cta'],
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.15,
    },
    '-=0.5'
  );

  // Right panel grid + big number
  heroTl.to(
    '.hero-big-num',
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
    },
    '-=0.8'
  );

  heroTl.to(
    '.hero-tag-line',
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
    },
    '-=0.9'
  );

  heroTl.to(
    '.hero-scroll-hint',
    {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
    },
    '-=0.3'
  );

  // Grid overlay fade in
  document.querySelector('.hero-visual')?.classList.add('loaded');

  /* ────────────────────────────────────────
     2. Hero parallax on scroll
  ──────────────────────────────────────── */
  gsap.to('.hero-visual', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('.hero-title', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  /* ────────────────────────────────────────
     3. About — text reveal
  ──────────────────────────────────────── */
  gsap.from('.about-label-wrap', {
    opacity: 0,
    x: -20,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#about',
      start: 'top 80%',
    },
  });

  gsap.from('.about-body h2', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-body',
      start: 'top 80%',
    },
  });

  gsap.from('.about-body p', {
    opacity: 0,
    y: 30,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.about-body',
      start: 'top 75%',
    },
  });

  gsap.from('.about-tag', {
    opacity: 0,
    y: 15,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.07,
    scrollTrigger: {
      trigger: '.about-tags',
      start: 'top 85%',
    },
  });

  /* ────────────────────────────────────────
     4. Spaces — cards slide up staggered
  ──────────────────────────────────────── */
  gsap.from('.spaces-title', {
    opacity: 0,
    y: 60,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#spaces',
      start: 'top 80%',
    },
  });

  gsap.from('.space-card', {
    opacity: 0,
    y: 80,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.18,
    scrollTrigger: {
      trigger: '.spaces-grid',
      start: 'top 82%',
    },
  });

  /* ────────────────────────────────────────
     5. Work grid — clip reveal
  ──────────────────────────────────────── */
  gsap.from('.work-title', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#work',
      start: 'top 80%',
    },
  });

  gsap.from('.work-item', {
    opacity: 0,
    y: 60,
    scale: 0.97,
    duration: 1,
    ease: 'power3.out',
    stagger: {
      amount: 0.5,
      from: 'start',
    },
    scrollTrigger: {
      trigger: '.work-grid',
      start: 'top 82%',
    },
  });

  /* ────────────────────────────────────────
     6. Stats — count up on enter
  ──────────────────────────────────────── */
  const stats = document.querySelectorAll('.stat-num');
  stats.forEach((el) => {
    const text    = el.textContent.trim();
    const numPart = parseFloat(text);
    const suffix  = text.replace(/[\d.]/g, '');

    if (!isNaN(numPart)) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: numPart,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate() {
          const v = numPart % 1 === 0 ? Math.round(obj.val) : obj.val.toFixed(1);
          el.textContent = v + suffix;
        },
        scrollTrigger: {
          trigger: '#stats',
          start: 'top 80%',
          once: true,
        },
      });
    }
  });

  gsap.from('.stat', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '#stats',
      start: 'top 80%',
    },
  });

  /* ────────────────────────────────────────
     7. Pricing cards
  ──────────────────────────────────────── */
  gsap.from('.pricing-intro', {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#pricing',
      start: 'top 80%',
    },
  });

  gsap.from('.price-card', {
    opacity: 0,
    y: 70,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.pricing-grid',
      start: 'top 82%',
    },
  });

  /* ────────────────────────────────────────
     8. Book section — dramatic entrance
  ──────────────────────────────────────── */
  const bookTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#book',
      start: 'top 75%',
    },
  });

  bookTl
    .from('.book-eyebrow', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out' })
    .from('.book-title',   { opacity: 0, y: 60, duration: 1,   ease: 'power3.out' }, '-=0.3')
    .from('.book-sub',     { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.book-cta-wrap > *', {
      opacity: 0,
      y: 25,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
    }, '-=0.4');

  // Background word slow parallax
  gsap.to('.book-bg-word', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#book',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  /* ────────────────────────────────────────
     9. Horizontal marquee speed-up on scroll
  ──────────────────────────────────────── */
  // Already CSS animated; no extra GSAP needed unless you want scroll speed tie-in

  /* ────────────────────────────────────────
     10. Footer fade in
  ──────────────────────────────────────── */
  gsap.from('footer > *', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: 'footer',
      start: 'top 85%',
    },
  });

  /* ────────────────────────────────────────
     11. Pinned horizontal scroll for work (optional bonus effect)
         Comment this block out if you prefer the default grid
  ──────────────────────────────────────── */
  // Uncomment below to enable pinned hero text while the right panel scrolls:
  /*
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: '+=400',
    pin: '.hero-text',
    pinSpacing: false,
  });
  */
}
