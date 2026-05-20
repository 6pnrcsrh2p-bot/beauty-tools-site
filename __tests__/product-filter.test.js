/* ============================================================
   Product Filter Module Tests
   ============================================================ */

import { describe, it, expect, beforeEach } from 'vitest';
import { initProductFilter } from '../js/modules/product-filter.js';

describe('Product Filter Module', () => {
  beforeEach(() => {
    // Create test DOM
    document.body.innerHTML = `
      <div class="filter-bar" role="group" aria-label="Filter products">
        <button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>
        <button class="filter-btn" data-filter="brushes" aria-pressed="false">Brushes</button>
        <button class="filter-btn" data-filter="sponges" aria-pressed="false">Sponges</button>
      </div>
      <div class="products-grid">
        <div class="product-card" data-category="brushes">Brush 1</div>
        <div class="product-card" data-category="brushes">Brush 2</div>
        <div class="product-card" data-category="sponges">Sponge 1</div>
      </div>
    `;

    // Reset URL
    window.history.replaceState({}, '', '/');
  });

  it('should initialize filter buttons', () => {
    initProductFilter();
    const filterBtns = document.querySelectorAll('.filter-btn');
    expect(filterBtns.length).toBe(3);
  });

  it('should show all products when "all" filter is active', () => {
    initProductFilter();
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
      expect(product.style.display).not.toBe('none');
    });
  });

  it('should filter products by category', () => {
    initProductFilter();
    const brushesBtn = document.querySelector('[data-filter="brushes"]');
    brushesBtn.click();

    const spongeProducts = document.querySelectorAll('[data-category="sponges"]');
    spongeProducts.forEach(product => {
      expect(product.style.display).toBe('none');
    });

    const brushProducts = document.querySelectorAll('[data-category="brushes"]');
    brushProducts.forEach(product => {
      expect(product.style.display).not.toBe('none');
    });
  });

  it('should update aria-pressed attribute when filter changes', () => {
    initProductFilter();
    const allBtn = document.querySelector('[data-filter="all"]');
    const brushesBtn = document.querySelector('[data-filter="brushes"]');

    expect(allBtn.getAttribute('aria-pressed')).toBe('true');
    expect(brushesBtn.getAttribute('aria-pressed')).toBe('false');

    brushesBtn.click();

    expect(allBtn.getAttribute('aria-pressed')).toBe('false');
    expect(brushesBtn.getAttribute('aria-pressed')).toBe('true');
  });

  it('should save filter to URL', () => {
    initProductFilter();
    const brushesBtn = document.querySelector('[data-filter="brushes"]');
    brushesBtn.click();

    const url = new URL(window.location);
    expect(url.searchParams.get('category')).toBe('brushes');
  });

  it('should restore filter from URL on page load', () => {
    // Set URL parameter
    window.history.replaceState({}, '', '/?category=sponges');

    initProductFilter();

    const spongesBtn = document.querySelector('[data-filter="sponges"]');
    expect(spongesBtn.classList.contains('active')).toBe(true);
    expect(spongesBtn.getAttribute('aria-pressed')).toBe('true');
  });
});
