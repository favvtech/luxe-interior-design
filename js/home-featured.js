/**
 * Home: load featured work images from Unsplash
 */

(function () {
  var container = document.getElementById('featured-work-grid');
  if (!container) return;

  if (typeof getImages === 'undefined') {
    container.innerHTML = '<div class="featured-placeholder featured-placeholder-span">Enable config.js with your Unsplash key to show images.</div>';
    return;
  }

  getImages('interior design', 4, 1)
    .then(function (data) {
      var results = data.results || [];
      container.innerHTML = '';
      results.forEach(function (photo) {
        var card = document.createElement('div');
        card.className = 'featured-card';
        var link = document.createElement('a');
        link.href = 'portfolio.html';
        var img = document.createElement('img');
        img.src = (photo.urls && photo.urls.regular) ? photo.urls.regular : '';
        img.alt = photo.alt_description || 'Interior design';
        img.loading = 'lazy';
        link.appendChild(img);
        card.appendChild(link);
        container.appendChild(card);
      });
    })
    .catch(function () {
      container.innerHTML = '<div class="featured-placeholder featured-placeholder-span">Could not load images.</div>';
    });
})();
