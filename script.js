
// ========================================
// 1. SMOOTH SCROLLING
// ========================================

document.querySelectorAll('.nav-links a, .btn[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    const href = this.getAttribute('href');

    if (!href || !href.startsWith('#') || href === '#') return;

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

  });

});


// ========================================
// 2. MOBILE NAVIGATION MENU
// ========================================

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

  menuToggle.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);

    menuToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';

  });

  // Close menu after selecting a link

  navLinks.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      navLinks.classList.remove('active');

      menuToggle.setAttribute('aria-expanded', 'false');

      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

  });

  // Close menu when clicking outside

  document.addEventListener('click', event => {

    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {

      navLinks.classList.remove('active');

      menuToggle.setAttribute('aria-expanded', 'false');

      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

  });

  // Close menu using Escape key

  document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

      navLinks.classList.remove('active');

      menuToggle.setAttribute('aria-expanded', 'false');

      menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

  });

}


// ========================================
// 3. SCROLL ANIMATIONS
// ========================================

const animatedElements = document.querySelectorAll(
  '.section, .skill-card, .project-card, .timeline-item, .achievement-card'
);

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  }, {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  });

  animatedElements.forEach(element => {

    element.classList.add('fade-in');

    observer.observe(element);

  });

} else {

  animatedElements.forEach(element => {
    element.classList.add('visible');
  });

}


// ========================================
// 4. NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector('.navbar');

function updateNavbar() {

  if (navbar) {

    navbar.classList.toggle('scrolled', window.scrollY > 50);

  }

}

window.addEventListener('scroll', updateNavbar);

updateNavbar();


// ========================================
// 5. AUTOMATIC FOOTER YEAR
// ========================================

const footer = document.querySelector('footer p');

if (footer) {

  footer.innerHTML = `© ${new Date().getFullYear()} Soniya Shaik. Built with passion and code.
  <i class="fa-solid fa-heart"></i>`;

}
