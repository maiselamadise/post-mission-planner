/* Hamburger menu for the app nav.
   - Desktop (701px+): nav is visible by default; the burger hides/shows it.
   - Mobile (up to 700px): nav is collapsed by default; the burger opens it.
   Uses event delegation, so it survives app.js re-rendering the page. */
(function () {
  'use strict';

  var mq = window.matchMedia('(max-width: 700px)');

  function getNav() { return document.querySelector('nav'); }
  function getBurger() { return document.querySelector('.burger'); }

  function isOpen() {
    var nav = getNav();
    if (!nav) return false;
    return mq.matches ? nav.classList.contains('open')
                      : !nav.classList.contains('closed');
  }

  // Keep the burger's state (aria-expanded / X icon) in step with the nav
  function sync() {
    var burger = getBurger();
    if (burger) burger.setAttribute('aria-expanded', isOpen() ? 'true' : 'false');
  }

  function setMenu(open) {
    var nav = getNav();
    if (!nav) return;
    if (mq.matches) nav.classList.toggle('open', open);
    else nav.classList.toggle('closed', !open);
    sync();
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('.burger')) {
      setMenu(!isOpen());
    } else if (mq.matches && isOpen()) {
      setMenu(false);                     // mobile: item picked or tapped outside
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mq.matches && isOpen()) {
      setMenu(false);
      var burger = getBurger();
      if (burger) burger.focus();
    }
  });

  // Re-sync after app.js re-renders the header, and when the screen size changes
  var root = document.getElementById('root');
  if (root && window.MutationObserver) {
    new MutationObserver(sync).observe(root, { childList: true });
  }
  if (mq.addEventListener) mq.addEventListener('change', sync);
  else if (mq.addListener) mq.addListener(sync);   // older Safari
  sync();
})();