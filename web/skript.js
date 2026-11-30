/* Seiwill Industries – chování stránky. Bez knihoven. */
(function () {
  var klid = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Formuláře zatím nic neodesílají. */
  document.querySelectorAll('.formular').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.querySelector('.formular__stav').textContent = 'Web je zatím ve zkušebním provozu, zprávy se neodesílají.';
    });
  });

  /* Hlava: nad úvodní fotkou průhledná, dál plná. */
  var hlava = document.querySelector('.hlava');
  function stavHlavy() { hlava.classList.toggle('je-plna', window.scrollY > 60); }
  stavHlavy();
  window.addEventListener('scroll', stavHlavy, { passive: true });

  /* Úvodní snímky. */
  var pas = document.querySelector('.kino__pas');
  if (pas) {
    var carky = document.querySelectorAll('.kino__stav i');
    var aktualni = function () { return Math.round(pas.scrollLeft / pas.clientWidth); };
    var posun = function (o) {
      var n = pas.children.length;
      pas.scrollTo({ left: ((aktualni() + o + n) % n) * pas.clientWidth, behavior: klid ? 'auto' : 'smooth' });
    };
    var casovac = klid ? null : setInterval(function () { posun(1); }, 7000);
    var stop = function () { clearInterval(casovac); };
    document.querySelectorAll('[data-posun]').forEach(function (b) {
      b.addEventListener('click', function () { stop(); posun(Number(b.dataset.posun)); });
    });
    pas.addEventListener('pointerdown', stop);
    /* Jakmile do úvodu vstoupí klávesnice, snímky se přestanou samy střídat. */
    document.querySelector('.kino').addEventListener('focusin', stop);
    pas.addEventListener('scroll', function () {
      var i = aktualni();
      carky.forEach(function (c, j) { c.classList.toggle('je-tu', i === j); });
    }, { passive: true });
  }

  /* Mapa: spojnice ze sídla se dokreslí, až na ni návštěvník dojede. */
  var mapa = document.querySelector('.mapa');
  if (mapa && !klid && 'IntersectionObserver' in window) {
    mapa.classList.add('ceka');
    var io = new IntersectionObserver(function (z) {
      if (z[0].isIntersecting) { mapa.classList.remove('ceka'); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(mapa);
  }
})();
