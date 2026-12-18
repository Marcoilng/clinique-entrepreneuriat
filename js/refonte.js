(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#site-menu, #primary-nav');
  if (toggle && menu) {
    const closeMenu = () => { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Ouvrir le menu'); menu.classList.remove('is-open'); };
    toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu'); menu.classList.toggle('is-open', open); });
    menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 780) closeMenu(); });
  }
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo && matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVideo.pause(); heroVideo.removeAttribute('autoplay'); }
  const revealTargets = document.querySelectorAll('.section-heading,.audience-card,.program-layout,.method-grid li,.proof-layout,.vision-layout,.contact-panel,.contact-note,.page-hero .wrap,.page-intro .wrap');
  revealTargets.forEach((el,i) => { el.dataset.reveal = ''; if (el.matches('.audience-card,.method-grid li')) el.style.setProperty('--reveal-delay', `${(i%4)*85}ms`); });
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { revealTargets.forEach(el => el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .13, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach(el => observer.observe(el));
})();
