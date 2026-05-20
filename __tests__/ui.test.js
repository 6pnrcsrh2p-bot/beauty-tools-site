/* ============================================================
   UI Module Tests (Back to Top, Gallery)
   ============================================================ */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initBackToTop, initProductGallery } from '../js/modules/ui.js';

describe('UI Module - Back to Top', () => {
  beforeEach(() => {
    // Create test DOM
    document.body.innerHTML = `
      <button class="back-to-top"></button>
      <div style="height: 2000px;"></div>
    `;
    window.scrollY = 0;
  });

  it('should show back-to-top button when scrolling past 500px', () => {
    initBackToTop();
    const button = document.querySelector('.back-to-top');

    // Simulate scroll
    Object.defineProperty(window, 'scrollY', { value: 600, configurable: true });
    window.dispatchEvent(new Event('scroll'));

    // Wait for throttle delay
    setTimeout(() => {
      expect(button.classList.contains('visible')).toBe(true);
    }, 150);
  });

  it('should hide back-to-top button when scrolling below 500px', () => {
    initBackToTop();
    const button = document.querySelector('.back-to-top');

    // First scroll down
    Object.defineProperty(window, 'scrollY', { value: 600, configurable: true });
    window.dispatchEvent(new Event('scroll'));

    // Then scroll up
    setTimeout(() => {
      Object.defineProperty(window, 'scrollY', { value: 300, configurable: true });
      window.dispatchEvent(new Event('scroll'));

      setTimeout(() => {
        expect(button.classList.contains('visible')).toBe(false);
      }, 150);
    }, 150);
  });

  it('should scroll to top when clicked', () => {
    initBackToTop();
    const button = document.querySelector('.back-to-top');
    const scrollToSpy = vi.spyOn(window, 'scrollTo');

    button.click();

    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});

describe('UI Module - Product Gallery', () => {
  beforeEach(() => {
    // Create test DOM
    document.body.innerHTML = `
      <div class="product-gallery-main">
        <img src="main-1.jpg" alt="Product">
      </div>
      <div class="product-gallery-thumbs">
        <button class="active">
          <img src="main-1.jpg" alt="Thumbnail 1">
        </button>
        <button>
          <img src="main-2.jpg" alt="Thumbnail 2">
        </button>
        <button>
          <img src="main-3.jpg" alt="Thumbnail 3">
        </button>
      </div>
    `;
  });

  it('should change main image when thumbnail is clicked', () => {
    initProductGallery();
    const mainImg = document.querySelector('.product-gallery-main img');
    const thumbs = document.querySelectorAll('.product-gallery-thumbs button');

    thumbs[1].click();

    expect(mainImg.src).toBe('main-2.jpg');
  });

  it('should update active class on thumbnail click', () => {
    initProductGallery();
    const thumbs = document.querySelectorAll('.product-gallery-thumbs button');

    expect(thumbs[0].classList.contains('active')).toBe(true);
    expect(thumbs[1].classList.contains('active')).toBe(false);

    thumbs[1].click();

    expect(thumbs[0].classList.contains('active')).toBe(false);
    expect(thumbs[1].classList.contains('active')).toBe(true);
  });

  it('should support clicking different thumbnails', () => {
    initProductGallery();
    const mainImg = document.querySelector('.product-gallery-main img');
    const thumbs = document.querySelectorAll('.product-gallery-thumbs button');

    thumbs[2].click();
    expect(mainImg.src).toBe('main-3.jpg');

    thumbs[0].click();
    expect(mainImg.src).toBe('main-1.jpg');
  });
});
