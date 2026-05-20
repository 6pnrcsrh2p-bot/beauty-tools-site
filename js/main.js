/* ============================================================
   BLANC BEAUTY TOOLS — Main Entry Point
   Modularized JavaScript with ES6 imports
   ============================================================ */

// Import modules
import { initMobileNav } from './modules/nav.js';
import { initProductFilter } from './modules/product-filter.js';
import { initBackToTop, initProductGallery } from './modules/ui.js';
import { initContactForm } from './modules/form.js';

/**
 * Initialize all application features
 */
function initializeApp() {
  // Navigation
  initMobileNav();

  // Product Features
  initProductFilter();
  initProductGallery();

  // UI Effects
  initBackToTop();

  // Forms
  initContactForm();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
