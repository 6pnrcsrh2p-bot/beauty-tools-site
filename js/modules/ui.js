/* ============================================================
   UI Effects Module (Back to Top, Sticky Header, etc.)
   ============================================================ */

/**
 * Throttle utility function
 * @param {Function} fn - Function to throttle
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(fn, delay) {
  let timeout;
  return function(...args) {
    if (!timeout) {
      fn(...args);
      timeout = setTimeout(() => timeout = null, delay);
    }
  };
}

/**
 * Initialize back to top button
 */
export function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  const scrollHandler = throttle(() => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, 100);

  window.addEventListener('scroll', scrollHandler);
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * Initialize product gallery
 */
export function initProductGallery() {
  const mainImg = document.querySelector('.product-gallery-main img');
  const thumbBtns = document.querySelectorAll('.product-gallery-thumbs button');

  if (!mainImg || !thumbBtns.length) return;

  thumbBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      thumbBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      mainImg.src = this.querySelector('img').src;
    });
  });
}

/**
 * Export throttle for use in other modules
 */
export { throttle };
