/* ============================================================
   BLANC BEAUTY TOOLS — Main JavaScript
   Enhanced with: Throttling, URL State, Form Validation
   ============================================================ */

/* --- Utility: Throttle function --- */
function throttle(fn, delay) {
  let timeout;
  return function(...args) {
    if (!timeout) {
      fn(...args);
      timeout = setTimeout(() => timeout = null, delay);
    }
  };
}

document.addEventListener('DOMContentLoaded', function () {

  /* --- Mobile Nav --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
    });
    mobileNavClose && mobileNavClose.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
    mobileNavLinks.forEach(link => link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }));
  }

  /* --- Back to Top (Throttled) --- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    const scrollHandler = throttle(() => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }, 100);
    
    window.addEventListener('scroll', scrollHandler);
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --- Product Filters (products.html) with URL State --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('[data-category]');

  if (filterBtns.length && productCards.length) {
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

  /* --- Product Gallery (product-detail.html) --- */
  const mainImg = document.querySelector('.product-gallery-main img');
  const thumbBtns = document.querySelectorAll('.product-gallery-thumbs button');

  if (mainImg && thumbBtns.length) {
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        thumbBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        mainImg.src = this.querySelector('img').src;
      });
    });
  }

  /* --- Contact Form (contact.html) --- */
  const contactForm = document.getElementById('inquiry-form');
  const formSuccess = document.querySelector('.form-success');
  const formError = document.querySelector('.form-error');
  const successCloseButtons = document.querySelectorAll('.form-success-close');
  const formInputs = contactForm ? contactForm.querySelectorAll('input[type="email"], input[required], textarea[required]') : [];

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      
      // Validate form on submit
      if (!validateForm(contactForm)) {
        showFormError('Please fill in all required fields with valid information.');
        return;
      }
      
      hideFormError();
      submitWeb3Forms(this);
    });
    
    // Real-time validation on input
    formInputs.forEach(input => {
      input.addEventListener('change', function() {
        validateField(this);
      });
      input.addEventListener('blur', function() {
        validateField(this);
      });
    });
  }

  successCloseButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (formSuccess) {
        formSuccess.style.display = 'none';
      }
      if (contactForm) {
        contactForm.style.display = '';
        contactForm.reset();
      }
    });
  });

  /* --- Sticky Header Shadow (Throttled) --- */
  const header = document.querySelector('.header');
  if (header) {
    const headerScroll = throttle(() => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 1px 3px rgba(0,0,0,0.06)'
        : 'none';
    }, 100);
    
    window.addEventListener('scroll', headerScroll);
  }

  /* --- Smooth reveal on scroll (simple) --- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }
});

/* --- Form Validation Functions --- */

function validateField(field) {
  const value = field.value.trim();
  const isValid = validateFieldValue(field, value);
  
  field.classList.toggle('is-invalid', !isValid);
  field.classList.toggle('is-valid', isValid && value.length > 0);
}

function validateFieldValue(field, value) {
  if (field.hasAttribute('required') && !value) {
    return false;
  }
  
  if (field.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }
  
  return true;
}

function validateForm(form) {
  const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
  let isValid = true;
  
  inputs.forEach(input => {
    if (!validateFieldValue(input, input.value.trim())) {
      isValid = false;
      input.classList.add('is-invalid');
    } else {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
    }
  });
  
  return isValid;
}

/* --- Form Submit Helpers --- */

function submitFormSubmit(form) {
  // Uses formsubmit.co — replace YOUR_EMAIL in form action
  form.submit();
}

function submitWeb3Forms(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  const accessKey = form.querySelector('input[name="access_key"]')?.value;
  if (!accessKey) {
    showFormError('表单配置错误：缺少 Web3Forms access key。请联系管理员。');
    return;
  }

  submitButton && (submitButton.disabled = true);
  const originalButtonText = submitButton ? submitButton.textContent : '';
  submitButton && (submitButton.textContent = 'Sending...');

  const data = new FormData(form);
  data.set('access_key', accessKey);

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    body: data
  })
    .then(res => res.json())
    .then(result => {
      if (result.success) {
        showFormSuccess();
      } else {
        showFormError('提交失败，请直接发送邮件到 hello@blancbeauty.com。');
      }
    })
    .catch(() => {
      showFormError('网络错误，请稍后重试或直接发送邮件到 hello@blancbeauty.com。');
    })
    .finally(() => {
      submitButton && (submitButton.disabled = false);
      submitButton && (submitButton.textContent = originalButtonText);
    });
}

function showFormSuccess() {
  const form = document.getElementById('inquiry-form');
  const success = document.querySelector('.form-success');
  if (form) form.style.display = 'none';
  if (success) success.style.display = 'flex';
}

function showFormError(message) {
  const error = document.querySelector('.form-error');
  if (!error) return;
  error.textContent = message;
  error.style.display = 'block';
}

function hideFormError() {
  const error = document.querySelector('.form-error');
  if (!error) return;
  error.style.display = 'none';
  error.textContent = '';
}
