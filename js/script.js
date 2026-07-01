/* ==========================================================================
   Global site behaviour: sticky nav, mobile menu, theme toggle,
   scroll-to-top, counters, FAQ accordion, scroll-reveal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initStickyHeader();
  initMobileNav();
  initThemeToggle();
  initScrollTop();
  initCounters();
  initAccordion();
  initScrollReveal();
  initActiveNavLink();
});

/* Sticky header on scroll */
function initStickyHeader() {
  var header = document.querySelector('.site-header');
  if (!header) return;

  function toggle() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  toggle();
  window.addEventListener('scroll', toggle);
}

/* Mobile hamburger menu */
function initMobileNav() {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });
}

/* Dark / light mode toggle, persisted in localStorage */
function initThemeToggle() {
  var btn = document.querySelector('.theme-toggle');
  var root = document.documentElement;
  var stored = localStorage.getItem('wander-theme');

  if (stored === 'dark') {
    root.setAttribute('data-theme', 'dark');
    if (btn) btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  if (!btn) return;

  btn.addEventListener('click', function () {
    var isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      localStorage.setItem('wander-theme', 'light');
      btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('wander-theme', 'dark');
      btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
  });
}

/* Scroll-to-top button */
function initScrollTop() {
  var btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Animated number counters, triggered when in view */
function initCounters() {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) {
    observer.observe(el);
  });
}

function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-count'), 10) || 0;
  var duration = 1500;
  var start = 0;
  var startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var value = Math.floor(progress * (target - start) + start);
    el.textContent = value.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target.toLocaleString() + (el.getAttribute('data-suffix') || '');
    }
  }

  requestAnimationFrame(step);
}

/* FAQ accordion */
function initAccordion() {
  var items = document.querySelectorAll('.accordion-item');
  if (!items.length) return;

  items.forEach(function (item) {
    var header = item.querySelector('.accordion-header');
    var body = item.querySelector('.accordion-body');

    header.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      items.forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.accordion-body').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

/* Scroll reveal animations via IntersectionObserver */
function initScrollReveal() {
  var targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(function (el) {
    observer.observe(el);
  });
}

/* Highlight current page in nav */
function initActiveNavLink() {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === path) {
      link.classList.add('active');
    }
  });
}
