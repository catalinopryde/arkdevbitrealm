/* ========================================
   arkdevbitrealm.com - Contact Form
   ======================================== */

(function() {
  'use strict';

  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get button + show loading state
    const submit = form.querySelector('button[type="submit"]');
    const originalText = submit.textContent;
    submit.disabled = true;
    submit.textContent = 'Sending...';

    // Gather fields
    const data = new FormData(form);
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      company: data.get('company') || '',
      subject: data.get('subject') || '',
      message: data.get('message')
    };

    // Validate
    if (!payload.name || !payload.email || !payload.message) {
      window.showToast('Please fill in all required fields.', 'error');
      submit.disabled = false;
      submit.textContent = originalText;
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      window.showToast('Please enter a valid email address.', 'error');
      submit.disabled = false;
      submit.textContent = originalText;
      return;
    }

    // Simulate async send
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      window.showToast('Message transmitted successfully. We will reply within 48 hours.', 'success');
      form.reset();
    } catch (err) {
      window.showToast('Something went wrong. Please try again.', 'error');
    } finally {
      submit.disabled = false;
      submit.textContent = originalText;
    }
  });

  // Real-time validation feedback
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => {
      if (field.required && !field.value.trim()) {
        field.style.borderColor = 'var(--accent-pink)';
      } else {
        field.style.borderColor = '';
      }
    });
    field.addEventListener('input', () => {
      field.style.borderColor = '';
    });
  });
})();
