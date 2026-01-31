/**
 * Portfolio: one type per page (Residential / Commercial / Hospitality), 10 interior design images only
 */
(function () {
  var grid = document.getElementById('portfolio-grid');
  var categoriesEl = document.getElementById('portfolio-categories');
  if (!grid) return;

  function getTypeFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var type = (params.get('type') || '').toLowerCase();
    if (type === 'residential' || type === 'commercial' || type === 'hospitality') return type;
    return 'residential';
  }

  var type = getTypeFromUrl();
  var typeQueryMap = {
    residential: 'residential home living room bedroom',
    commercial: 'luxury office interior design modern workplace',
    hospitality: 'boutique hotel interior luxury restaurant design'
  };
  var currentQuery = typeQueryMap[type] || typeQueryMap.residential;

  var folioLabels = {
    residential: 'Residential Folio',
    commercial: 'Commercial Folio',
    hospitality: 'Hospitality Folio'
  };

  function renderFolioLabel() {
    if (!categoriesEl) return;
    categoriesEl.innerHTML = '';
    var label = folioLabels[type] || 'Portfolio';
    var heading = document.createElement('h2');
    heading.className = 'portfolio-folio-label';
    heading.textContent = label;
    categoriesEl.appendChild(heading);
  }

  function setLoading() {
    grid.innerHTML = '<p class="gallery-loading">Loading…</p>';
  }
  function setError(msg) {
    grid.innerHTML = '<p class="gallery-error">' + (msg || 'Failed to load images.') + '</p>';
  }
  function setEmpty() {
    grid.innerHTML = '<p class="gallery-empty">No images found.</p>';
  }

  function renderResults(results) {
    grid.innerHTML = '';
    if (!results || results.length === 0) { setEmpty(); return; }
    results.forEach(function (photo) {
      var card = document.createElement('article');
      card.className = 'gallery-card';
      var link = document.createElement('a');
      link.href = (photo.links && photo.links.html) ? photo.links.html : '#';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      var img = document.createElement('img');
      img.src = (photo.urls && photo.urls.regular) ? photo.urls.regular : '';
      img.alt = photo.alt_description || 'Interior design';
      img.loading = 'lazy';
      link.appendChild(img);
      card.appendChild(link);
      var footer = document.createElement('div');
      footer.className = 'gallery-card-footer';
      var user = photo.user || {};
      var userLink = (user.links && user.links.html) ? user.links.html : 'https://unsplash.com';
      footer.innerHTML = 'Photo by <a href="' + userLink + '" target="_blank" rel="noopener">' + (user.name || 'Photographer') + '</a> via Unsplash';
      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function loadGallery() {
    if (typeof getPortfolioImages !== 'function') {
      setError('Add your Unsplash key in js/config.js.');
      return;
    }
    setLoading();
    getPortfolioImages(currentQuery, 1, 10)
      .then(function (data) {
        var results = (data.results || []).slice(0, 10);
        renderResults(results);
      })
      .catch(function () {
        setError('Could not load images.');
      });
  }

  renderFolioLabel();
  loadGallery();
})();
