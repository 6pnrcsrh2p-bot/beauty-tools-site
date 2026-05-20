/* ============================================================
   Validation Module Tests
   ============================================================ */

import { describe, it, expect, beforeEach } from 'vitest';
import { validateField, validateForm, initializeFormValidation, clearValidationStates } from '../js/modules/validation.js';

describe('Validation Module', () => {
  let form;
  let nameInput;
  let emailInput;

  beforeEach(() => {
    // Create a test form
    document.body.innerHTML = `
      <form id="test-form">
        <input type="text" id="name" name="name" required>
        <input type="email" id="email" name="email" required>
        <textarea id="message" name="message" required></textarea>
      </form>
    `;

    form = document.getElementById('test-form');
    nameInput = document.getElementById('name');
    emailInput = document.getElementById('email');
  });

  describe('validateField', () => {
    it('should mark field as invalid when required field is empty', () => {
      nameInput.value = '';
      validateField(nameInput);
      expect(nameInput.classList.contains('is-invalid')).toBe(true);
    });

    it('should mark field as valid when required field has value', () => {
      nameInput.value = 'John Doe';
      validateField(nameInput);
      expect(nameInput.classList.contains('is-valid')).toBe(true);
      expect(nameInput.classList.contains('is-invalid')).toBe(false);
    });

    it('should mark email field as invalid with incorrect email', () => {
      emailInput.value = 'invalid-email';
      validateField(emailInput);
      expect(emailInput.classList.contains('is-invalid')).toBe(true);
    });

    it('should mark email field as valid with correct email', () => {
      emailInput.value = 'test@example.com';
      validateField(emailInput);
      expect(emailInput.classList.contains('is-valid')).toBe(true);
    });

    it('should accept multiple email formats', () => {
      const validEmails = [
        'user@domain.com',
        'first.last@domain.co.uk',
        'user+tag@domain.org'
      ];

      validEmails.forEach(email => {
        emailInput.value = email;
        validateField(emailInput);
        expect(emailInput.classList.contains('is-valid')).toBe(true);
      });
    });
  });

  describe('validateForm', () => {
    it('should return false when required fields are empty', () => {
      const result = validateForm(form);
      expect(result).toBe(false);
    });

    it('should return true when all required fields are filled', () => {
      nameInput.value = 'John Doe';
      emailInput.value = 'john@example.com';
      const messageInput = document.getElementById('message');
      messageInput.value = 'Test message';

      const result = validateForm(form);
      expect(result).toBe(true);
    });

    it('should return false when email is invalid', () => {
      nameInput.value = 'John Doe';
      emailInput.value = 'invalid-email';
      const messageInput = document.getElementById('message');
      messageInput.value = 'Test message';

      const result = validateForm(form);
      expect(result).toBe(false);
    });
  });

  describe('clearValidationStates', () => {
    it('should remove validation classes from all fields', () => {
      nameInput.classList.add('is-valid');
      emailInput.classList.add('is-invalid');
      
      clearValidationStates(form);
      
      expect(nameInput.classList.contains('is-valid')).toBe(false);
      expect(emailInput.classList.contains('is-invalid')).toBe(false);
    });
  });

  describe('initializeFormValidation', () => {
    it('should add event listeners to form fields', () => {
      initializeFormValidation(form);
      
      // Simulate blur event
      nameInput.value = '';
      nameInput.dispatchEvent(new Event('blur'));
      expect(nameInput.classList.contains('is-invalid')).toBe(true);
    });
  });
});
