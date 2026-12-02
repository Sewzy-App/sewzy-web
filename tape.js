/* Sewzy: the measuring-tape scroll bar.
   Draws a tape on the right edge whose length matches the page (1 cm = 37.8 px of page, the CSS centimetre),
   moves a black pointer and a magnifying glass along it as you scroll,
   and lets you drag the pointer (or tap the tape) to scroll. Nothing is sent anywhere. */
(function () {
  var root = document.querySelector('.scrolltape');
  if (!root) return;
  var doc = document.documentElement;
  var strip = root.querySelector('.tape-strip');
  var copy = root.querySelector('.copy');
  var ptr = root.querySelector('.ptr');
  var lens = root.querySelector('.lens');
  var CM = 37.8;          // CSS pixels in one centimetre
  var PAD = 28;           // space above and below the tape
  var W = 36;             // tape width
  var h = 0, usable = 0, maxScroll = 1, y = PAD, ticking = false;

  function draw() {
    h = window.innerHeight;
    W = window.innerWidth < 760 ? 28 : 36;   // a little narrower on phones so it stays off the text
    usable = h - 2 * PAD;
    maxScroll = Math.max(1, doc.scrollHeight - h);
    var total = Math.max(5, Math.round(doc.scrollHeight / CM));   // a longer page gives a longer tape
    var per = usable / total;                                       // tape pixels per centimetre
    var steps = [1, 2, 5, 10, 20, 25, 50, 100, 200];
    var every = steps[steps.length - 1];
    for (var i = 0; i < steps.length; i++) { if (steps[i] * per >= 36) { every = steps[i]; break; } }
    var mm = per / 10 >= 4, half = !mm && per / 2 >= 6;
    var s = '';
    for (var c = 0; c <= total; c++) {
      var ty = (PAD + c * per).toFixed(1);
      var labelled = c % every === 0;
      s += '<line x1="' + (labelled ? W * 0.5 : W * 0.67).toFixed(1) + '" y1="' + ty + '" x2="' + W + '" y2="' + ty + '" class="' + (labelled ? 'tl' : 'tm') + '"/>';
      if (labelled && c > 0) s += '<text x="' + (W * 0.42).toFixed(1) + '" y="' + (+ty + 3).toFixed(1) + '" class="tn">' + c + '</text>';
      if (c < total) {
        if (mm) {
          for (var k = 1; k < 10; k++) {
            var my = (PAD + (c + k / 10) * per).toFixed(1);
            s += '<line x1="' + (k === 5 ? W * 0.67 : W * 0.8).toFixed(1) + '" y1="' + my + '" x2="' + W + '" y2="' + my + '" class="ts"/>';
          }
        } else if (half) {
          var hy = (PAD + (c + 0.5) * per).toFixed(1);
          s += '<line x1="' + (W * 0.8).toFixed(1) + '" y1="' + hy + '" x2="' + W + '" y2="' + hy + '" class="ts"/>';
        }
      }
    }
    var svg = '<svg class="tape-art" viewBox="0 0 ' + W + ' ' + h + '" width="' + W + '" height="' + h + '" aria-hidden="true" focusable="false">' + s + '</svg>';
    strip.innerHTML = svg;
    copy.innerHTML = svg;
    place();
  }

  function place() {
    ticking = false;
    var p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    y = PAD + p * usable;
    ptr.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
    copy.style.top = (-(y - lens.offsetHeight / 2)).toFixed(1) + 'px';  // keeps the enlarged tape lined up under the glass
  }

  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(place); } }

  function scrollToY(clientY) {
    var p = Math.min(1, Math.max(0, (clientY - PAD) / usable));
    window.scrollTo({ top: p * maxScroll, behavior: 'instant' });   // follow the finger exactly, no smooth glide
  }

  // drag the pointer or the glass to scroll
  var dragging = false;
  ptr.addEventListener('pointerdown', function (e) {
    dragging = true; ptr.setPointerCapture(e.pointerId); root.classList.add('dragging'); e.preventDefault();
  });
  ptr.addEventListener('pointermove', function (e) { if (dragging) scrollToY(e.clientY); });
  function stop(e) { if (!dragging) return; dragging = false; root.classList.remove('dragging'); try { ptr.releasePointerCapture(e.pointerId); } catch (x) {} }
  ptr.addEventListener('pointerup', stop);
  ptr.addEventListener('pointercancel', stop);
  // tap anywhere on the tape to jump there
  strip.addEventListener('pointerdown', function (e) { scrollToY(e.clientY); });

  doc.classList.add('has-tape');   // hides the browser's own scroll bar only when the tape works
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', draw);
  if ('ResizeObserver' in window) new ResizeObserver(function () { draw(); }).observe(document.body);
  window.addEventListener('load', draw);
  draw();
})();
