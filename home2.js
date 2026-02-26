/* ============================================================
   HOME2.JS — Hero Slider gauche ↔ droite
   ============================================================ */
(function(){
  var slides     = document.querySelectorAll('.hero-slide');
  var dots       = document.querySelectorAll('.dot');
  var current    = 0;
  var busy       = false;
  var auto       = null;

  if (!slides.length) return;

  /* Position initiale : 1ère slide au centre, les autres à droite */
  slides.forEach(function(s, i){
    s.style.transition = 'none';
    s.style.transform  = i === 0 ? 'translateX(0)' : 'translateX(100%)';
    s.style.zIndex     = i === 0 ? '2' : '1';
  });
  if (dots[0]) dots[0].classList.add('active');

  function goTo(next, dir) {
    if (busy || next === current) return;
    busy = true;

    var prev  = current;
    var dirX  = dir > 0 ? '100%' : '-100%';   /* où arrive la nouvelle */
    var outX  = dir > 0 ? '-100%' : '100%';   /* où part l'ancienne */

    var slideOut = slides[prev];
    var slideIn  = slides[next];

    /* Mettre la nouvelle hors écran côté arrivée */
    slideIn.style.transition = 'none';
    slideIn.style.transform  = dirX;
    slideIn.style.zIndex     = '3';
    slideOut.style.zIndex    = '2';

    /* Forcer reflow */
    slideIn.getBoundingClientRect();

    /* Animer les deux */
    var t = 'transform 0.7s cubic-bezier(.77,0,.18,1)';
    slideIn.style.transition  = t;
    slideOut.style.transition = t;
    slideIn.style.transform   = 'translateX(0)';
    slideOut.style.transform  = outX;

    /* Dots */
    dots.forEach(function(d){ d.classList.remove('active'); });
    if (dots[next]) dots[next].classList.add('active');

    current = next;

    setTimeout(function(){
      slideOut.style.zIndex    = '1';
      slideOut.style.transition = 'none';
      busy = false;
    }, 720);
  }

  /* Boutons */
  window.changeSlide = function(dir) {
    var next = (current + dir + slides.length) % slides.length;
    goTo(next, dir);
    restart();
  };

  /* Dots */
  window.goToSlide = function(idx) {
    goTo(idx, idx > current ? 1 : -1);
    restart();
  };

  /* Auto toutes les 5s */
  function start() {
    auto = setInterval(function(){
      goTo((current + 1) % slides.length, 1);
    }, 5000);
  }
  function restart() { clearInterval(auto); start(); }

  start();
})();

/* Boutons montants donation */
document.querySelectorAll('.amount-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.amount-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var inp = document.querySelector('.custom-amount');
    if (inp) inp.value = btn.textContent.replace('$','');
  });
});