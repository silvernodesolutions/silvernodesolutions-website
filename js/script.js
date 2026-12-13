// Silvernode Solutions — hero node network + small utilities

(function () {
  // Footer year
  var yearEl = document.getElementById('snYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  
// Mobile-only scroll reveal
(function () {
  if (!window.matchMedia('(max-width: 767.98px)').matches) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (!('IntersectionObserver' in window)) return;

  var revealElements = document.querySelectorAll(
    '.sn-pillars .sn-pillar, ' +
    '.sn-showcase-copy, ' +
    '.sn-showcase-btn, ' +
    '.sn-ai-trials-label, ' +
    '.sn-ai-trials h2, ' +
    '.sn-ai-trials-description, ' +
    '.sn-ai-trials-features, ' +
    '.sn-ai-trials-btn, ' +
    '.sn-solutions .sn-card, ' +
    '.sn-section:not(.sn-pillars):not(.sn-solutions) .sn-section-head, ' +
    '.sn-section:not(.sn-pillars):not(.sn-solutions) .sn-card, ' +
    '.sn-about-band .sn-body-lg, ' +
    '.sn-about-band .sn-stat, ' +
    '.sn-cta-inner > div, ' +
    '.sn-cta-inner > a'
);

  if (!revealElements.length) return;

  revealElements.forEach(function (element, index) {
    element.classList.add('sn-mobile-reveal');

    // Alternate direction classes; CSS keeps movement vertical
    if (
      element.classList.contains('sn-pillar') ||
      element.classList.contains('sn-card') ||
      element.classList.contains('sn-stat')
    ) {
      element.classList.add(
        index % 2 === 0 ? 'sn-reveal-left' : 'sn-reveal-right'
      );
    }
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('sn-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -35px 0px'
  });

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
})();

  
  // Hero node-network canvas
  var canvas = document.getElementById('snNodeCanvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var nodes = [];
  var NODE_COUNT = 46;
  var LINK_DIST = 150;
  var width, height, dpr;

  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeNodes() {
    nodes = [];
    var count = width < 768 ? 22 : NODE_COUNT;
    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 1
      });
    }
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    // update positions
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }

    // links
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dx = nodes[a].x - nodes[b].x;
        var dy = nodes[a].y - nodes[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          var alpha = (1 - dist / LINK_DIST) * 0.22;
          ctx.strokeStyle = 'rgba(91, 157, 255,' + alpha + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(nodes[b].x, nodes[b].y);
          ctx.stroke();
        }
      }
    }

    // nodes
    for (var i2 = 0; i2 < nodes.length; i2++) {
      var nd = nodes[i2];
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(195, 201, 209, 0.55)';
      ctx.fill();
    }

    if (!reduceMotion) requestAnimationFrame(step);
  }

  resize();
  makeNodes();
  step();

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      makeNodes();
      if (reduceMotion) step();
    }, 200);
  });
 })();

  /* =========================================================
   MOBILE BACK TO TOP
   ========================================================= */

(function () {

  function initBackToTop() {
    const backToTop = document.getElementById("sn-back-to-top");

    if (!backToTop) return;

    function updateBackToTop() {
      backToTop.classList.toggle(
        "is-visible",
        window.scrollY > 200
      );
    }

    window.addEventListener("scroll", updateBackToTop, {
      passive: true
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth"
      });
    });

    updateBackToTop();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBackToTop);
  } else {
    initBackToTop();
  }

})();
