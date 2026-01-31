/**
 * Home: fetch hero images, build carousel, run rotation
 */

(function () {
  var carousel = document.getElementById('hero-carousel');
  var container = carousel ? carousel.querySelector('.hero-slides') : null;
  var placeholder = carousel ? carousel.querySelector('.hero-placeholder') : null;
  var overlay = carousel ? carousel.querySelector('.hero-overlay') : null;

  if (!carousel || !container) return;

  var current = 0;
  var slides = [];
  var interval;

  function showSlide(index) {
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === index);
    });
    current = index;
  }

  function next() {
    if (slides.length === 0) return;
    showSlide((current + 1) % slides.length);
  }

  function startRotation() {
    if (interval) clearInterval(interval);
    interval = setInterval(next, 5000);
  }

  function buildSlides(results) {
    if (!results || results.length === 0) return;
    container.innerHTML = '';
    results.forEach(function (photo) {
      var slide = document.createElement('div');
      slide.className = 'hero-slide';
      var img = document.createElement('img');
      img.src = photo.urls && photo.urls.regular ? photo.urls.regular : photo.url;
      img.alt = photo.alt_description || 'Interior design';
      img.loading = 'lazy';
      slide.appendChild(img);
      container.appendChild(slide);
      slides.push(slide);
    });
    if (placeholder) placeholder.classList.add('hidden');
    showSlide(0);
    startRotation();
  }

  if (typeof getHeroCarouselImages === 'undefined') {
    if (placeholder) placeholder.textContent = 'Enable the server to load images.';
    return;
  }

  getHeroCarouselImages(5)
    .then(buildSlides)
    .catch(function () {
      if (placeholder) placeholder.textContent = 'Could not load images.';
    });
})();
