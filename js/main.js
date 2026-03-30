// =============================================
//  main.js — Gourav Sharma Portfolio
//  PURPOSE: Interactivity & Contact Form
// =============================================


// ── SKILL BARS ANIMATION ──
// Animates the progress bars when user scrolls to Skills section

const barFills = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.w;
    }
  });
}, { threshold: 0.3 });

barFills.forEach(function(bar) {
  barObserver.observe(bar);
});


// ── SMOOTH SCROLLING ──
// Smooth scroll when clicking nav links

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// ── SCROLL REVEAL ──
// Fade-in cards when they enter the viewport

const revealEls = document.querySelectorAll(
  '.skill-group, .project-card, .contact-wrap'
);

const revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(function(el) {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});


// ── CONTACT FORM ──
// Sends email to gouravsharma8591@gmail.com via mailto link

function sendMessage() {
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();

  const successMsg = document.getElementById('success-msg');
  const errorMsg   = document.getElementById('error-msg');

  // Hide previous messages
  successMsg.style.display = 'none';
  errorMsg.style.display   = 'none';

  // Validate all fields
  if (!name || !email || !subject || !message) {
    errorMsg.style.display = 'block';
    return;
  }

  // Build mailto link — opens user's email app
  // directed to Gourav's email
  const mailSubject = encodeURIComponent(subject + ' — from ' + name);
  const mailBody    = encodeURIComponent(
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n\n' +
    'Message:\n' + message
  );

  const mailtoLink =
    'mailto:gouravsharma8591@gmail.com' +
    '?subject=' + mailSubject +
    '&body='    + mailBody;

  // Open email client
  window.location.href = mailtoLink;

  // Show success message
  successMsg.style.display = 'block';

  // Clear form
  document.getElementById('name').value    = '';
  document.getElementById('email').value   = '';
  document.getElementById('subject').value = '';
  document.getElementById('message').value = '';

  // Auto hide success message after 5 seconds
  setTimeout(function() {
    successMsg.style.display = 'none';
  }, 5000);
}
