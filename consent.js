/* Newwest Turf: cookie consent + Google Analytics 4 (loads only after the visitor accepts). */
(function () {
  var GA_ID = 'G-HCH2W1GP5Y';
  var KEY = 'nwt_cookie_consent';

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ }
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  var loaded = false;
  function loadGA() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
  }

  // Track leads: calls, WhatsApp clicks and quote form submissions (only sent once GA is loaded).
  function track(method) {
    if (loaded) gtag('event', 'generate_lead', { method: method, page_path: location.pathname });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) track('phone_call');
    else if (h.indexOf('wa.me') !== -1) track('whatsapp');
    else if (h.indexOf('mailto:') === 0) track('email');
  });
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.matches && e.target.matches('form')) track('quote_form');
  });

  function showBanner() {
    var b = document.createElement('div');
    b.className = 'cookie-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie choice');
    b.innerHTML =
      '<p>We use optional analytics cookies to see how visitors use our website, so we can improve it. ' +
      'See our <a href="privacy.html">privacy &amp; cookies policy</a>.</p>' +
      '<div class="cookie-buttons">' +
      '<button type="button" class="cookie-decline">Decline</button>' +
      '<button type="button" class="cookie-accept">Accept</button></div>';
    document.body.appendChild(b);
    b.querySelector('.cookie-accept').addEventListener('click', function () {
      setChoice('granted'); b.remove(); loadGA();
    });
    b.querySelector('.cookie-decline').addEventListener('click', function () {
      setChoice('denied'); b.remove();
    });
  }

  // Lets visitors change their mind from the privacy page.
  window.nwtResetCookies = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  };

  var choice = getChoice();
  if (choice === 'granted') loadGA();
  else if (choice !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
    else showBanner();
  }
})();
