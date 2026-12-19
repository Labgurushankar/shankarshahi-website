(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // ---- Featured YouTube videos: sabai video yaha list ma chha ----
  // Naya video thapna:  { id: 'YOUTUBE_VIDEO_ID', title: 'Video ko naam' },  line copy garera halnus.
  var VIDEOS = [
    { id: 'r0Kp_xV3FmA', title: 'Shankar Clinical Laboratory Software Tutorial (नेपाली)' },
    { id: 'h1ljG2lYu2c', title: 'Lab Guru Shankar: Featured Video 1' },
    { id: '8F9txE6PCuA', title: 'Lab Guru Shankar: Featured Video 2' },
    { id: 'b9KvZn3YDrk', title: 'Lab Guru Shankar: Featured Video 3' },
    { id: 'J1a-a5cdG6c', title: 'Lab Guru Shankar: Featured Video 4' }
  ];
  var box = document.getElementById('vids');
  if (box) {
    VIDEOS.forEach(function (v) {
      var a = document.createElement('a');
      a.className = 'vid';
      a.href = 'https://www.youtube.com/watch?v=' + v.id;
      a.target = '_blank';
      a.rel = 'noopener';
      var th = document.createElement('span');
      th.className = 'th';
      var im = document.createElement('img');
      im.loading = 'lazy';
      im.alt = v.title;
      im.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg';
      var pl = document.createElement('i');
      pl.textContent = '▶';
      th.appendChild(im); th.appendChild(pl);
      var t = document.createElement('b');
      t.textContent = v.title;
      a.appendChild(th); a.appendChild(t);
      box.appendChild(a);
    });
  }
})();
