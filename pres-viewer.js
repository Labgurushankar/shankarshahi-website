(function () {
  var root = document.getElementById('viewer');
  if (!root) return;
  var folder = root.getAttribute('data-folder');
  var total = parseInt(root.getAttribute('data-count'), 10);
  var cur = 1;
  var DATA = window.PRES_DATA || null;
  if (DATA) total = DATA.length;

  function src(i) { if (DATA) return DATA[i - 1]; return 'presentations/' + folder + '/slide-' + ('00' + i).slice(-3) + '.jpg'; }

  root.innerHTML =
    '<div class="pv-bar"><i id="pvBar"></i></div>' +
    '<div class="pv-stage" id="pvStage">' +
      '<button class="pv-nav pv-prev" id="pvPrev" aria-label="Previous slide">&#10094;</button>' +
      '<img id="pvImg" alt="Presentation slide" draggable="false">' +
      '<div class="pv-err" id="pvErr"></div>' +
      '<button class="pv-nav pv-next" id="pvNext" aria-label="Next slide">&#10095;</button>' +
    '</div>' +
    '<div class="pv-thumbs" id="pvThumbs"></div>';

  var img = document.getElementById('pvImg');
  var stage = document.getElementById('pvStage');
  var err = document.getElementById('pvErr');
  var bar = document.getElementById('pvBar');
  var prev = document.getElementById('pvPrev');
  var next = document.getElementById('pvNext');
  var thumbs = document.getElementById('pvThumbs');
  var counter = document.getElementById('pvCount');
  var main = document.getElementById('pvMain');

  // thumbnails
  var buttons = [];
  for (var i = 1; i <= total; i++) {
    (function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Go to slide ' + n);
      b.innerHTML = '<img loading="lazy" draggable="false" alt="" src="' + src(n) + '"><span>' + n + '</span>';
      b.addEventListener('click', function () { go(n); });
      thumbs.appendChild(b);
      buttons.push(b);
    })(i);
  }

  img.onerror = function () {
    err.textContent = 'Slide ' + cur + ' could not be loaded. Please check your internet connection and refresh the page.';
    stage.classList.add('bad');
  };
  img.onload = function () { stage.classList.remove('bad'); };

  function go(n) {
    if (n < 1 || n > total) return;
    cur = n;
    stage.classList.remove('bad');
    img.src = src(n);
    img.alt = 'Presentation slide ' + n;
    counter.textContent = n + ' / ' + total;
    bar.style.width = (n / total * 100) + '%';
    prev.disabled = n === 1;
    next.disabled = n === total;
    for (var k = 0; k < buttons.length; k++) buttons[k].classList.toggle('on', k === n - 1);
    var tb = buttons[n - 1];
    thumbs.scrollTo({ left: tb.offsetLeft - (thumbs.clientWidth - tb.offsetWidth) / 2, behavior: 'smooth' });
    window.scrollTo(0, 0);
    if (n < total) { var p = new Image(); p.src = src(n + 1); }
    if (n > 1) { var q = new Image(); q.src = src(n - 1); }
    try { history.replaceState(null, '', '#' + n); } catch (e) {}
  }

  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  img.addEventListener('click', function () { go(cur + 1); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') go(1);
    else if (e.key === 'End') go(total);
    else if (e.key === 'f' || e.key === 'F') toggleFs();
  });

  // swipe
  var x0 = null;
  stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) go(dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });

  // online view only: no right-click save on slides
  stage.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  function toggleFs() {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (main.requestFullscreen) main.requestFullscreen();
    else if (main.webkitRequestFullscreen) main.webkitRequestFullscreen();
  }
  document.getElementById('pvFs').addEventListener('click', toggleFs);

  var start = parseInt((location.hash || '').replace('#', ''), 10);
  go(start >= 1 && start <= total ? start : 1);
})();
