/**
 * Back to top: show button after scroll, scroll to top of current page on click
 */

(function () {
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', 'Back to top');
  button.innerHTML = '<span class="back-to-top-icon" aria-hidden="true">&uarr;</span>';
  document.body.appendChild(button);

  function toggle() {
    if (window.scrollY > 400) {
      button.classList.add('is-visible');
    } else {
      button.classList.remove('is-visible');
    }
  }

  button.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', toggle);
  toggle();
})();
