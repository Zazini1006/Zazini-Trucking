/* ===========================
   ZAZINI TRUCKING - script.js
   =========================== */

/* --- Hamburger Mobile Menu --- */
var hamburger = document.querySelector('.hamburger');
var mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', function () {
    mobileNav.classList.toggle('open');
  });
}

/* --- Back to Top Button --- */
var backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- Fleet Filter Buttons --- */
var filterBtns = document.querySelectorAll('.filter-btn');
var fleetItems = document.querySelectorAll('.fleet-item[data-category]');

if (filterBtns.length > 0) {
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Remove active from all buttons
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      var selected = btn.getAttribute('data-filter');

      fleetItems.forEach(function (item) {
        if (selected === 'all' || item.getAttribute('data-category') === selected) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* --- Contact Form Validation --- */
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var valid = true;

    // Clear old errors
    var errors = contactForm.querySelectorAll('.field-error');
    errors.forEach(function (el) { el.textContent = ''; });

    var inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(function (el) { el.classList.remove('error'); });

    // Validate Name
    var name = document.getElementById('name');
    if (!name || name.value.trim().length < 2) {
      document.getElementById('nameError').textContent = 'Please enter your full name.';
      name.classList.add('error');
      valid = false;
    }

    // Validate Email
    var email = document.getElementById('email');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email.value.trim())) {
      document.getElementById('emailError').textContent = 'Please enter a valid email address.';
      email.classList.add('error');
      valid = false;
    }

    // Validate Phone (optional, only if filled in)
    var phone = document.getElementById('phone');
    if (phone && phone.value.trim() !== '') {
      var phonePattern = /^[0-9\s\+\-]{7,15}$/;
      if (!phonePattern.test(phone.value.trim())) {
        document.getElementById('phoneError').textContent = 'Please enter a valid phone number.';
        phone.classList.add('error');
        valid = false;
      }
    }

    // Validate Service
    var service = document.getElementById('service');
    if (!service || service.value === '') {
      document.getElementById('serviceError').textContent = 'Please select a service.';
      service.classList.add('error');
      valid = false;
    }

    // Validate Message
    var message = document.getElementById('message');
    if (!message || message.value.trim().length < 10) {
      document.getElementById('messageError').textContent = 'Please enter a message (at least 10 characters).';
      message.classList.add('error');
      valid = false;
    }

    // If all valid, show success
    if (valid) {
      contactForm.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
    }
  });
}
