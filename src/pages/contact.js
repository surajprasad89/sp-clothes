import { trackEvent } from '../utils/analytics.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      trackEvent('Contact', 'Submit', 'Contact Form');
      alert('Thank you for reaching out! We will get back to you shortly.');
      form.reset();
    });
  }
});
