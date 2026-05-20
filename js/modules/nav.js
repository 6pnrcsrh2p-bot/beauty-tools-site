/* ============================================================
   Mobile Navigation Module
   ============================================================ */

/**
 * Initialize mobile navigation
 */
export function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

  if (!hamburger || !mobileNav) return;

  // Open mobile nav
  hamburger.addEventListener('click', () => {
    mobileNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
  });

  // Close mobile nav
  const closeNav = () => {
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  mobileNavClose && mobileNavClose.addEventListener('click', closeNav);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeNav));
}
