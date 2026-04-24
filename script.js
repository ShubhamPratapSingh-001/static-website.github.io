// ===========================
// COUNTER
// ===========================

let count = 0;

function changeCount(value) {
  count += value;
  document.getElementById('countDisplay').textContent = count;
}

function resetCount() {
  count = 0;
  document.getElementById('countDisplay').textContent = 0;
}

// ===========================
// CONTACT FORM
// ===========================

function submitForm() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Show success message
  const msg = document.getElementById('form-message');
  msg.style.display = 'block';

  // Clear the form fields
  document.getElementById('name').value    = '';
  document.getElementById('email').value   = '';
  document.getElementById('message').value = '';

  // Hide success message after 4 seconds
  setTimeout(() => {
    msg.style.display = 'none';
  }, 4000);
}

// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===========================
// HIGHLIGHT ACTIVE NAV LINK
// ===========================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', function() {
  let currentSection = '';

  sections.forEach(function(section) {
    const sectionTop = section.offsetTop - 80;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(function(link) {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + currentSection) {
      link.style.color = '#e94560';
    }
  });
});
