document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#mainNav a').forEach((a) => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    const recipient = (window.DMC_CONFIG && window.DMC_CONFIG.contactEmail) || '';
    const data = new FormData(form);
    if (!recipient) {
      const node = document.getElementById('formStatus');
      if (node) node.textContent = 'The DMC contact address has not yet been configured. Please use the member access page or configure contactEmail in assets/js/config.js.';
      return;
    }
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    location.href = `mailto:${recipient}?subject=${encodeURIComponent(data.get('subject'))}&body=${body}`;
  });
});