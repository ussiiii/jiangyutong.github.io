// Opening board: entrance timing + draggable pieces (pointer events).
(function () {
  var opening = document.querySelector('.opening');
  var board = document.querySelector('.board');
  if (!opening || !board) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function activate() {
    board.classList.add('is-interactive');
    opening.classList.add('entrance-finished');
  }

  if (reduced) {
    activate();
  } else {
    window.setTimeout(activate, 2250);
  }

  var drag = null;

  board.addEventListener('pointerdown', function (event) {
    if (!board.classList.contains('is-interactive')) return;
    var face = event.target.closest('.piece-face');
    if (!face) return;
    var piece = face.closest('.piece');
    if (!piece) return;

    var start = piece.style.getPropertyValue('--drag-x') || '0px';
    drag = {
      piece: piece,
      x0: event.clientX,
      y0: event.clientY,
      baseX: parseFloat(start) || 0,
      baseY: parseFloat(piece.style.getPropertyValue('--drag-y')) || 0,
      moved: false
    };
    piece.classList.add('is-dragging');
    face.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  board.addEventListener('pointermove', function (event) {
    if (!drag) return;
    var dx = event.clientX - drag.x0;
    var dy = event.clientY - drag.y0;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    drag.piece.style.setProperty('--drag-x', (drag.baseX + dx) + 'px');
    drag.piece.style.setProperty('--drag-y', (drag.baseY + dy) + 'px');
  });

  function endDrag() {
    if (!drag) return;
    drag.piece.classList.remove('is-dragging');
    if (drag.moved) drag.piece.classList.add('has-moved');
    drag = null;
  }

  board.addEventListener('pointerup', endDrag);
  board.addEventListener('pointercancel', endDrag);

  board.addEventListener('click', function (event) {
    var piece = event.target.closest('.piece');
    if (piece && piece.classList.contains('has-moved') && piece.dataset.navigated !== 'yes') {
      // 第一次点击只结束拖动状态，避免误跳转
      event.preventDefault();
      piece.dataset.navigated = 'yes';
      window.setTimeout(function () { delete piece.dataset.navigated; }, 600);
    }
  });
})();
