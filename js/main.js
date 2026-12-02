/* ==========================================================================
   Wild About America — interactions (vanilla JS, no libraries)
   WordPress: load with wp_enqueue_script (see README) or paste into a
   footer "Custom Code" snippet wrapped in <script>…</script>.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Sticky header ---------- */
  var header = document.querySelector('.siteHeader');
  if (header) {
    var stuck = false;
    window.addEventListener('scroll', function () {
      var shouldStick = window.scrollY > 140;
      if (shouldStick !== stuck) { stuck = shouldStick; header.classList.toggle('isSticky', stuck); }
    }, { passive: true });
  }

  /* ---------- 1b. Hero background slider ---------- */
  var heroBox = document.querySelector('.heroSection');
  var heroSlides = document.querySelectorAll('.heroSlide');
  var heroDotsBox = document.querySelector('.heroDots');
  if (heroBox && heroSlides.length > 1 && heroDotsBox) {
    var heroIndex = 0, heroTimer, heroDelay = 6000, heroDots = [];
    heroBox.style.setProperty('--heroDelay', heroDelay / 1000 + 's');
    heroSlides.forEach(function (s, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.setAttribute('aria-label', 'Show image ' + (i + 1));
      d.addEventListener('click', function () { heroGo(i); });
      heroDotsBox.appendChild(d); heroDots.push(d);
    });
    function heroGo(n) {
      n = (n + heroSlides.length) % heroSlides.length;
      heroSlides[heroIndex].classList.remove('isActive');
      heroDots.forEach(function (d, i) { d.classList.remove('isActive'); d.classList.toggle('isDone', i < n); });
      heroIndex = n;
      heroSlides[n].classList.add('isActive');
      void heroDots[n].offsetWidth; /* restart the progress bar animation */
      if (!reduceMotion) heroDots[n].classList.add('isActive'); else heroDots[n].classList.add('isDone');
      clearTimeout(heroTimer);
      if (!reduceMotion) heroTimer = setTimeout(function () { heroGo(heroIndex + 1); }, heroDelay);
    }
    document.querySelector('.heroPrev').addEventListener('click', function () { heroGo(heroIndex - 1); });
    document.querySelector('.heroNext').addEventListener('click', function () { heroGo(heroIndex + 1); });
    heroGo(0);
  }

  /* ---------- 2. Mobile menu ---------- */
  var toggle = document.querySelector('.menuToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menuOpen');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.mainNav a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menuOpen'); });
    });
  }

  /* ---------- 3. Scroll reveal ---------- */
  var revealTargets = document.querySelectorAll('[data-reveal] > *, [data-reveal-self]');
  revealTargets.forEach(function (el, i) {
    el.classList.add('revealItem');
    var siblings = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--revealDelay', (Math.min(siblings, 6) * 0.09) + 's');
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('isVisible'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('isVisible'); });
  }

  /* ---------- 4. Count-up numbers ---------- */
  var counters = document.querySelectorAll('.countUp');
  function runCount(el) {
    var target = parseFloat(el.dataset.to), suffix = el.dataset.suffix || '', start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { c.textContent = '0' + (c.dataset.suffix || ''); co.observe(c); });
  }

  /* ---------- 5. Day Tour slider ---------- */
  document.querySelectorAll('.dayTourSlider').forEach(function (slider) {
    var slides = JSON.parse(slider.dataset.slides || '[]');
    if (!slides.length) return;
    var stage = slider.querySelector('.slideStage');
    var title = slider.querySelector('.slideTitle');
    var sub = slider.querySelector('.slideSub');
    var price = slider.querySelector('.slidePrice');
    var textBox = slider.querySelector('.slideText');
    var dotsBox = slider.querySelector('.sliderDots');
    var layers = [], dots = [], current = 0, timer;

    slides.forEach(function (s, i) {
      var layer = document.createElement('div');
      layer.className = 'slideLayer' + (i === 0 ? ' isActive' : '');
      layer.style.backgroundImage = 'url(' + s.img + ')';
      if (s.pos) layer.style.backgroundPosition = s.pos;
      stage.appendChild(layer); layers.push(layer);
      var dot = document.createElement('button');
      dot.type = 'button'; dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      if (i === 0) dot.classList.add('isActive');
      dot.addEventListener('click', function () { go(i); restart(); });
      dotsBox.appendChild(dot); dots.push(dot);
    });

    function go(n) {
      n = (n + slides.length) % slides.length;
      if (n === current) return;
      layers[current].classList.remove('isActive'); dots[current].classList.remove('isActive');
      layers[n].classList.add('isActive'); dots[n].classList.add('isActive');
      textBox.classList.add('isChanging');
      setTimeout(function () {
        title.innerHTML = slides[n].title; sub.textContent = slides[n].sub; price.textContent = slides[n].price;
        textBox.classList.remove('isChanging');
      }, 380);
      current = n;
    }
    function restart() { clearInterval(timer); if (!reduceMotion) timer = setInterval(function () { go(current + 1); }, 5000); }
    slider.querySelector('.sliderPrev').addEventListener('click', function () { go(current - 1); restart(); });
    slider.querySelector('.sliderNext').addEventListener('click', function () { go(current + 1); restart(); });
    slider.addEventListener('mouseenter', function () { clearInterval(timer); });
    slider.addEventListener('mouseleave', restart);
    /* swipe on touch screens */
    var x0 = null;
    slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(current + (dx < 0 ? 1 : -1)); restart(); } x0 = null;
    });
    restart();
  });

  /* ---------- 6. Perspective photo strip: duplicate cards for an endless loop ---------- */
  document.querySelectorAll('.stripTrack').forEach(function (track) {
    var originals = Array.prototype.slice.call(track.children);
    /* two extra copies placed BEFORE the originals, so the row can glide right forever */
    for (var r = 0; r < 2; r++) {
      originals.slice().reverse().forEach(function (card) {
        var copy = card.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); track.insertBefore(copy, track.firstChild);
      });
    }
  });

  /* ---------- 7. Gentle parallax on the hero photo ---------- */
  var heroBg = document.querySelector('.heroBg');
  if (heroBg && !reduceMotion) {
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < 1200) heroBg.style.translate = '0 ' + (y * 0.25) + 'px';
    }, { passive: true });
  }
});
