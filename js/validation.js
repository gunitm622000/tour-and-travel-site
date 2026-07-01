/* ==========================================================================
   Client-side validation for the Contact and Booking forms
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initFormValidation('#contact-form');
  initFormValidation('#booking-form');
});

function initFormValidation(selector) {
  var form = document.querySelector(selector);
  if (!form) return;

  var successBox = form.querySelector('.form-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var isValid = true;
    var fields = form.querySelectorAll('[data-validate]');

    fields.forEach(function (field) {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      form.reset();
      fields.forEach(function (field) {
        field.closest('.form-group').classList.remove('has-error');
      });
      if (successBox) {
        successBox.classList.add('visible');
        setTimeout(function () {
          successBox.classList.remove('visible');
        }, 5000);
      }
    }
  });

  form.querySelectorAll('[data-validate]').forEach(function (field) {
    field.addEventListener('input', function () {
      validateField(field);
    });
    field.addEventListener('blur', function () {
      validateField(field);
    });
  });
}

function validateField(field) {
  var rule = field.getAttribute('data-validate');
  var group = field.closest('.form-group');
  var value = field.value.trim();
  var valid = true;

  if (rule.indexOf('required') !== -1 && value === '') {
    valid = false;
  }

  if (valid && rule.indexOf('email') !== -1 && value !== '') {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    valid = emailPattern.test(value);
  }

  if (valid && rule.indexOf('phone') !== -1 && value !== '') {
    var phonePattern = /^[0-9+\-\s()]{7,16}$/;
    valid = phonePattern.test(value);
  }

  if (valid && rule.indexOf('minlen') !== -1 && value !== '') {
    var minLen = parseInt(field.getAttribute('data-minlen') || '0', 10);
    valid = value.length >= minLen;
  }

  if (valid && field.tagName === 'SELECT' && rule.indexOf('required') !== -1) {
    valid = value !== '';
  }

  group.classList.toggle('has-error', !valid);
  return valid;
}
