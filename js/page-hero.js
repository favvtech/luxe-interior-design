/**
 * Single hero image for Services, About, FAQs, Portfolio. Uses ?type= for Services/Portfolio.
 */
(function () {
  var hero = document.querySelector('.page-hero');
  if (!hero) return;
  var placeholder = hero.querySelector('.page-hero-placeholder');
  var img = hero.querySelector('img');
  var subtitleEl = hero.querySelector('.page-hero-subtitle');
  if (!placeholder) return;

  function getTypeFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var type = (params.get('type') || '').toLowerCase();
    if (type === 'residential' || type === 'commercial' || type === 'hospitality') return type;
    return 'residential';
  }
  function typeToLabel(type) {
    return type.charAt(0).toUpperCase() + type.slice(1) + ' interior design';
  }
  var isTypePage = subtitleEl !== null;
  var query = 'luxury interior design';
  var subtitleText = '';
  if (isTypePage) {
    var type = getTypeFromUrl();
    var typeHeroQueries = {
      residential: 'luxury residential home interior design',
      commercial: 'modern office interior design workplace',
      hospitality: 'boutique hotel interior luxury restaurant'
    };
    query = typeHeroQueries[type] || 'luxury interior design';
    subtitleText = typeToLabel(type);
  }

  if (typeof getSingleHeroImage === 'undefined') {
    placeholder.textContent = 'Add your Unsplash key in js/config.js to load images.';
    return;
  }
  getSingleHeroImage(query)
    .then(function (photo) {
      if (photo && photo.urls && photo.urls.regular && img) {
        img.src = photo.urls.regular;
        img.alt = photo.alt_description || query;
        img.loading = 'lazy';
        img.classList.remove('hidden');
        img.style.display = 'block';
      }
      if (subtitleEl && subtitleText) {
        subtitleEl.textContent = subtitleText;
        subtitleEl.style.display = '';
      }
      placeholder.classList.add('hidden');
    })
    .catch(function () {
      placeholder.textContent = 'Could not load image.';
    });
})();
