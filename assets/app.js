/* Wind-Sill PV · reel player.
   One step per screen. A step plays for step.dur seconds, then the next one starts.
   Swipe up / down = next / previous. Swipe left = Learn more. Tap = pause.
   A step shows assets/stills/NN-id.webp until a live scene is registered for it:
     window.SCENES[id] = (el, api) => ({ update(t, dur), slider(v01), destroy() })   // all optional */
(function(){
  const $ = id => document.getElementById(id);
  const S = window.STEPS, SC = window.SCENES = window.SCENES || {};
  const reel = $('reel'), stage = $('stage'), bars = $('bars');
  let said = false, i = 0, t = 0, playing = true, held = false, last = 0, raf = 0, scene = null, lineIdx = -1, panel = null;
  const pad = n => String(n).padStart(2, '0');
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const TILT = [64,54,43,31,21,20,21,27,38,50,62,64];

  S.forEach(s => { const b = document.createElement('i'); b.appendChild(document.createElement('b')); bars.appendChild(b); });

  function go(k, keepHash){
    k = Math.max(0, Math.min(S.length - 1, k));
    if (scene && scene.destroy) scene.destroy();
    scene = null; i = k; t = 0; held = false; said = false; lineIdx = -1; playing = true;
    const s = S[i];
    stage.innerHTML = '';
    if (window.VIDEOS && window.VIDEOS[s.id]) {
      /* prerendered animation: lighter than live 3D on phones; the clock of the player drives it */
      const v = document.createElement('video'); v.className = 'still on vid'; v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto';
      v.poster = 'assets/stills/' + pad(i + 1) + '-' + s.id + '.webp'; v.src = 'assets/video/' + pad(i + 1) + '-' + s.id + '.mp4'; stage.appendChild(v);
      /* the clip is the live stage (1300 x 2340 units, 1080 design units centred): place it exactly like the live scene, top aligned, scaled so the drawing clears the caption */
      const place = () => { const w = stage.clientWidth || 1, h = stage.clientHeight || 1, f = window.S3D_FIT ? window.S3D_FIT.place(w, h, false).s : Math.min(w / 1080, (h - 240) / 1400); v.style.cssText = 'left:' + ((w - 1300 * f) / 2).toFixed(1) + 'px;top:0;right:auto;bottom:auto;width:' + (1300 * f).toFixed(1) + 'px;height:' + (2340 * f).toFixed(1) + 'px;max-width:none;object-fit:fill'; }; place(); window.addEventListener('resize', place);
      let last = 0; v.addEventListener('loadedmetadata', () => { if (v.paused && last > 0.35 && v.seekable.length && v.seekable.end(v.seekable.length - 1) > 0.5) v.currentTime = Math.min(last, (v.duration || last) - 0.02); });
      scene = { update(tt){ last = tt; const want = playing && !panel && tt < (v.duration || 1e9) - 0.05;
          if (want && v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else if (!want && !v.paused) v.pause();
          if (v.readyState > 0 && Math.abs(v.currentTime - tt) > 0.35 && v.seekable.length && v.seekable.end(v.seekable.length - 1) >= Math.min(tt, (v.duration || tt) - 0.02) - 0.05) v.currentTime = Math.min(tt, (v.duration || tt) - 0.02); },
        destroy(){ window.removeEventListener('resize', place); v.pause(); v.removeAttribute('src'); v.load(); } };
      const nx = S[i + 1]; if (nx && window.VIDEOS[nx.id]) { const l = document.createElement('link'); l.rel = 'preload'; l.as = 'video'; l.href = 'assets/video/' + pad(i + 2) + '-' + nx.id + '.mp4'; document.head.appendChild(l); }
    }
    else if (SC[s.id]) { const el = document.createElement('div'); el.className = 'scene'; stage.appendChild(el); scene = SC[s.id](el, { step: s, hold(){ held = true; }, setSlider(v){ if (held || !s.slider) return; $('slider').value = Math.round(v * 100); sliderOut(true); }, say(name, text){ held = true; said = true; const l = $('line'); l.innerHTML = ''; const b = document.createElement('b'); b.textContent = name + '. '; l.appendChild(b); l.appendChild(document.createTextNode(text)); } }) || {}; }
    else {
      const note = document.createElement('div'); note.className = 'note';
      note.innerHTML = '<small>Animation ' + pad(i + 1) + ' · planned</small><p></p>'; note.lastChild.textContent = s.visual; stage.appendChild(note);
      const im = new Image(); im.className = 'still'; im.alt = ''; im.draggable = false;
      im.onload = () => im.classList.add('on'); im.onerror = () => note.classList.add('on');
      im.src = 'assets/stills/' + pad(i + 1) + '-' + s.id + '.webp'; stage.appendChild(im);
      scene = { update(tt, d){ im.style.transform = 'scale(' + (1 + 0.05 * tt / d).toFixed(4) + ')'; } };
    }
    reel.classList.toggle('bare', !!s.bare);
    reel.classList.toggle('dark', !!s.dark && !SC[s.id] && !(window.VIDEOS && window.VIDEOS[s.id]));
    $('chap').textContent = s.chapter;
    $('title').textContent = s.title; $('title').hidden = !!s.notitle;
    $('line').textContent = ''; 
    const sw = $('sliderwrap'); sw.hidden = !s.slider;
    if (s.slider) { $('sliderlabel').textContent = s.slider; $('slider').value = s.slider === 'Month' ? 45 : 0; sliderOut(); }
    $('prev').disabled = i === 0; $('next').disabled = i === S.length - 1;
    [...bars.children].forEach((b, k2) => { b.classList.toggle('done', k2 < i); b.firstChild.style.width = '0'; });
    if (!keepHash) history.replaceState(null, '', '#' + (i + 1));
    const n = S[i + 1]; if (n && !SC[n.id]) { const p = new Image(); p.src = 'assets/stills/' + pad(i + 2) + '-' + n.id + '.webp'; }
    fillLearn(); sync(); frame(0); start();
  }

  function sliderOut(quiet){
    const s = S[i], v = +$('slider').value / 100; let o = '';
    if (s.slider === 'Month') { const m = Math.round(v * 11); o = MONTHS[m] + ' · ' + TILT[m] + '°'; }
    else if (s.slider === 'Tilt') o = Math.round(20 + 44 * v) + '°';
    else o = Math.round(v * 100) + '%';
    $('sliderout').textContent = o;
    if (quiet !== true && scene && scene.slider) scene.slider(v);
  }
  $('slider').addEventListener('input', () => { held = true; sliderOut(); });
  ['pointerdown','pointerup','touchstart','wheel'].forEach(ev => $('sliderwrap').addEventListener(ev, e => e.stopPropagation(), { passive: true }));

  function frame(dt){
    const s = S[i];
    if (playing && !panel) t = Math.min(s.dur, t + dt);
    if (scene && scene.update) scene.update(t, s.dur);
    bars.children[i].firstChild.style.width = (t / s.dur * 100) + '%';
    const k = Math.min(s.lines.length - 1, Math.floor(t / s.dur * s.lines.length));
    if (k !== lineIdx && !said) { lineIdx = k; const el = $('line'); el.classList.add('out'); setTimeout(() => { el.textContent = s.lines[k]; el.classList.remove('out'); }, lineIdx === 0 && t < .1 ? 0 : 300); }
    if (t >= s.dur && playing && !held && !panel) { if (i < S.length - 1) go(i + 1); else { playing = false; sync(); } }
  }
  function tick(now){ const dt = Math.min(.1, (now - last) / 1000); last = now; frame(dt); raf = requestAnimationFrame(tick); }
  function start(){ cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
  function sync(){
    $('playicon').setAttribute('d', playing ? 'M8 5v14M16 5v14' : 'M7 4l13 8-13 8z');
    $('playlabel').textContent = playing ? 'Pause' : 'Play'; $('play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
  }
  function toggle(){ if (!playing && t >= S[i].dur) { t = 0; lineIdx = -1; } playing = !playing; held = false; sync(); }

  /* learn more */
  function fillLearn(){
    const s = S[i];
    $('lchap').textContent = s.chapter; $('ltitle').textContent = s.title;
    $('lbody').innerHTML = ''; s.learn.text.forEach(p => { const e = document.createElement('p'); e.textContent = p; $('lbody').appendChild(e); });
    const c = $('lcite'); c.innerHTML = '';
    if (s.learn.cite.length) { const h = document.createElement('h3'); h.textContent = 'Works cited'; c.appendChild(h); const ol = document.createElement('ol'); s.learn.cite.forEach(x => { const li = document.createElement('li'); li.textContent = x; ol.appendChild(li); }); c.appendChild(ol); }
  }
  function show(name){
    panel = name;
    $('learn').classList.toggle('on', name === 'learn'); $('learn').setAttribute('aria-hidden', name !== 'learn');
    $('posterview').classList.toggle('on', name === 'poster'); $('posterview').setAttribute('aria-hidden', name !== 'poster');
    $('rail').style.display = name ? 'none' : '';
    document.querySelectorAll('.tabs button[data-tab]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.tab === 'poster') === (name === 'poster')));
    if (name === 'learn') $('learn').scrollTop = 0;
  }
  $('learnbtn').onclick = () => show('learn'); $('learnclose').onclick = () => show(null);
  document.querySelectorAll('.tabs button[data-tab]').forEach(b => b.onclick = e => { e.stopPropagation(); show(b.dataset.tab === 'poster' ? 'poster' : null); });

  /* buttons, gestures, keys, wheel */
  const stop = e => e.stopPropagation();
  ['prev','next','learnbtn','play','fsbtn','learnclose'].forEach(id => ['pointerdown','pointerup'].forEach(ev => $(id).addEventListener(ev, stop)));
  $('next').onclick = () => go(i + 1); $('prev').onclick = () => back(); $('play').onclick = toggle;
  let sx = 0, sy = 0, st = 0, down = false;
  /* story style: tap right = next, tap left = restart (or back when already at the start), swipe up = Learn more,
     swipe down = leave full screen, press and hold = pause */
  let holdT = 0, holding = false;
  const back = () => { if (t > 1.2 && i >= 0) { t = 0; lineIdx = -1; said = false; held = false; playing = true; sync(); } else go(i - 1); };
  const inFs = () => document.fullscreenElement || document.webkitFullscreenElement;
  reel.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; st = performance.now(); down = true;
    clearTimeout(holdT); if (!panel && playing) holdT = setTimeout(() => { holding = true; playing = false; sync(); }, 350); });
  reel.addEventListener('pointermove', e => { if (down && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) clearTimeout(holdT); });
  reel.addEventListener('pointercancel', () => { clearTimeout(holdT); down = false; if (holding) { holding = false; playing = true; sync(); } });
  reel.addEventListener('pointerup', e => {
    if (!down) return; down = false; clearTimeout(holdT);
    if (holding) { holding = false; playing = true; sync(); return; }
    const dx = e.clientX - sx, dy = e.clientY - sy, ax = Math.abs(dx), ay = Math.abs(dy);
    if (panel === 'learn') { if ((dx > 60 && ax > ay * 1.3) || (dy > 70 && ay > ax * 1.3 && $('learn').scrollTop <= 0)) show(null); return; }
    if (panel) return;
    if (ay > 50 && ay > ax * 1.2) { if (dy < 0) show('learn'); else if (inFs()) fullscreen(); }
    else if (ax < 10 && ay < 10 && !e.target.closest('.top') && !e.target.closest('a')) {
      const r = reel.getBoundingClientRect(); if (e.clientX - r.left > r.width * 0.36) go(i + 1); else back();
    }
  });
  let wheelLock = 0;
  reel.addEventListener('wheel', e => { if (panel) return; e.preventDefault(); const now = performance.now(); if (now < wheelLock || Math.abs(e.deltaY) < 20) return; wheelLock = now + 700; go(i + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') return show(null);
    if (panel) { if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') show(null); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(i + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') back();
    else if (e.key === 'ArrowUp') show('learn');
    else if (e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'f' || e.key === 'F') fullscreen();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { playing = false; sync(); } });

  /* full screen: real API where available; iPhone Safari has none for pages and is already edge to edge here */
  function fullscreen(){
    const d = document, el = d.documentElement, on = d.fullscreenElement || d.webkitFullscreenElement;
    if (on) return (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) Promise.resolve(req.call(el)).catch(() => {});
  }
  $('fsbtn').onclick = e => { e.stopPropagation(); fullscreen(); };
  if (!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) $('fsbtn').style.display = 'none';

  /* poster: pinch, double tap or the buttons to zoom; scroll to pan */
  (function(){
    const box = $('pz'), inner = $('pzin'); let z = 1, d0 = 0, z0 = 1;
    function set(nz, cx, cy){
      nz = Math.max(1, Math.min(10, nz)); const r = box.getBoundingClientRect();
      cx = cx == null ? r.width / 2 : cx - r.left; cy = cy == null ? r.height / 2 : cy - r.top;
      const fx = (box.scrollLeft + cx) / (inner.offsetWidth || 1), fy = (box.scrollTop + cy) / (inner.offsetHeight || 1);
      z = nz; inner.style.width = (z * 100) + '%';
      box.scrollLeft = fx * inner.offsetWidth - cx; box.scrollTop = fy * inner.offsetHeight - cy;
    }
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    box.addEventListener('touchstart', e => { if (e.touches.length === 2) { d0 = dist(e.touches); z0 = z; } }, { passive: true });
    box.addEventListener('touchmove', e => { if (e.touches.length === 2 && d0) { e.preventDefault(); set(z0 * dist(e.touches) / d0, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2); } }, { passive: false });
    box.addEventListener('touchend', () => { d0 = 0; });
    box.addEventListener('dblclick', e => set(z > 1.5 ? 1 : 4, e.clientX, e.clientY));
    box.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); set(z * (e.deltaY < 0 ? 1.15 : 0.87), e.clientX, e.clientY); } e.stopPropagation(); }, { passive: false });
    $('zin').onclick = () => set(z * 1.6); $('zout').onclick = () => set(z / 1.6);
    ['pointerdown','pointerup'].forEach(ev => $('posterview').addEventListener(ev, e => e.stopPropagation()));
  })();

  /* full screen state: no minimise button while full screen */
  ['fullscreenchange','webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => $('app').classList.toggle('infs', !!(document.fullscreenElement || document.webkitFullscreenElement))));
  /* phones ask for full screen on the first touch (browsers only allow it from a gesture) */
  const coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  function autoFs(){ if (coarse && !(document.fullscreenElement || document.webkitFullscreenElement)) fullscreen(); }
  if (coarse) document.addEventListener('pointerup', function once(){ document.removeEventListener('pointerup', once, true); autoFs(); }, true);

  /* first visit tutorial */
  (function(){
    let seen = false; try { seen = localStorage.getItem('wsp-tut2') === '1'; } catch (e) {}
    if (seen || /[?&]notut/.test(location.search)) return;
    const el = $('tut'); el.hidden = false; panel = 'tut';
    const fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches, act = fine ? 'Click' : 'Tap';
    const TIPS = [
      ['right', 'M4 12h15M13 6l6 6-6 6', '<b>' + act + ' the right side</b> to go to the next slide'],
      ['left', 'M20 12H5M11 6l-6 6 6 6', '<b>' + act + ' the left side</b> to replay the slide or go back'],
      ['up', 'M12 20V5M6 11l6-6 6 6', fine ? '<b>Learn more</b> opens the detail behind each slide' : '<b>Swipe up</b> to learn more about a slide']
    ];
    let n = 0;
    const draw = () => { const c = TIPS[n]; el.dataset.tip = c[0]; $('tutico').innerHTML = '<svg viewBox="0 0 24 24"><path d="' + c[1] + '"/></svg>'; $('tuttext').innerHTML = c[2];
      [...$('tutdots').children].forEach((d, k) => d.classList.toggle('on', k === n)); const g = el.querySelector('.glass'); g.classList.remove('in'); void g.offsetWidth; g.classList.add('in'); };
    draw();
    ['pointerdown','pointerup','wheel'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation()));
    $('tutok').onclick = () => {
      if (n === 0) autoFs();
      if (++n < TIPS.length) return draw();
      try { localStorage.setItem('wsp-tut2', '1'); } catch (e) {}
      el.classList.add('out'); setTimeout(() => { el.hidden = true; }, 350); panel = null; t = 0; lineIdx = -1; playing = true; sync();
    };
  })();

  window.__seek = (k, tt) => { go(k); t = tt; playing = false; sync(); };
  const h = parseInt((location.hash || '').slice(1), 10);
  go(isFinite(h) ? h - 1 : 0, true);
})();
