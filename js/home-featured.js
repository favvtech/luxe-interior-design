/**
 * Home: load featured work images from Unsplash
 */

(function () {
  var container = document.getElementById('featured-work-grid');
  if (!container) return;

  var key = window.UNSPLASH_ACCESS_KEY;
  var noKey = !key || !String(key).trim();
  var msg = '<div class="featured-placeholder featured-placeholder-span">Add your Unsplash key in the page meta tag or js/config.js to show images.</div>';

  if (typeof getImages === 'undefined') {
    container.innerHTML = msg;
    return;
  }
  if (noKey) {
    container.innerHTML = msg;
    return;
  }

  getImages('interior design', 4, 1)
    .then(function (data) {
      var results = data.results || [];
      if (!results || results.length === 0) {
        container.innerHTML = '<div class="featured-placeholder featured-placeholder-span">Add your Unsplash key in the page meta tag or js/config.js to show images.</div>';
        return;
      }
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
