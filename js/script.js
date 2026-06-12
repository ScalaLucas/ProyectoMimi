/* Mimí Molina — interactions */
(function () {
  // sticky nav
  var nav = document.getElementById('nav');
  function onScroll(){ nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // burger (anchors to reserve)
  var burger = document.getElementById('burger');
  if (burger) burger.addEventListener('click', function(){
    document.getElementById('cta').scrollIntoView();
  });

  // scroll reveal
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { io.observe(el); });

  // before / after slider
  var ba = document.getElementById('ba');
  if (ba) {
    var dragging = false;
    function setPos(clientX) {
      var r = ba.getBoundingClientRect();
      var p = (clientX - r.left) / r.width;
      p = Math.max(0.02, Math.min(0.98, p));
      ba.style.setProperty('--pos', (p * 100).toFixed(2) + '%');
    }
    function down(e){ dragging = true; setPos((e.touches?e.touches[0]:e).clientX); e.preventDefault(); }
    function move(e){ if(!dragging) return; setPos((e.touches?e.touches[0]:e).clientX); }
    function up(){ dragging = false; }
    ba.addEventListener('mousedown', down);
    ba.addEventListener('touchstart', down, { passive: false });
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    // gentle hover nudge hint
    ba.addEventListener('mousemove', function(e){ if(!dragging && !ba.dataset.touched){ /* no-op */ } });
  }

  // gift chips
  var chips = document.getElementById('giftChips');
  if (chips) {
    chips.addEventListener('click', function (e) {
      var c = e.target.closest('.chip');
      if (!c) return;
      chips.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
      c.classList.add('on');
    });
  }
})();
