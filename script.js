// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form (demo only)
const form = document.querySelector('.contact-form');
const statusEl = document.querySelector('.form-status');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.message) {
      statusEl.textContent = 'Please fill in all fields.';
      return;
    }
    // Demo feedback
    statusEl.textContent = 'Thanks, your message has been noted locally (no server connected).';
    form.reset();
  });
}