/* A see-through sheet for written working, laid over any part. Pencil, finger or mouse.
   Once a pencil has been used, fingers and palms stop leaving marks. */
window.PAD = (function () {
  let el, cv, cx, strokes = [], cur = null, pen = false, rub = false;
  const W = 3.2;
  function paint(s) {
    cx.globalCompositeOperation = s.rub ? 'destination-out' : 'source-over';
    cx.strokeStyle = cx.fillStyle = '#ffe3a3'; cx.lineCap = cx.lineJoin = 'round';
    const p = s.pts;
    if (p.length === 1) { cx.beginPath(); cx.arc(p[0][0], p[0][1], s.rub ? 16 : 2, 0, 7); cx.fill(); return; }
    for (let i = 1; i < p.length; i++) { cx.lineWidth = s.rub ? 32 : W * (.6 + p[i][2] * .8); cx.beginPath(); cx.moveTo(p[i - 1][0], p[i - 1][1]); cx.lineTo(p[i][0], p[i][1]); cx.stroke(); }
  }
  function redraw() {
    const d = devicePixelRatio || 1; cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; cx.setTransform(d, 0, 0, d, 0, 0);
    strokes.forEach(paint);
  }
  const at = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top, e.pointerType === 'pen' ? e.pressure || .5 : .5]; };
  function build() {
    el = document.createElement('div'); el.className = 'pad';
    el.innerHTML = '<canvas></canvas><div class="tools"><button class="btn" data-t="pen">Pencil</button><button class="btn quiet" data-t="rub">Rubber</button><button class="btn quiet" data-t="undo">Undo</button><button class="btn quiet" data-t="clear">Clear</button><button class="btn quiet" data-t="hide">Back to the question</button></div>';
    cv = el.firstChild; cx = cv.getContext('2d');
    cv.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'pen' && !pen) { pen = true; if (cur) { strokes.pop(); cur = null; redraw(); } }
      if (cur || (pen && e.pointerType === 'touch') || e.button > 0) return;
      e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = { id: e.pointerId, rub, pts: [at(e)] }; strokes.push(cur); paint(cur);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!cur || e.pointerId !== cur.id) return;
      const evs = e.getCoalescedEvents?.() || []; const from = cur.pts.length - 1;
      for (const v of evs.length ? evs : [e]) cur.pts.push(at(v));
      paint({ rub: cur.rub, pts: cur.pts.slice(from) });
    });
    const end = (e) => { if (cur && e.pointerId === cur.id) cur = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    cv.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    el.querySelector('.tools').addEventListener('click', (e) => {
      const t = e.target.dataset.t; if (!t) return;
      if (t === 'pen' || t === 'rub') { rub = t === 'rub'; for (const b of el.querySelectorAll('[data-t=pen],[data-t=rub]')) b.classList.toggle('quiet', b.dataset.t !== t); }
      else if (t === 'undo') { strokes.pop(); redraw(); } else if (t === 'clear') { strokes = []; redraw(); } else hide();
    });
    addEventListener('resize', () => el.isConnected && redraw());
  }
  function hide() { el?.remove(); }
  return {
    show() { if (!el) build(); document.querySelector('#screen').append(el); redraw(); },
    reset() { strokes = []; hide(); }
  };
})();
