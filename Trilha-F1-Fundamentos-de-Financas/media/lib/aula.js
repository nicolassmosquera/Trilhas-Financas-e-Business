/*
 * aula.js — the immersive page of a lesson, built from its visuals.json.
 * Part of the engine: the builder never edits it; render_manim.py writes each
 * lesson's index.html, which only loads this file and aula.css.
 *
 * A fixed full-screen stage; scrolling moves the animations' time. Each
 * chapter of each animation takes a stretch of scroll proportional to its
 * duration; crossing into the next animation swaps the video with a fade. A
 * discreet mini-map has one dot per animation, leading to its start.
 *
 * No autoplay on opening: opening an animation (the page's #hash or
 * viz.goTo) unlocks it and stops at its first frame, paused, with a large ▶ in
 * the middle, so the learner reads the tutor first and presses play when ready
 * (the ▶, the space bar or a click on the video). viz.play — what the tutor
 * calls when the learner asks it to run the animation — plays it once at normal
 * speed and stops at its end; from then on the scroll is the learner's.
 * Scrolling, a key or a touch during playback hands control over on the spot.
 * Two buttons, bottom right: ⏸/▶ pauses where it is, or continues from the
 * current instant to the end; ↻ replays the animation on screen from its start.
 *
 * Locks: an animation is reachable only once it is unlocked, and unlocking one
 * unlocks every animation before it. The tutor unlocks by opening it; the
 * milestones already done in course/state.json (served at /_progress/<unit>)
 * unlock theirs. Locked animations are out of the scroll track, their dots
 * show a lock. Unlocks are remembered per course run (localStorage).
 *
 * The tutor drives it from the desktop app's browser pane (javascript_tool):
 *   viz.animations() / viz.chapters() / viz.regions()   list targets
 *   await viz.goTo('anim-id')        unlock, go to its start, paused (▶ waits for the learner)
 *   await viz.goTo('anim-id', {autoplay: true})        ... and play it (only when the learner asked)
 *   await viz.goTo('chapter-id')     ... to the end of a chapter ('start' to change)
 *   await viz.play('anim-id')        replay it from the start
 *   await viz.play('anim-id', t)     play it from second t to the end
 *   viz.unlock('anim-id')            make it (and everything before) reachable
 *   await viz.spotlight('region', 'caption')   go to the region's instant, light it
 *   await viz.spotlight({x,y,w,h}, 'caption')  free region, fractions of the frame
 *   viz.clear()                      turn the spotlight off
 *   viz.state()                      where the learner is and what they did
 */
