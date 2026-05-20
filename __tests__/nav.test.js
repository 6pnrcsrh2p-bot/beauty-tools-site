/* ============================================================
   Navigation Module Tests
   ============================================================ */

import { describe, it, expect, beforeEach } from 'vitest';
import { initMobileNav } from '../js/modules/nav.js';

describe('Mobile Navigation Module', () => {
  beforeEach(() => {
    // Create test DOM
    document.body.innerHTML = `
      <button class="hamburger" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="mobile-nav">
        <button class="mobile-nav-close" aria-label="Close">×</button>
        <a href="/home">Home</a>
        <a href="/products">Products</a>
        <a href="/contact">Contact</a>
      </nav>
    `;
  });

  it('should open mobile nav when hamburger is clicked', () => {
    initMobileNav();
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');

    hamburger.click();

    expect(mobileNav.classList.contains('open')).toBe(true);
  });

  it('should update aria-expanded to true when menu opens', () => {
    initMobileNav();
    const hamburger = document.querySelector('.hamburger');

    hamburger.click();

    expect(hamburger.getAttribute('aria-expanded')).toBe('true');
  });

  it('should close mobile nav when close button is clicked', () => {
    initMobileNav();
    const hamburger = document.querySelector('.hamburger');
    const closeBtn = document.querySelector('.mobile-nav-close');
    const mobileNav = document.querySelector('.mobile-nav');

    hamburger.click();
    expect(mobileNav.classList.contains('open')).toBe(true);

    closeBtn.click();
    expect(mobileNav.classList.contains('open')).toBe(false);
  });

  it('should update aria-expanded to false when menu closes', () => {
    initMobileNav();
    const hamburger = document.querySelector('.hamburger');
    const closeBtn = document.querySelector('.mobile-nav-close');

    hamburger.click();
    expect(hamburger.getAttribute('aria-expanded')).toBe('true');

    closeBtn.click();
    expect(hamburger.getAttribute('aria-expanded')).toBe('false');
  });

  it('should close mobile nav when a link is clicked', () => {
    initMobileNav();
    const hamburger = document.querySelector('.hamburger');
    const navLink = document.querySelector('.mobile-nav a');
    const mobileNav = document.querySelector('.mobile-nav');

    hamburger.click();
    expect(mobileNav.classList.contains('open')).toBe(true);

    navLink.click();
    expect(mobileNav.classList.contains('open')).toBe(false);
    expect(hamburger.getAttribute('aria-expanded')).toBe('false');
  });
});
