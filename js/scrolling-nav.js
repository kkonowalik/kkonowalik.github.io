(function($) {
  "use strict"; // Start of use strict

  var nav = document.getElementById('mainNav');

  // Height of the fixed navbar (without the expanded mobile menu)
  function navOffset() {
    if (!nav) return 56;
    var h = nav.offsetHeight;
    var menu = nav.querySelector('.navbar-collapse.show, .navbar-collapse.collapsing');
    if (menu && window.innerWidth < 992) h -= menu.offsetHeight;
    return h;
  }

  function targetY(el) {
    return el.getBoundingClientRect().top + window.pageYOffset - navOffset();
  }

  // Badges (Altmetric, PlumX, scite), the iNaturalist widget and images load
  // after the page is shown and change its height. So we scroll, wait until
  // the scroll has finished, and then correct the position if the target has
  // moved in the meantime. Any manual scrolling by the visitor stops this.
  var cancelled = false, timer = null;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function(evt) {
    window.addEventListener(evt, function() { cancelled = true; }, { passive: true });
  });

  function scrollToTarget(el, smooth) {
    if (timer) clearInterval(timer); // forget any earlier jump still being corrected
    cancelled = false;
    window.scrollTo({ top: targetY(el), behavior: smooth ? 'smooth' : 'auto' });

    var lastY = -1, still = 0, corrections = 0, ticks = 0;
    timer = setInterval(function() {
      ticks++;
      if (cancelled || ticks > 60) { clearInterval(timer); timer = null; return; } // max ~6 s
      var y = window.pageYOffset;
      still = (Math.abs(y - lastY) < 1) ? still + 1 : 0;
      lastY = y;
      if (still < 2) return; // still moving
      var off = el.getBoundingClientRect().top - navOffset();
      if (Math.abs(off) > 2 && corrections < 8) {
        corrections++;
        still = 0;
        window.scrollTo({ top: targetY(el), behavior: 'auto' });
      } else if (still > 8) {
        clearInterval(timer); timer = null; // stable for ~1 s at the right place
      }
    }, 100);
  }

  // Smooth scrolling for menu links pointing to a section on this page
  $('a.js-scroll-trigger[href^="#"]:not([href="#"])').on('click', function(e) {
    var id = this.getAttribute('href').slice(1);
    var el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    // Close the mobile menu first, then scroll
    $('.navbar-collapse').collapse('hide');
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    scrollToTarget(el, true);
  });

  // Closes responsive menu when any menu link is clicked
  $('.js-scroll-trigger').on('click', function() {
    $('.navbar-collapse').collapse('hide');
  });

  // Links elsewhere in the text that change the #address (e.g. <a href="#Species">)
  window.addEventListener('hashchange', function() {
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) scrollToTarget(el, false);
  });

  // If the page was opened with an address like index.html#Publications,
  // make sure we end up there even after the badges etc. have loaded.
  if (location.hash.length > 1) {
    var start = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (start) {
      window.addEventListener('load', function() { scrollToTarget(start, false); });
    }
  }

  // Activate scrollspy to add active class to navbar items on scroll
  $('body').scrollspy({
    target: '#mainNav',
    offset: 80
  });

})(jQuery); // End of use strict
