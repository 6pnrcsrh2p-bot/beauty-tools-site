/* ============================================================
   Contact Form Module (Web3Forms Integration)
   ============================================================ */

import { validateForm, initializeFormValidation, clearValidationStates } from './validation.js';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Initialize contact form
 */
export function initContactForm() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  // Initialize real-time validation
  initializeFormValidation(form);

  // Handle form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate form before submission
    if (!validateForm(form)) {
      showFormError('Please fill in all required fields correctly.');
      return;
    }

    // Submit form via Web3Forms
    try {
      const formData = new FormData(form);
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        showFormSuccess();
        form.reset();
        clearValidationStates(form);
      } else {
        showFormError('Failed to send inquiry. Please try again.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showFormError('An error occurred. Please try again later.');
    }
  });
}

/**
 * Show form success message
 */
function showFormSuccess() {
  const successDiv = document.querySelector('.form-success');
  const errorDiv = document.querySelector('.form-error');

  if (errorDiv) {
    errorDiv.style.display = 'none';
    errorDiv.innerHTML = '';
  }

  if (successDiv) {
    successDiv.style.display = 'flex';
  }

  // Close success message
  const closeBtn = document.querySelector('.form-success-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (successDiv) {
        successDiv.style.display = 'none';
      }
    });
  }
}

/**
 * Show form error message
 * @param {string} message - Error message
 */
function showFormError(message) {
  const errorDiv = document.querySelector('.form-error');
  if (errorDiv) {
    errorDiv.innerHTML = message;
    errorDiv.style.display = 'block';
  }
}
