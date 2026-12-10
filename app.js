(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.getElementById('bar');
  var top = document.getElementById('topbar');
  var plx = [].slice.call(document.querySelectorAll('.plx'));
  var vh = innerHeight;
  var ticking = false;

  // reveal
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }) : null;
  var items = [].slice.call(document.querySelectorAll('.rv, .card'));
  if (io) items.forEach(function (el) { io.observe(el); });
  else items.forEach(function (el) { el.classList.add('in'); });

  function frame() {
    var y = pageYOffset || document.documentElement.scrollTop;
    var docH = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = 'scaleX(' + (docH > 0 ? Math.min(1, y / docH) : 0) + ')';
    if (top) top.classList.toggle('solid', y > 40);

    if (!reduce) {
      for (var i = 0; i < plx.length; i++) {
        var el = plx[i];
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        var range = parseFloat(el.getAttribute('data-plx')) || 60;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        if (p > 1.4) p = 1.4; if (p < -1.4) p = -1.4;
        var img = el.querySelector('img');
        if (img) img.style.transform = 'translate3d(0,' + (p * range).toFixed(2) + 'px,0) scale(1.06)';
      }
    }
    ticking = false;
  }

  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', function () { vh = innerHeight; onScroll(); }, { passive: true });
  addEventListener('load', frame);
  frame();
})();
