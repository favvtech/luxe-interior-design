/**
 * Navigation: desktop dropdowns (Services, Portfolio), mobile hamburger and slide panel
 */
(function () {
  var toggle = document.getElementById('nav-toggle');
  var panel = document.getElementById('nav-panel');
  var overlay = document.getElementById('nav-panel-overlay');
  var panelLinks = panel ? panel.querySelectorAll('.nav-panel a[href]') : [];
  var dropdowns = document.querySelectorAll('.nav-dropdown');

  function closePanel() {
    if (panel) panel.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openPanel() {
    if (panel) panel.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeAllDropdowns() {
    dropdowns.forEach(function (d) {
      d.classList.remove('is-open');
      var trigger = d.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  }

  dropdowns.forEach(function (dropdown) {
    var trigger = dropdown.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = dropdown.classList.contains('is-open');
      closeAllDropdowns();
      if (!isOpen) {
        dropdown.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (window.innerWidth < 768) return;
    if (typeof e.target.closest === 'function' && !e.target.closest('.nav-dropdown')) {
      closeAllDropdowns();
    }
  });

  if (toggle) {
    toggle.addEventListener('click', function () {
      var isOpen = panel && panel.classList.contains('is-open');
      if (isOpen) closePanel();
      else openPanel();
    });
  }

  if (overlay) overlay.addEventListener('click', function () { closePanel(); closeAllDropdowns(); });
  panelLinks.forEach(function (link) { link.addEventListener('click', closePanel); });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) { closePanel(); closeAllDropdowns(); }
  });
})();