(async function () {
  const spec = await (await fetch('visuals.json')).json();
  const el = (tag, cls) => Object.assign(document.createElement(tag), cls ? { className: cls } : {});
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  document.title = spec.title || document.title;
  const segs = spec.segments;
  const segOf = id => segs.find(s => s.id === id);
  const idx = id => segs.findIndex(s => s.id === id);

  // ── chapters of every animation, in sequence ──────────────────────────
  const allCaps = [];
  for (const s of segs)
    s.chapters.forEach((c, i) => allCaps.push({ ...c, seg: s.id, end: i + 1 < s.chapters.length ? s.chapters[i + 1].t : s.duration }));
  const regions = {};
  for (const s of segs) for (const [name, r] of Object.entries(s.regions || {})) regions[name] = { ...r, seg: s.id };
  const durationOf = id => segOf(id).duration;

  // ── locks ─────────────────────────────────────────────────────────────
  let frontier = 0;                // segs[0..frontier] are reachable
  let storeKey = null;
  const played = new Set();        // animations already autoplayed once
  const caps = () => allCaps.filter(c => idx(c.seg) <= frontier);
  const firstChapter = s => allCaps.find(c => c.seg === s.id);
  const lastChapter = s => allCaps.filter(c => c.seg === s.id).at(-1);

  async function readProgress() {
    try {
      const p = await (await fetch('/_progress/' + encodeURIComponent(spec.unit), { cache: 'no-store' })).json();
      storeKey = 'viz:' + spec.unit + ':' + (p.course || 'none');
      let f = 0;
      if (p.status === 'done') f = segs.length - 1;
      segs.forEach((s, i) => { if (p.milestones.includes(s.milestone)) f = Math.max(f, i); });
      try { f = Math.max(f, Number(localStorage.getItem(storeKey)) || 0); } catch { /* storage blocked */ }
      return f;
    } catch { return 0; }
  }
  function unlock(id) {
    const i = typeof id === 'number' ? id : idx(id);
    if (i < 0 || i <= frontier) return;
    frontier = i;
    try { if (storeKey) localStorage.setItem(storeKey, String(frontier)); } catch { /* storage blocked */ }
    layout();
  }

  // ── stage, scroll track, mini-map ─────────────────────────────────────
  const stage = el('div', 'palco');
  const videos = {};
  for (const s of segs) {
    const v = el('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
    videos[s.id] = v; stage.append(v);
  }
  const light = el('div', 'holofote'), caption = el('div', 'legenda');
  stage.append(light, caption);

  const track = el('div', 'trilho');
  for (const c of allCaps) {
    c.sec = el('section'); c.sec.id = c.id;
    c.sec.style.height = Math.max(60, (c.end - c.t) * 20) + 'vh';
    track.append(c.sec);
  }
  const tail = el('div'); tail.style.height = '100vh';
  track.append(tail);

  const map = el('nav', 'mapa'); map.setAttribute('aria-label', spec.title || 'Animations');
  for (const s of segs) {
    s.dot = el('button');
    s.dot.innerHTML = `<span>${s.title}</span>`;
    s.dot.onclick = () => {
      if (idx(s.id) > frontier) return;
      log('learner', 'jumped to', { animation: s.id });
      if (played.has(s.id)) { stopAuto('dot'); scrollToTop(topOf(firstChapter(s), 'start')); }
      else play(s.id);
    };
    map.append(s.dot);
  }
  const progress = el('div', 'progresso'), hint = el('div', 'dica');
  hint.textContent = '↓';
  const replay = el('button', 'replay');
  replay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>';
  replay.setAttribute('aria-label', 'Rever esta animação');
  replay.title = 'Rever esta animação';
  replay.onclick = () => { if (activeSeg) { log('learner', 'replay', { animation: activeSeg }); play(activeSeg); } };
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const pausa = el('button', 'pausa');
  pausa.onclick = () => toggle();
  const controles = el('div', 'controles');
  controles.append(pausa, replay);
  // large ▶ in the middle while an opened animation waits for the learner
  const iniciar = el('button', 'iniciar');
  iniciar.innerHTML = ICON_PLAY;
  iniciar.setAttribute('aria-label', 'Iniciar a animação'); iniciar.title = 'Iniciar a animação (espaço)';
  iniciar.onclick = e => { e.stopPropagation(); if (activeSeg) { log('learner', 'start', { animation: activeSeg }); play(activeSeg, target < durationOf(activeSeg) - 0.15 ? target : 0); } };
  document.body.append(stage, track, map, progress, hint, controles, iniciar);

  function layout() {
    for (const c of allCaps) c.sec.style.display = idx(c.seg) <= frontier ? '' : 'none';
    segs.forEach((s, i) => {
      const locked = i > frontier;
      s.dot.classList.toggle('trancado', locked);
      s.dot.disabled = locked;
      s.dot.setAttribute('aria-label', locked ? s.title + ' (bloqueada)' : s.title);
    });
  }

  // whole clips in memory: seeking works with any server, Range or not
  await Promise.all(segs.map(async s => {
    videos[s.id].src = URL.createObjectURL(await (await fetch(s.video)).blob());
  }));
  frontier = await readProgress();
  // ?todas: the creator previews every animation, nothing locked (not remembered)
  const preview = new URLSearchParams(location.search).has('todas');
  if (preview) frontier = segs.length - 1;
  layout();

  // ── history (the tutor reads it) ──────────────────────────────────────
  const t0 = Date.now(), history = [];
  function log(who, action, data) {
    history.push({ t: Math.round((Date.now() - t0) / 100) / 10, who, action, ...data });
    if (history.length > 60) history.shift();
  }

  // ── scroll → time (scroll events, never requestAnimationFrame: it pauses
  //    when the pane is hidden) ─────────────────────────────────────────
  let current = null, activeSeg = null, target = 0, logTimer = null, tutorUntil = 0, lit = null;
  let auto = null;                 // { seg, timer } while an animation autoplays

  function activate(segId) {
    if (segId === activeSeg) return;
    activeSeg = segId;
    for (const id in videos) {
      videos[id].classList.toggle('ativo', id === activeSeg);
      if (id !== activeSeg && !videos[id].paused) videos[id].pause();
    }
    for (const s of segs) s.dot.classList.toggle('ativo', s.id === activeSeg);
  }

  function sync() {
    const y = scrollY, list = caps();
    let c = list[0];
    for (const k of list) if (k.sec.offsetTop <= y) c = k;
    const p = Math.min(1, Math.max(0, (y - c.sec.offsetTop) / c.sec.offsetHeight));
    target = Math.min(c.t + p * (c.end - c.t), durationOf(c.seg) - 0.04);

    if (!auto) activate(c.seg);
    if (c !== current) {
      current = c;
      if (lit && lit.chapter !== c.id) clear();
      clearTimeout(logTimer);
      if (!auto && Date.now() > tutorUntil) logTimer = setTimeout(() => log('learner', 'stopped at', { chapter: current.id }), 800);
    }
    const total = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (total > 0 ? 100 * y / total : 0) + '%';
    hint.style.opacity = !auto && y < 20 ? .6 : 0;
    buttons();
    if (!auto) seek();
  }
  function seek() {
    const v = videos[activeSeg];
    if (v && !v.seeking && Math.abs(v.currentTime - target) > 0.02) v.currentTime = target;
  }
  for (const v of Object.values(videos)) {
    v.addEventListener('seeked', () => { if (!auto) seek(); });
    v.addEventListener('loadeddata', sync);
  }
  addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', () => { sync(); if (lit) place(lit.r); });

  // ── autoplay: the video plays on its own and the scroll follows it ────
  function followVideo() {
    if (!auto) return;
    const v = videos[auto.seg], d = durationOf(auto.seg);
    if (v.ended || v.currentTime >= d - 0.06) { finishAuto(); return; }
    scrollTo({ top: topOfInstant(auto.seg, v.currentTime) });
  }
  function finishAuto() {
    const s = segOf(auto.seg);
    clearInterval(auto.timer);
    videos[s.id].pause();
    auto = null;
    log('page', 'autoplay ended', { animation: s.id });
    scrollTo({ top: topOf(lastChapter(s), 'end') });
    sync();
  }
  function stopAuto(why) {
    if (!auto) return;
    const s = auto.seg, v = videos[s];
    clearInterval(auto.timer);
    v.pause();
    const t = v.currentTime;
    auto = null;
    log(why === 'learner' ? 'learner' : 'tutor', 'took control', { animation: s, time: +t.toFixed(1) });
    scrollTo({ top: topOfInstant(s, t) });
    sync();
  }
  async function play(id, from = 0) {
    const s = segOf(id);
    if (!s) return 'unknown: ' + id;
    unlock(id);
    if (auto) stopAuto('tutor');
    clear();
    if (innerHeight < 50) {      // hidden pane: start once it has a size
      addEventListener('resize', () => play(id, from), { once: true });
      return 'the pane is hidden or collapsed: the animation starts when it is shown';
    }
    from = Math.max(0, Math.min(from, s.duration - 0.2));
    scrollTo({ top: from > 0 ? topOfInstant(s.id, from) : topOf(firstChapter(s), 'start') });
    activate(s.id);
    const v = videos[s.id];
    v.currentTime = from;
    auto = { seg: s.id, timer: setInterval(followVideo, 100) };
    played.add(s.id);
    v.onended = () => { if (auto && auto.seg === s.id) finishAuto(); };
    log('page', 'autoplay', { animation: s.id, from: +from.toFixed(1) });
    try { await v.play(); } catch { stopAuto('tutor'); return 'autoplay blocked: the learner scrolls it'; }
    sync();
    return 'playing';
  }
  // ⏸/▶: pause where it is, or continue from the current instant to the end
  function toggle() {
    if (!activeSeg) return;
    if (auto) { stopAuto('learner'); log('learner', 'paused', { animation: activeSeg }); return; }
    const d = durationOf(activeSeg);
    const from = target < d - 0.15 ? target : 0;     // at the end, ▶ starts over
    log('learner', from ? 'continued' : 'replay', { animation: activeSeg, from: +from.toFixed(1) });
    play(activeSeg, from);
  }
  // touch the buttons only when their state changes: rewriting the icon on
  // every scroll event (10×/s during autoplay) swallows real mouse clicks
  let shown = null;
  function buttons() {
    const on = !!activeSeg;
    // the big ▶ only on the first frame of an animation not yet played (scrubbing hides it)
    const waiting = on && !auto && !played.has(activeSeg) && target < 0.2;
    const key = `${on}:${!!auto}:${waiting}`;
    if (key === shown) return;
    shown = key;
    iniciar.classList.toggle('on', waiting);
    pausa.classList.toggle('on', on);
    pausa.innerHTML = auto ? ICON_PAUSE : ICON_PLAY;
    const label = auto ? 'Pausar' : 'Continuar';
    pausa.setAttribute('aria-label', label); pausa.title = label + ' (espaço)';
    replay.classList.toggle('on', on && !auto);
  }
  // any gesture of the learner during an autoplay hands control over
  const takeOver = () => stopAuto('learner');
  addEventListener('wheel', takeOver, { passive: true });
  addEventListener('touchstart', takeOver, { passive: true });
  addEventListener('keydown', e => {
    if (e.key === ' ') { e.preventDefault(); toggle(); return; }
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) takeOver();
  });
  stage.addEventListener('click', toggle);

  // ── time → scroll ─────────────────────────────────────────────────────
  function topOf(c, where = 'end') {
    return where === 'start' ? c.sec.offsetTop + 1 : c.sec.offsetTop + c.sec.offsetHeight - 2;
  }
  function topOfInstant(seg, t) {
    const list = allCaps.filter(c => c.seg === seg);
    const c = list.find(c => t >= c.t && t < c.end) || list.at(-1);
    return c.sec.offsetTop + Math.min(1, (t - c.t) / (c.end - c.t)) * c.sec.offsetHeight;
  }
  async function scrollToTop(top) {
    const dist = Math.abs(scrollY - top);
    scrollTo({ top, behavior: 'smooth' });
    await Promise.race([new Promise(r => addEventListener('scrollend', r, { once: true })), sleep(Math.min(2500, 300 + dist / 3))]);
    sync();
  }

  // ── spotlight ─────────────────────────────────────────────────────────
  function videoBox() {
    const v = videos[activeSeg], a = (v.videoWidth || 16) / (v.videoHeight || 9);
    const W = innerWidth, H = innerHeight;
    const w = W / H > a ? H * a : W, h = W / H > a ? H : W / a;
    return { x: (W - w) / 2, y: (H - h) / 2, w, h };
  }
  function place(r) {
    const q = videoBox();
    const b = { x: q.x + r.x * q.w, y: q.y + r.y * q.h, w: r.w * q.w, h: r.h * q.h };
    Object.assign(light.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
    const lw = Math.min(380, innerWidth * .8);
    caption.style.maxWidth = lw + 'px';
    caption.style.left = Math.max(16, Math.min(b.x, innerWidth - lw - 56)) + 'px'; // 56: keep clear of the mini-map
    const below = b.y + b.h + 16, fits = below + 90 < innerHeight;
    caption.style.top = (fits ? below : Math.max(16, b.y - caption.offsetHeight - 16)) + 'px';
  }
  function clear() {
    light.classList.remove('on'); caption.classList.remove('on'); lit = null;
  }
  async function spotlight(region, text) {
    const r = typeof region === 'string' ? regions[region] : region;
    if (!r) return 'unknown region: ' + region + '. Available: ' + Object.keys(regions).join(', ');
    stopAuto('tutor');
    if (r.seg && r.t != null) {
      unlock(r.seg);
      tutorUntil = Date.now() + 3000;
      await scrollToTop(topOfInstant(r.seg, r.t + 0.05));
    }
    caption.textContent = text || '';
    caption.style.display = text ? '' : 'none';
    lit = { r, chapter: current.id };
    place(r);
    light.classList.add('on'); caption.classList.add('on');
    log('tutor', 'spotlight', { region: typeof region === 'string' ? region : 'free', text });
    return 'ok';
  }

  // ── the tutor's interface ─────────────────────────────────────────────
  window.viz = {
    animations: () => segs.map((s, i) => `${s.id}: ${s.title}${i > frontier ? ' (locked)' : ''}`),
    chapters: () => allCaps.map(c => `${c.seg} / ${c.id}: ${c.label}`),
    regions: () => Object.keys(regions),
    unlock: id => { if (idx(id) < 0) return 'unknown: ' + id; unlock(id); return 'ok'; },
    play: async (id, from) => { const r = await play(id, from || 0); return r === 'playing' ? viz.state() : r; },
    pause: () => { stopAuto('tutor'); return viz.state(); },
    // animation id → its start, paused, ▶ waiting (autoplay: true plays it); chapter id → its end (where = 'start' changes that)
    async goTo(id, opts) {
      const s = segOf(id);
      const c = s ? firstChapter(s) : allCaps.find(c => c.id === id);
      if (!c) return 'unknown: ' + id + '. Animations: ' + segs.map(s => s.id).join(', ');
      if (innerHeight < 50) return 'the pane is hidden or collapsed: show it (show_pane "preview"), then call goTo again';
      const o = typeof opts === 'string' ? { where: opts } : (opts || {});
      clear(); tutorUntil = Date.now() + 3000;
      log('tutor', 'goTo', { target: id });
      if (s && o.autoplay === true) { await play(id); return viz.state(); }
      stopAuto('tutor');
      unlock(c.seg);
      await scrollToTop(topOf(c, o.where || (s ? 'start' : 'end')));
      return viz.state();
    },
    spotlight,
    clear: () => { clear(); log('tutor', 'clear'); return 'ok'; },
    state: () => ({
      animation: activeSeg, chapter: current && current.id,
      time: +videos[activeSeg].currentTime.toFixed(2),
      autoplaying: !!auto,
      unlocked: segs.slice(0, frontier + 1).map(s => s.id),
      progress: Math.round(100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) + '%',
      viewport: innerHeight < 50 ? 'pane hidden or collapsed: show it (show_pane "preview")' : `${innerWidth}x${innerHeight}`,
      spotlight: lit ? (caption.textContent || 'no caption') : null,
      history: history.slice(-12),
    }),
  };

  // the page follows the learner's progress (a milestone recorded meanwhile)
  setInterval(async () => { const f = await readProgress(); if (f > frontier) unlock(f); }, 8000);

  // the mini-map wakes up for a moment when the page opens, then fades
  map.classList.add('acordado'); setTimeout(() => map.classList.remove('acordado'), 2200);
  // #animation-id opens at its start, paused, with ▶ waiting; #chapter-id just opens there.
  // A page opened while the pane is hidden has no height yet (every vh is 0):
  // wait for a real size, then go.
  function openAtHash() {
    const s = segs.find(s => '#' + s.id === location.hash);
    const c = s ? firstChapter(s) : allCaps.find(c => '#' + c.id === location.hash);
    if (!c) return;
    if (innerHeight < 50) { addEventListener('resize', openAtHash, { once: true }); return; }
    unlock(c.seg);
    scrollTo({ top: topOf(c, 'start') });
    sync();
  }
  addEventListener('hashchange', openAtHash);
  openAtHash();
  sync();
})();
