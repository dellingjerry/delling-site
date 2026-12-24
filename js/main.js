/* DELLING 官网交互脚本：Banner 轮播 / 移动端导航 / 滚动显现 */
(function () {
  'use strict';

  /* ---------------- 首页 Banner 轮播 ---------------- */
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = hero.querySelectorAll('.slide');
    var dots = hero.querySelectorAll('.dot');
    var index = 0;
    var timer = null;
    var DURATION = 6000;

    function go(n) {
      if (!slides.length) return;
      index = (n + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        slides[i].classList.toggle('on', i === index);
        if (dots[i]) dots[i].classList.toggle('on', i === index);
      }
    }
    function next() { go(index + 1); }
    function prev() { go(index - 1); }
    function play() {
      stop();
      timer = setInterval(next, DURATION);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    for (var d = 0; d < dots.length; d++) {
      (function (n) {
        dots[n].addEventListener('click', function () { go(n); play(); });
      })(d);
    }
    var btnPrev = hero.querySelector('.arrow.prev');
    var btnNext = hero.querySelector('.arrow.next');
    if (btnPrev) btnPrev.addEventListener('click', function () { prev(); play(); });
    if (btnNext) btnNext.addEventListener('click', function () { next(); play(); });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { play(); }
    });

    go(0);
    play();
  }

  /* ---------------- 移动端导航 ---------------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------------- 本地竖屏视频轮播（视频文件随站点部署，不依赖 TikTok CDN） ---------------- */
  var ttVideos = document.getElementById('ttVideos');
  if (ttVideos) {
    var ttVidList = ttVideos.querySelectorAll('video');
    var ttVidIdx = 0;
    var ttVidLast = 0;
    var ttVidShow = function (i) {
      for (var a = 0; a < ttVidList.length; a++) {
        if (a === i) ttVidList[a].classList.add('is-on');
        else {
          ttVidList[a].classList.remove('is-on');
          try { ttVidList[a].pause(); } catch (e0) {}
        }
      }
      var cur = ttVidList[i];
      if (!cur) return;
      cur.preload = 'auto';
      try {
        cur.currentTime = 0;
        if (cur.play) {
          var pr = cur.play();
          if (pr && pr.catch) pr.catch(function () {});
        }
      } catch (err) {}
    };
    // 切换最小间隔保护：ended 与兜底计时器可能同时触发，避免一次跨过两条
    var ttVidNext = function () {
      if (ttVidList.length < 1) return;
      var now = Date.now();
      if (now - ttVidLast < 1500) return;
      ttVidLast = now;
      ttVidIdx = (ttVidIdx + 1) % ttVidList.length;
      ttVidShow(ttVidIdx);
    };
    if (ttVidList.length) {
      ttVidShow(0);
      for (var b = 0; b < ttVidList.length; b++) {
        ttVidList[b].addEventListener('ended', ttVidNext);
        ttVidList[b].addEventListener('error', function () { ttVidNext(); });
      }
      // 兜底推进：ended 未触发或解码异常时按时长强制切下一条，绝不把纯黑或定格画面留在页面上
      setInterval(function () {
        var cur = ttVidList[ttVidIdx];
        if (!cur || !cur.duration) return;
        if (cur.currentTime >= cur.duration - 0.15) ttVidNext();
      }, 1000);
    }
  }

  /* ---------------- 滚动渐显 ---------------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      for (var r = 0; r < reveals.length; r++) io.observe(reveals[r]);
    } else {
      for (var k = 0; k < reveals.length; k++) reveals[k].classList.add('in');
    }
  }
})();
