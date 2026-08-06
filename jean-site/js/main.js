// Jean Joubert · Mekor Suzuki Cape Gate — site interactions
(function(){
  "use strict";

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky nav ---- */
  var nav = document.querySelector('.site-nav');
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 40){ nav.classList.add('is-scrolled'); }
    else{ nav.classList.remove('is-scrolled'); }
  }
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---- mobile menu ---- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if(toggle && menu){
    toggle.addEventListener('click', function(){
      var open = menu.classList.toggle('is-open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        menu.classList.remove('is-open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if(reduceMotion){
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  } else if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.15, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  /* ---- odometer counters ---- */
  function animateCount(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = el.getAttribute('data-decimals') ? parseInt(el.getAttribute('data-decimals'),10) : 0;
    var duration = 1600;
    var startTime = null;
    function easeOutExpo(t){ return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function step(ts){
      if(!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = easeOutExpo(progress);
      var val = target * eased;
      el.textContent = decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString();
      if(progress < 1){ requestAnimationFrame(step); }
      else{ el.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString(); }
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if(reduceMotion){
    counters.forEach(function(el){ el.textContent = el.getAttribute('data-count'); });
  } else if('IntersectionObserver' in window && counters.length){
    var cio = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, {threshold:0.6});
    counters.forEach(function(el){ cio.observe(el); });
  }

  /* ---- inline video play ---- */
  document.querySelectorAll('[data-video-wrap]').forEach(function(wrap){
    var video = wrap.querySelector('video');
    var playBtn = wrap.querySelector('.video-play');
    if(!video || !playBtn) return;
    playBtn.addEventListener('click', function(){
      wrap.classList.add('is-playing');
      video.controls = true;
      video.play().catch(function(){});
    });
    video.addEventListener('pause', function(){
      if(video.currentTime === 0){ wrap.classList.remove('is-playing'); }
    });
  });

  /* ---- year stamp ---- */
  document.querySelectorAll('[data-year]').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

})();
