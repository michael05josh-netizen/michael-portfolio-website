// Mobile menu toggle
const burger = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Highlight the active nav link based on current page
(function highlightActive(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// CV download placeholder
const cvBtn = document.getElementById('cvDownloadBtn');
if (cvBtn) {
  cvBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Add your CV PDF to the assets folder and update the href of #cvDownloadBtn to point to it.');
  });
}

// Contact form -> mailto placeholder
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const message = e.target.message.value;
    window.location.href = `mailto:michael05josh@gmail.com?subject=Portfolio contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
  });
}
