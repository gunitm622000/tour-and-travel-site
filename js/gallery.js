/* ==========================================================================
   Gallery filtering + lightbox
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  initGalleryFilters();
  initLightbox();
});

function initGalleryFilters() {
  var buttons = document.querySelectorAll('.gallery-filters button');
  var items = document.querySelectorAll('.gallery-item');
  if (!buttons.length || !items.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      items.forEach(function (item) {
        var category = item.getAttribute('data-category');
        var show = filter === 'all' || filter === category;
        item.style.display = show ? '' : 'none';
      });
    });
  });
}

function initLightbox() {
  var items = document.querySelectorAll('.gallery-item img');
  var lightbox = document.querySelector('.lightbox');
  if (!items.length || !lightbox) return;

  var lightboxImg = lightbox.querySelector('img');
  var closeBtn = lightbox.querySelector('.lightbox-close');
  var prevBtn = lightbox.querySelector('.lightbox-prev');
  var nextBtn = lightbox.querySelector('.lightbox-next');
  var images = Array.prototype.map.call(items, function (img) {
    return img.getAttribute('src');
  });
  var current = 0;

  function open(index) {
    current = index;
    lightboxImg.setAttribute('src', images[current]);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function show(delta) {
    current = (current + delta + images.length) % images.length;
    lightboxImg.setAttribute('src', images[current]);
  }

  items.forEach(function (img, index) {
    img.addEventListener('click', function () {
      open(index);
    });
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', function () { show(-1); });
  nextBtn.addEventListener('click', function () { show(1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(-1);
    if (e.key === 'ArrowRight') show(1);
  });
}
