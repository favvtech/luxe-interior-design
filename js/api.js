/**
 * Fetch images from Unsplash API (client-side)
 * Key can be set by config.js or by meta name="unsplash-access-key" (for GitHub Pages / static deploy)
 */
(function () {
  if (window.UNSPLASH_ACCESS_KEY) return;
  var meta = document.querySelector('meta[name="unsplash-access-key"]');
  window.UNSPLASH_ACCESS_KEY = meta ? (meta.getAttribute('content') || '').trim() : '';
})();

function getImages(query, count, page) {
  var key = window.UNSPLASH_ACCESS_KEY;
  if (!key) return Promise.resolve({ results: [], total: 0, total_pages: 0 });
  count = Math.min(Number(count) || 10, 30);
  page = Math.max(1, Number(page) || 1);
  var params = new URLSearchParams({
    query: query || 'interior design',
    per_page: String(count),
    page: String(page),
    client_id: key
  });
  return fetch('https://api.unsplash.com/search/photos?' + params)
    .then(function (res) {
      if (!res.ok) throw new Error('Failed to load images');
      return res.json();
    });
}

function getSingleHeroImage(query) {
  var searchQuery = (query && String(query).trim()) ? String(query).trim() : 'interior design';
  var page = Math.floor(Math.random() * 20) + 1;
  return getImages(searchQuery, 1, page).then(function (data) {
    return data.results && data.results[0] ? data.results[0] : null;
  });
}

function getHeroCarouselImages(count) {
  return getImages('interior design', count || 5, 1).then(function (data) {
    return data.results || [];
  });
}

function getPortfolioImages(query, page, perPage) {
  return getImages(query || 'interior design', perPage || 12, page || 1).then(function (data) {
    return {
      results: data.results || [],
      total: data.total || 0,
      totalPages: data.total_pages || 1
    };
  });
}
