const navMenu = document.getElementById('nav-menu');
const menuButton = document.querySelector('.hamburger');

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setMenuOpen(isOpen) {
  navMenu.classList.toggle('open', isOpen);
  menuButton.classList.toggle('active', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

navMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

document.getElementById('send-message').addEventListener('click', () => {
  const name = document.getElementById('contact-name');
  const email = document.getElementById('contact-email');
  const message = document.getElementById('contact-message');
  const feedback = document.getElementById('contact-feedback');

  if (!name.value.trim() || !email.validity.valid || !email.value.trim() || !message.value.trim()) {
    feedback.textContent = 'Please enter your name, a valid email, and a message.';
    return;
  }

  feedback.textContent = 'The contact form is not connected yet. Please use the LinkedIn link below to get in touch.';
});
