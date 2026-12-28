// 案例页：点击图示在新标签页打开原图，方便看清密集版面。
(function () {
  document.querySelectorAll('.case-page figure img').forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function () {
      window.open(img.currentSrc || img.src, '_blank', 'noopener');
    });
  });
})();
