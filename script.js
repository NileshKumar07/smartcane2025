const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !open);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

// Replace this value with the published Google Forms responder URL.
const FEEDBACK_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScxF3Kk4utLX_344nz4Mmt_yfrIsFSkPtfbrsuxjYp_AkvD6Q/viewform';
const feedbackLink = document.getElementById('feedback-form-link');
if (feedbackLink) {
  feedbackLink.addEventListener('click', (event) => {
    if (!FEEDBACK_FORM_URL.startsWith('https://')) {
      event.preventDefault();
      alert('The feedback form link has not been added yet. Add your Google Forms link in script.js.');
      return;
    }
    feedbackLink.href = FEEDBACK_FORM_URL;
    feedbackLink.target = '_blank';
    feedbackLink.rel = 'noopener noreferrer';
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
