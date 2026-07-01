/* ==========================================================================
   Hero image slider + testimonial carousel
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initHeroSlider();
  initTestimonialSlider();
});

function initHeroSlider() {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dots button');
  if (!slides.length) return;

  var current = 0;
  var timer = null;

  function show(index) {
    slides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
    current = index;
  }

  function next() {
    show((current + 1) % slides.length);
  }

  function start() {
    timer = setInterval(next, 5500);
  }

  function stop() {
    clearInterval(timer);
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      stop();
      show(i);
      start();
    });
  });

  show(0);
  start();
}

function initTestimonialSlider() {
  var track = document.querySelector('.testimonial-track');
  var slides = document.querySelectorAll('.testimonial-slide');
  var dots = document.querySelectorAll('.testimonial-nav button');
  if (!track || !slides.length) return;

  var current = 0;

  function show(index) {
    track.style.transform = 'translateX(-' + (index * 100) + '%)';
    dots.forEach(function (dot, i) {
      dot.classList.toggle('active', i === index);
    });
    current = index;
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      show(i);
    });
  });

  setInterval(function () {
    show((current + 1) % slides.length);
  }, 6000);

  show(0);
}
