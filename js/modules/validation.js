/* ============================================================
   Form Validation Utilities
   ============================================================ */

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate a single form field
 * @param {HTMLElement} field - Form field element
 * @returns {boolean} Is field valid
 */
export function validateField(field) {
  if (!field) return true;
  
  const value = field.value.trim();
  const isRequired = field.hasAttribute('required');
  const isEmail = field.type === 'email';
  
  let isValid = true;
  
  if (isRequired && !value) {
    isValid = false;
  } else if (isEmail && value && !emailRegex.test(value)) {
    isValid = false;
  }
  
  // Update visual feedback
  field.classList.toggle('is-invalid', !isValid && (isRequired || value));
  field.classList.toggle('is-valid', isValid && value);
  
  return isValid;
}

/**
 * Validate entire form
 * @param {HTMLFormElement} form - Form element
 * @returns {boolean} Is entire form valid
 */
export function validateForm(form) {
  if (!form) return false;
  
  const fields = form.querySelectorAll('input[required], select[required], textarea[required], input[type="email"]');
  let isFormValid = true;
  
  fields.forEach(field => {
    const fieldValid = validateField(field);
    if (!fieldValid) {
      isFormValid = false;
    }
  });
  
  return isFormValid;
}

/**
 * Initialize real-time validation on form fields
 * @param {HTMLFormElement} form - Form element
 */
export function initializeFormValidation(form) {
  if (!form) return;
  
  const fields = form.querySelectorAll('input, select, textarea');
  
  fields.forEach(field => {
    // Validate on blur
    field.addEventListener('blur', () => validateField(field));
    
    // Validate on change
    field.addEventListener('change', () => validateField(field));
    
    // Real-time validation for email
    if (field.type === 'email') {
      field.addEventListener('input', () => validateField(field));
    }
  });
}

/**
 * Clear all validation states
 * @param {HTMLFormElement} form - Form element
 */
export function clearValidationStates(form) {
  if (!form) return;
  
  const fields = form.querySelectorAll('input, select, textarea');
  fields.forEach(field => {
    field.classList.remove('is-invalid', 'is-valid');
  });
}
