/* ============================================================
   BLANC BEAUTY TOOLS — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* --- Mobile Nav --- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
    mobileNavClose && mobileNavClose.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNavLinks.forEach(link => link.addEventListener('click', () => mobileNav.classList.remove('open')));
  }

  /* --- Back to Top --- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --- Product Filters (products.html) --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('[data-category]');

  if (filterBtns.length && productCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;

        productCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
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

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideFormError();
      submitWeb3Forms(this);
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

  /* --- Sticky Header Shadow --- */
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 1px 3px rgba(0,0,0,0.06)'
        : 'none';
    });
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
