/* Wind-Sill PV walkthrough player.
   Each step in STEPS (steps.js) has: chapter, title, dur (s), cues [[t, text]], scene(svg, K) -> update(t).
   The player runs one step at a time; the visitor taps Next to go on. */
(function(){
  const $ = id => document.getElementById(id);
  const app = $('app'), stage = $('stage'), player = $('player');
  const S = window.STEPS;
  let i = 0, t = 0, playing = true, last = 0, update = null, ended = false, raf = 0;

  // ---------- tabs ----------
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
  function showTab(name){
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === name));
    document.querySelectorAll('.tab').forEach(s => { const on = s.id === 'tab-' + name; s.classList.toggle('on', on); s.hidden = !on; });
    if (name === 'walk') { playing = true; tick0(); } else { playing = false; }
    syncPlay();
  }

  // ---------- progress bars + index ----------
  const bars = $('bars');
  S.forEach((s, k) => { const b = document.createElement('i'); b.appendChild(document.createElement('b')); b.title = s.title; bars.appendChild(b); });
  bars.addEventListener('click', e => {
    const r = bars.getBoundingClientRect(); go(Math.floor((e.clientX - r.left) / r.width * S.length));
  });
  const list = $('indexlist'); let lastCh = null;
  S.forEach((s, k) => {
    if (s.chapter !== lastCh) { const c = document.createElement('li'); c.className = 'ch'; c.textContent = s.chapter; list.appendChild(c); lastCh = s.chapter; }
    const li = document.createElement('li'), b = document.createElement('button');
    b.innerHTML = '<span>' + (k + 1) + '</span>' + s.title; b.onclick = () => { closeIndex(); go(k); };
    li.appendChild(b); list.appendChild(li);
  });
  $('stepsbtn').onclick = () => { $('index').hidden = false; list.querySelectorAll('button').forEach((b, k) => b.classList.toggle('cur', k === i)); };
  $('closeindex').onclick = closeIndex;
  function closeIndex(){ $('index').hidden = true; }

  // ---------- step loading ----------
  function go(k, fromHash){
    k = Math.max(0, Math.min(S.length - 1, k));
    i = k; t = 0; ended = false;
    while (stage.firstChild) stage.removeChild(stage.firstChild);
    const s = S[i];
    update = s.scene(stage, window.K) || (() => {});
    $('chap').innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b> · ' + s.chapter;
    $('title').textContent = s.title;
    const cues = $('cues'); cues.innerHTML = '';
    s.cues.forEach(c => { const li = document.createElement('li'); li.textContent = c[1]; li.className = 'later'; cues.appendChild(li); });
    $('count').textContent = (i + 1) + ' / ' + S.length;
    $('back').disabled = i === 0;
    $('next').disabled = i === S.length - 1;
    $('next').classList.remove('ready');
    bars.querySelectorAll('i').forEach((b, k2) => { b.classList.toggle('done', k2 < i); b.firstChild.style.width = '0'; });
    if (!fromHash) history.replaceState(null, '', '#' + (i + 1));
    playing = true; syncPlay(); update(0); renderCues(); tick0();
    // warm the next step's images
    const n = S[i + 1]; if (n && n.pre) n.pre.forEach(src => { const im = new Image(); im.src = window.K.src(src); });
  }

  function renderCues(){
    const s = S[i], lis = $('cues').children; let cur = -1;
    s.cues.forEach((c, k) => { if (t >= c[0]) cur = k; });
    for (let k = 0; k < lis.length; k++) lis[k].className = k < cur ? 'seen' : (k === cur ? 'now' : 'later');
    const b = bars.children[i]; if (b) b.firstChild.style.width = Math.min(100, t / s.dur * 100) + '%';
  }

  // ---------- clock ----------
  function tick0(){ cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
  function tick(now){
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (playing && !ended) {
      t += dt;
      if (t >= S[i].dur) { t = S[i].dur; ended = true; $('next').classList.add('ready'); playing = false; syncPlay(true); }
      update(t); renderCues();
    }
    raf = requestAnimationFrame(tick);
  }
  function syncPlay(atEnd){
    player.classList.toggle('paused', !playing && !ended);
    $('playicon').setAttribute('d', playing ? 'M8 5v14M16 5v14' : (ended ? 'M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4' : 'M7 4l13 8-13 8z'));
    $('play').setAttribute('aria-label', playing ? 'Pause' : (ended ? 'Replay step' : 'Play'));
  }
  function toggle(){
    if (ended) { t = 0; ended = false; playing = true; $('next').classList.remove('ready'); }
    else playing = !playing;
    syncPlay(); tick0();
  }

  // ---------- inputs ----------
  $('next').onclick = () => go(i + 1);
  $('back').onclick = () => go(i - 1);
  $('play').onclick = toggle;
  let sx = 0, sy = 0, st = 0;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; st = performance.now(); });
  stage.addEventListener('pointerup', e => {
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(i + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && performance.now() - st < 400) toggle();
  });
  document.addEventListener('keydown', e => {
    if (!$('tab-walk').classList.contains('on')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(i + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(i - 1);
    else if (e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'f' || e.key === 'F') fullscreen();
    else if (e.key === 'Escape') closeIndex();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && !ended) { playing = false; syncPlay(); } });

  // ---------- full screen ----------
  // Real Fullscreen API where it exists (Android, desktop, iPad). iPhone Safari has none for pages,
  // so there we fall back to a "focus" mode that hides the header and gives the stage the screen.
  function fullscreen(){
    const d = document, el = d.documentElement;
    const isFs = d.fullscreenElement || d.webkitFullscreenElement;
    if (isFs) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) { Promise.resolve(req.call(el)).catch(() => app.classList.toggle('fs')); }
    else app.classList.toggle('fs');
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => {
    app.classList.toggle('fs', !!(document.fullscreenElement || document.webkitFullscreenElement));
  }));
  $('fsbtn').onclick = e => { e.stopPropagation(); fullscreen(); };
  $('fsbtn').addEventListener('pointerup', e => e.stopPropagation());
  $('fsbtn').addEventListener('pointerdown', e => e.stopPropagation());

  // test hook: jump to step k at time tt (seconds)
  window.__seek = (k, tt) => { go(k); t = Math.min(tt, S[i].dur - 0.001); playing = false; syncPlay(); update(t); renderCues(); };

  // ---------- start ----------
  const h = parseInt((location.hash || '').slice(1), 10);
  go(isFinite(h) ? h - 1 : 0, true);
  window.addEventListener('hashchange', () => { const k = parseInt(location.hash.slice(1), 10) - 1; if (isFinite(k) && k !== i) go(k, true); });
})();
