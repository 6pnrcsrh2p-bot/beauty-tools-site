/* ============================================================
   Product Filter Module with URL State Persistence
   ============================================================ */

/**
 * Initialize product filtering with URL state persistence
 */
export function initProductFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('[data-category]');

  if (!filterBtns.length || !productCards.length) return;

  // Get filter from URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const savedFilter = urlParams.get('category') || 'all';

  // Restore filter state from URL
  const savedBtn = document.querySelector(`[data-filter="${savedFilter}"]`);
  if (savedBtn) {
    filterBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    savedBtn.classList.add('active');
    savedBtn.setAttribute('aria-pressed', 'true');
    applyFilter(savedFilter);
  }

  // Attach filter handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-pressed', 'true');
      const filter = this.dataset.filter;

      // Save filter to URL
      const url = new URL(window.location);
      url.searchParams.set('category', filter);
      window.history.replaceState(null, '', url);

      applyFilter(filter);
    });
  });

  /**
   * Apply filter to product cards
   * @param {string} filter - Filter value
   */
  function applyFilter(filter) {
    productCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }
}
