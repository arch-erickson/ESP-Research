/* Wind-Sill PV · walkthrough steps.
   Every step draws into one SVG (viewBox 1000 x 1000) and returns update(t), t in seconds.
   Edit the text in `cues` freely; each cue appears at its time [t, "text"]. */
(function(){
const NS = 'http://www.w3.org/2000/svg';
const C = { ink:'#141414', grey:'#6e6e6e', faint:'#b5b5b5', rule:'#dedede', blue:'#7d9bb8', blueSoft:'#e3ebf3', yellow:'#e8d98f', yellowSoft:'#f6f0d4' };
const SERIF = 'Fraunces, Georgia, serif', SANS = 'Figtree, system-ui, sans-serif';
const DIM = {
  'facade':[1000,968],'logo':[240,360],'gf-hero':[1000,562],'gf-exploded':[1000,562],
  'pre-seoul':[1000,452],'pre-ny':[1000,452],'hang-install':[1000,452],'hang-power':[1000,452],'hang-parts':[1000,452],'hang-facade':[1000,452],
  'it-a':[900,942],'it-b':[900,942],'it-c':[900,937],'sweep':[1100,637],'kit':[1200,1004],'section':[1300,990],
  'det1':[1000,813],'det2':[1000,817],'det3':[800,1205],'det4':[1000,671],'tray':[1100,956],'room-bw':[1200,675],'room':[1200,675]
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const soft = x => 1 - Math.pow(1 - x, 3);
const E = (t, a, b) => ease(seg(t, a, b));
const lerp = (a, b, k) => a + (b - a) * k;

const K = {
  C, clamp, seg, ease, soft, E, lerp,
  src: n => 'assets/img/' + n + '.webp',
  el(p, tag, a = {}, txt){ const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; p.appendChild(e); return e; },
  g(p, a){ return K.el(p, 'g', a); },
  /* image by width, top-left at x,y */
  img(p, n, x, y, w){ const d = DIM[n], h = w * d[1] / d[0]; const e = K.el(p, 'image', { href: K.src(n), x, y, width: w, height: h }); e.box = { x, y, w, h }; return e; },
  /* image fitted inside a box, centred */
  fit(p, n, cx, cy, mw, mh){ const d = DIM[n], s = Math.min(mw / d[0], mh / d[1]); const w = d[0] * s, h = d[1] * s; return K.img(p, n, cx - w / 2, cy - h / 2, w); },
  text(p, x, y, s, o = {}){
    const a = { x, y, 'font-family': o.serif ? SERIF : SANS, 'font-size': o.size || 30, fill: o.fill || C.ink, 'text-anchor': o.anchor || 'start', 'font-weight': o.weight || (o.serif ? 400 : 400) };
    if (o.caps) { a['letter-spacing'] = (o.ls || 0.16) * (o.size || 30); s = s.toUpperCase(); }
    return K.el(p, 'text', a, s);
  },
  /* simple word wrap into tspans */
  wrap(p, x, y, s, max, o = {}){
    const words = s.split(' '), lines = []; let cur = '';
    words.forEach(w => { if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; });
    if (cur.trim()) lines.push(cur.trim());
    const t = K.text(p, x, y, '', o);
    lines.forEach((l, k) => K.el(t, 'tspan', { x, dy: k ? (o.lh || 1.3) * (o.size || 30) : 0 }, l));
    return t;
  },
  op(e, v){ e.setAttribute('opacity', clamp(v).toFixed(3)); return e; },
  zoom(e, cx, cy, s, dx = 0, dy = 0){ e.setAttribute('transform', `translate(${cx + dx} ${cy + dy}) scale(${s}) translate(${-cx} ${-cy})`); },
  /* line drawing reveal; give the path pathLength=1 */
  line(p, d, o = {}){ return K.el(p, 'path', { d, fill: o.fill || 'none', stroke: o.stroke || C.ink, 'stroke-width': o.w || 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 0, ...(o.marker ? { 'marker-end': 'url(#ah-' + o.marker + ')' } : {}) }); },
  draw(e, k){ e.setAttribute('stroke-dashoffset', (1 - clamp(k)).toFixed(4)); },
  inout(t, a, b, c, d){ return E(t, a, b) * (1 - E(t, c, d)); },
  defs(svg){
    const d = K.el(svg, 'defs');
    const hp = K.el(d, 'pattern', { id: 'hatch', width: 12, height: 12, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
    K.el(hp, 'line', { x1: 0, y1: 0, x2: 0, y2: 12, stroke: '#c9c9c9', 'stroke-width': 1.2 });
    const sp = K.el(d, 'pattern', { id: 'stone', width: 10, height: 10, patternUnits: 'userSpaceOnUse' });
    K.el(sp, 'circle', { cx: 3, cy: 3, r: 1, fill: '#c4c4c4' }); K.el(sp, 'circle', { cx: 8, cy: 7, r: .8, fill: '#d0d0d0' });
    [['blue', C.blue], ['ink', C.ink], ['yellow', '#cdb95a'], ['grey', C.grey]].forEach(([n, c]) => {
      const m = K.el(d, 'marker', { id: 'ah-' + n, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
      K.el(m, 'path', { d: 'M0 0L10 5L0 10z', fill: c });
    });
    return d;
  },
  arrow(p, x1, y1, x2, y2, col, w = 3){ return K.el(p, 'line', { x1, y1, x2, y2, stroke: col === 'yellow' ? '#cdb95a' : (C[col] || col), 'stroke-width': w, 'marker-end': 'url(#ah-' + col + ')' }); },
  num(n, dec = 0){ return n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
};
window.K = K;

/* window section used by the sun and load steps: wall, stone sill, stool, tray, hinge */
function section(svg, ox, oy){
  const g = K.g(svg);
  // interior: stool + tray (simple, interior tray only; exterior covers not shown)
  K.el(g, 'rect', { x: ox - 230, y: oy + 2, width: 230, height: 18, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
  K.el(g, 'rect', { x: ox - 220, y: oy - 58, width: 200, height: 60, rx: 10, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
  K.text(g, ox - 120, oy - 22, 'tray', { size: 22, anchor: 'middle', fill: C.grey, caps: true });
  // window sash above
  K.el(g, 'rect', { x: ox + 10, y: oy - 200, width: 26, height: 200, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 });
  K.el(g, 'line', { x1: ox + 23, y1: oy - 190, x2: ox + 23, y2: oy - 10, stroke: C.faint, 'stroke-width': 1 });
  // brick wall below (section cut, hatched)
  K.el(g, 'rect', { x: ox, y: oy + 20, width: 120, height: 470, fill: 'url(#hatch)', stroke: C.ink, 'stroke-width': 1.5 });
  // stone sill (section cut)
  K.el(g, 'path', { d: `M${ox} ${oy + 20} L${ox} ${oy - 4} L${ox + 150} ${oy + 6} L${ox + 150} ${oy + 30} L${ox + 120} ${oy + 30} L${ox + 120} ${oy + 20}Z`, fill: 'url(#stone)', stroke: C.ink, 'stroke-width': 1.5 });
  K.text(g, ox + 60, oy + 525, 'brick wall', { size: 22, anchor: 'middle', fill: C.grey, caps: true });
  K.text(g, ox - 115, oy + 60, 'room', { size: 22, anchor: 'middle', fill: C.grey, caps: true });
  return g;
}
/* panel hanging from a hinge, angle theta below horizontal (deg); returns updater */
function panel(svg, hx, hy, L){
  const g = K.g(svg);
  const frame = K.el(g, 'line', { x1: hx, y1: hy, x2: hx + L, y2: hy, stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'butt' });
  const glass = K.el(g, 'line', { x1: hx, y1: hy, x2: hx + L, y2: hy, stroke: C.blue, 'stroke-width': 3 });
  const hinge = K.el(g, 'circle', { cx: hx, cy: hy, r: 9, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
  const set = th => {
    const r = th * Math.PI / 180, x2 = hx + L * Math.cos(r), y2 = hy + L * Math.sin(r);
    const nx = -Math.sin(r) * 8, ny = Math.cos(r) * -8; // glass on the upper face
    frame.setAttribute('x2', x2); frame.setAttribute('y2', y2);
    glass.setAttribute('x1', hx + nx * .9); glass.setAttribute('y1', hy + ny * .9); glass.setAttribute('x2', x2 + nx * .9); glass.setAttribute('y2', y2 + ny * .9);
    return { x2, y2, r };
  };
  set(30);
  return { g, set };
}

const STEPS = [];
const add = s => STEPS.push(s);

/* ---------------------------------------------------------------- 1 */
add({ chapter: 'Introduction', title: 'Wind-Sill PV', dur: 12, pre: ['facade'],
  cues: [[0, 'A small solar panel that clamps to an ordinary New York window, installed from inside with no drilling.'],
         [4, 'This walkthrough tells how we got there: the problem, two ideas that changed, three iterations, the engineering checks, and what the design delivers.'],
         [8, 'Tap Next to go one step at a time. Tap the drawing to pause.']],
  scene(svg){
    K.defs(svg);
    const g = K.g(svg); const im = K.img(g, 'facade', 90, 150, 820);
    const t1 = K.text(svg, 500, 95, 'Wind-Sill PV', { serif: true, size: 76, anchor: 'middle', weight: 900 });
    const hl = [[.15, .395, .155, .08], [.705, .395, .155, .08], [.15, .815, .155, .08], [.705, .815, .155, .08]].map(([x, y, w, h]) =>
      K.el(g, 'rect', { x: 90 + x * 820, y: 150 + y * 794, width: w * 820, height: h * 794, fill: C.yellow, opacity: 0, style: 'mix-blend-mode:multiply' }));
    return t => {
      K.op(im, E(t, 0, 1.5)); K.op(t1, E(t, .5, 2));
      K.zoom(g, 500, 560, lerp(1.0, 1.06, seg(t, 0, 12)));
      hl.forEach((r, k) => K.op(r, .75 * E(t, 3 + k * .7, 4 + k * .7)));
    };
  } });

/* ---------------------------------------------------------------- 2 */
add({ chapter: 'The problem', title: 'Most New Yorkers rent', dur: 16, pre: ['gf-hero'],
  cues: [[0, 'About two in three New York households rent their home (U.S. Census, ACS 2023).'],
         [4, 'Renters do not control the roof, and most walk-ups have no balcony, so rooftop and balcony solar are out of reach.'],
         [9, 'But every apartment has windows. Could the window itself make power?']],
  scene(svg){
    K.defs(svg);
    const g = K.g(svg); const im = K.img(g, 'facade', 110, 230, 780); const H = 780 * 968 / 1000;
    const big = K.text(svg, 500, 130, '2 in 3', { serif: true, size: 110, anchor: 'middle', weight: 900 });
    const sub = K.text(svg, 500, 185, 'NYC households rent', { size: 28, anchor: 'middle', caps: true, fill: C.grey });
    const roof = K.el(g, 'rect', { x: 110, y: 230, width: 780, height: H * .09, fill: C.grey, opacity: 0, style: 'mix-blend-mode:multiply' });
    const roofT = K.text(g, 500, 230 + H * .055, "roof · the owner's", { size: 26, anchor: 'middle', caps: true, fill: '#fff' });
    const win = [[.165, .2, .135, .2], [.72, .2, .13, .2], [.165, .6, .135, .2], [.72, .6, .13, .2]].map(([x, y, w, h]) =>
      K.el(g, 'rect', { x: 110 + x * 780, y: 230 + y * H, width: w * 780, height: h * H, fill: C.blue, opacity: 0, style: 'mix-blend-mode:multiply' }));
    return t => {
      K.op(im, .35 + .65 * E(t, 0, 1.2) * (1 - .45 * E(t, 3.5, 5)));
      K.op(big, E(t, .3, 1.5)); K.op(sub, E(t, .8, 2));
      K.op(roof, .55 * K.inout(t, 4, 5, 8.5, 9.5)); K.op(roofT, K.inout(t, 4.3, 5.3, 8.5, 9.5));
      win.forEach((r, k) => K.op(r, .55 * E(t, 9.5 + k * .8, 10.5 + k * .8)));
      K.zoom(g, 500, 600, lerp(1, 1.05, seg(t, 0, 16)));
    };
  } });

/* ---------------------------------------------------------------- 3 */
add({ chapter: 'Two ideas that changed', title: 'First idea: Generating Facades', dur: 16, pre: ['gf-exploded', 'pre-seoul'],
  cues: [[0, 'Our first concept (October 2026): modular solar panels built into the facade, tracking the sun on a frame.'],
         [6, 'It worked as a building system: frames, motors, panels and cables for a whole wall.'],
         [11, 'But it needed the owner, scaffolding and a full renovation. A renter could never install it, so we started over at the scale of one window.']],
  scene(svg){
    const g = K.g(svg);
    const a = K.fit(g, 'gf-hero', 500, 470, 980, 700), b = K.fit(g, 'gf-exploded', 500, 470, 980, 700);
    const tag = K.text(svg, 40, 120, 'October 2026 · concept 1', { size: 26, caps: true, fill: C.grey });
    const veil = K.el(svg, 'rect', { x: 0, y: 150, width: 1000, height: 700, fill: '#fff', opacity: 0 });
    const q = K.text(svg, 500, 470, 'too big for one renter', { serif: true, size: 64, anchor: 'middle' });
    const q2 = K.text(svg, 500, 530, 'owner · scaffolding · renovation', { size: 26, anchor: 'middle', caps: true, fill: C.grey });
    return t => {
      K.op(a, E(t, 0, 1.2) * (1 - E(t, 6, 7.5))); K.op(b, E(t, 6, 7.5));
      K.zoom(g, 500, 470, lerp(1, 1.08, seg(t, 0, 16)));
      K.op(tag, E(t, .5, 1.5)); K.op(veil, .8 * E(t, 11, 12.2)); K.op(q, E(t, 11.5, 12.7)); K.op(q2, E(t, 12, 13.2));
    };
  } });

/* ---------------------------------------------------------------- 4 */
add({ chapter: 'Two ideas that changed', title: 'Learning from small solar', dur: 18, pre: ['pre-ny', 'hang-install'],
  cues: [[0, 'Barcelona: Low-tech Magazine ran an off-grid home office from small panels on window sills (De Decker, 2016).'],
         [5, "Seoul: the city's mini solar program puts small panels on apartment balcony railings."],
         [10, 'Germany: plug-in "balcony power plants", made easier by Solarpaket I in 2024.'],
         [14, 'The lesson: small, owner-free, plug-and-use. New York walk-ups rarely have balconies, but every one has window sills.']],
  scene(svg){
    K.defs(svg);
    const P = [['Barcelona', 'window-sill panels power a home office'], ['Seoul', 'mini solar on balcony railings'], ['Germany', 'plug-in balcony solar'], ['New York', 'the window sill']];
    const xs = [140, 380, 620, 860];
    K.el(svg, 'line', { x1: 140, y1: 120, x2: 860, y2: 120, stroke: C.rule, 'stroke-width': 2 });
    const prog = K.el(svg, 'line', { x1: 140, y1: 120, x2: 140, y2: 120, stroke: C.blue, 'stroke-width': 3 });
    const dots = xs.map(x => K.el(svg, 'circle', { cx: x, cy: 120, r: 10, fill: '#fff', stroke: C.ink, 'stroke-width': 2 }));
    xs.forEach((x, k) => K.text(svg, x, 175, P[k][0], { size: 24, anchor: 'middle', caps: true, fill: k === 3 ? C.ink : C.grey }));
    const names = P.map((p, k) => K.text(svg, 500, 300, p[0], { serif: true, size: 80, anchor: 'middle' }));
    const lines = P.map((p, k) => K.text(svg, 500, 360, p[1], { size: 30, anchor: 'middle', fill: C.grey }));
    const seoul = K.fit(svg, 'pre-seoul', 500, 650, 1000, 480), ny = K.fit(svg, 'pre-ny', 500, 650, 1000, 480);
    // Barcelona + Germany: drawn diagrams (placeholders for real precedent photos)
    const bcn = K.g(svg), ger = K.g(svg);
    // Barcelona: window with a small panel on the sill feeding a battery and laptop
    K.el(bcn, 'rect', { x: 380, y: 450, width: 240, height: 300, fill: 'none', stroke: C.ink, 'stroke-width': 2 });
    K.el(bcn, 'line', { x1: 380, y1: 600, x2: 620, y2: 600, stroke: C.ink, 'stroke-width': 1.5 });
    K.el(bcn, 'rect', { x: 360, y: 750, width: 280, height: 16, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    K.el(bcn, 'path', { d: 'M400 748 L470 700 L600 700 L530 748Z', fill: C.blueSoft, stroke: C.ink, 'stroke-width': 2 });
    const bw = K.line(bcn, 'M560 760 C 600 830, 680 840, 720 840', { stroke: C.blue, w: 2.5 });
    K.el(bcn, 'rect', { x: 720, y: 815, width: 70, height: 45, rx: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    K.text(bcn, 755, 895, '12 V', { size: 22, anchor: 'middle', caps: true, fill: C.grey });
    // Germany: balcony rail with a panel and a plug
    K.el(ger, 'rect', { x: 300, y: 560, width: 400, height: 210, fill: 'none', stroke: C.ink, 'stroke-width': 2 });
    for (let x = 320; x < 700; x += 30) K.el(ger, 'line', { x1: x, y1: 560, x2: x, y2: 770, stroke: C.faint, 'stroke-width': 1.5 });
    K.el(ger, 'rect', { x: 330, y: 580, width: 340, height: 170, fill: C.blueSoft, stroke: C.ink, 'stroke-width': 2 });
    for (let x = 330 + 340 / 6; x < 669; x += 340 / 6) K.el(ger, 'line', { x1: x, y1: 580, x2: x, y2: 750, stroke: C.blue, 'stroke-width': 1 });
    const gw = K.line(ger, 'M670 700 C 760 700, 780 640, 800 600', { stroke: C.blue, w: 2.5 });
    K.el(ger, 'rect', { x: 785, y: 560, width: 40, height: 40, rx: 6, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    K.text(ger, 805, 535, 'socket', { size: 22, anchor: 'middle', caps: true, fill: C.grey });
    const W = [[0, 5], [5, 10], [10, 14], [14, 99]];
    return t => {
      const cur = W.findIndex(([a, b]) => t >= a && t < b);
      K.op(prog, 1); prog.setAttribute('x2', lerp(140, 860, clamp(t / 15)));
      dots.forEach((d, k) => d.setAttribute('fill', t >= W[k][0] ? (k === 3 ? C.yellow : C.blue) : '#fff'));
      names.forEach((n, k) => K.op(n, K.inout(t, W[k][0], W[k][0] + .7, W[k][1] - .5, W[k][1])));
      lines.forEach((n, k) => K.op(n, K.inout(t, W[k][0] + .3, W[k][0] + 1, W[k][1] - .5, W[k][1])));
      K.op(bcn, K.inout(t, .5, 1.5, 4.5, 5)); K.draw(bw, seg(t, 1.5, 3.5));
      K.op(seoul, K.inout(t, 5.3, 6.3, 9.5, 10)); K.zoom(seoul, 500, 650, lerp(1, 1.06, seg(t, 5, 10)));
      K.op(ger, K.inout(t, 10.3, 11.3, 13.5, 14)); K.draw(gw, seg(t, 11, 12.5));
      K.op(ny, E(t, 14.3, 15.3)); K.zoom(ny, 500, 650, lerp(1, 1.05, seg(t, 14, 18)));
    };
  } });

/* ---------------------------------------------------------------- 5 */
add({ chapter: 'Two ideas that changed', title: 'Second idea: a panel at the window', dur: 16, pre: ['hang-power', 'hang-facade'],
  cues: [[0, 'November 2026: a panel hooked over the window sill, outside, charging a battery the renter buys.'],
         [6, 'The battery powers what a room needs: a lamp, a fan, a phone.'],
         [11, 'Window by window, a whole building could take part without the owner rebuilding anything. The open questions: how does it hold without drilling, and how do you tilt it from inside?']],
  scene(svg){
    const g = K.g(svg);
    const a = K.fit(g, 'hang-install', 500, 500, 1000, 640), b = K.fit(g, 'hang-power', 500, 500, 1000, 640), c = K.fit(g, 'hang-facade', 500, 500, 1000, 640);
    const tag = K.text(svg, 40, 140, 'November 2026 · concept 2', { size: 26, caps: true, fill: C.grey });
    const q = K.wrap(svg, 500, 860, 'How does it hold? How does it tilt from inside?', 34, { serif: true, size: 40, anchor: 'middle' });
    return t => {
      K.op(a, E(t, 0, 1) * (1 - E(t, 6, 7))); K.op(b, E(t, 6, 7) * (1 - E(t, 11, 12))); K.op(c, E(t, 11, 12));
      K.zoom(g, 500, 500, lerp(1, 1.06, (t % 5.5) / 5.5 * .3 + seg(t, 0, 16) * .7));
      K.op(tag, E(t, .3, 1.3)); K.op(q, E(t, 13, 14));
    };
  } });

/* ---------------------------------------------------------------- 6 */
add({ chapter: 'How we worked', title: 'Design and engineering in one loop', dur: 16,
  cues: [[0, 'Two disciplines worked side by side: architecture (Erickson) and structural engineering (Cindi).'],
         [2, 'Research through design: precedents, sun study, sketches, a 3D model and iterations.'],
         [6, 'Where they overlap, decisions are shared: form, joints, loads and sizes.'],
         [9, 'Research through engineering: design wind, materials, load path, sizing parts and checking them, and then back to design.']],
  scene(svg){
    K.defs(svg);
    const L = K.el(svg, 'circle', { cx: 380, cy: 520, r: 300, fill: C.blueSoft, opacity: 0 });
    const R = K.el(svg, 'circle', { cx: 620, cy: 520, r: 300, fill: C.yellowSoft, opacity: 0, style: 'mix-blend-mode:multiply' });
    const h1 = K.text(svg, 60, 120, 'Research through design', { size: 26, caps: true, weight: 600 });
    const h1b = K.text(svg, 60, 155, 'architecture · Erickson Cabrera', { size: 22, fill: C.grey });
    const h2 = K.text(svg, 940, 905, 'Research through engineering', { size: 26, caps: true, weight: 600, anchor: 'end' });
    const h2b = K.text(svg, 940, 940, 'structure · Cindi Sosa', { size: 22, fill: C.grey, anchor: 'end' });
    const mk = (arr) => arr.map(([x, y, s]) => { const gg = K.g(svg); K.el(gg, 'circle', { cx: x, cy: y - 34, r: 6, fill: C.ink }); K.text(gg, x, y, s, { size: 26, anchor: 'middle' }); K.op(gg, 0); return gg; });
    const left = mk([[230, 360, 'precedents'], [160, 470, 'sun study'], [160, 590, 'sketch'], [220, 700, '3D model'], [330, 800, 'iteration']]);
    const mid = mk([[500, 380, 'form'], [500, 470, 'joints'], [500, 560, 'loads'], [500, 650, 'sizes']]);
    const right = mk([[780, 360, 'design wind'], [850, 470, 'materials'], [850, 590, 'load path'], [780, 700, 'size parts'], [670, 800, 'check']]);
    const aL = K.line(svg, 'M 300 200 A 330 330 0 0 0 120 700', { stroke: C.blue, w: 4, marker: 'blue' });
    const aR = K.line(svg, 'M 700 840 A 330 330 0 0 0 880 340', { stroke: '#cdb95a', w: 4, marker: 'yellow' });
    const dot = K.el(svg, 'circle', { r: 9, fill: C.ink, opacity: 0 });
    return t => {
      K.op(L, E(t, 0, 1.2)); K.op(R, E(t, .4, 1.6)); [h1, h1b].forEach(e => K.op(e, E(t, .3, 1.3))); [h2, h2b].forEach(e => K.op(e, E(t, .7, 1.7)));
      left.forEach((e, k) => K.op(e, E(t, 2 + k * .7, 2.6 + k * .7)));
      mid.forEach((e, k) => K.op(e, E(t, 6 + k * .6, 6.6 + k * .6)));
      right.forEach((e, k) => K.op(e, E(t, 9 + k * .7, 9.6 + k * .7)));
      K.draw(aL, seg(t, 2, 6)); K.draw(aR, seg(t, 9, 13));
      // a dot running the figure-eight between the two methods
      if (t > 13) { const u = (t - 13) / 3 * Math.PI * 2; K.op(dot, E(t, 13, 13.5));
        dot.setAttribute('cx', 500 + 300 * Math.sin(u)); dot.setAttribute('cy', 520 + 180 * Math.sin(u) * Math.cos(u)); }
    };
  } });

/* ---------------------------------------------------------------- 7 */
add({ chapter: 'Designing it', title: 'Following the sun, month by month', dur: 18,
  cues: [[0, 'The panel hangs from a hinge just under the stone sill and tilts out toward the street.'],
         [2, 'June: the noon sun is high (73°), so the panel lies almost flat at 20°.'],
         [7, 'March and September: sun at 49°, panel at 43°.'],
         [12, 'December: the sun is low (26°), so the panel tilts down to 64° to face it.'],
         [16, 'Keeping the sun close to square on the glass every month is what lets a small window panel compete with a roof.']],
  scene(svg){
    K.defs(svg);
    const ox = 330, oy = 430, hx = ox + 150, hy = oy + 40, L = 300;
    const sec = section(svg, ox, oy);
    const ghosts = [20, 43, 64].map(th => { const r = th * Math.PI / 180; return K.el(svg, 'line', { x1: hx, y1: hy, x2: hx + L * Math.cos(r), y2: hy + L * Math.sin(r), stroke: C.ink, 'stroke-width': 11, opacity: 0 }); });
    const P = panel(svg, hx, hy, L);
    const rays = [0, 1, 2].map(() => K.el(svg, 'line', { stroke: '#cdb95a', 'stroke-width': 2.5, 'stroke-dasharray': '10 8' }));
    const sq = K.el(svg, 'path', { fill: 'none', stroke: C.ink, 'stroke-width': 1.5 });
    const sun = K.el(svg, 'circle', { r: 30, fill: C.yellow });
    const arc = K.el(svg, 'path', { fill: 'none', stroke: C.grey, 'stroke-width': 1.5 });
    const ang = K.text(svg, 0, 0, '', { size: 30, weight: 600 });
    K.el(svg, 'line', { x1: hx, y1: hy, x2: hx + 120, y2: hy, stroke: C.grey, 'stroke-width': 1, 'stroke-dasharray': '4 5' });
    const month = K.text(svg, 40, 100, '', { serif: true, size: 60 });
    const alt = K.text(svg, 40, 150, '', { size: 26, caps: true, fill: C.grey });
    const K3 = [[20, 73, 'June'], [43, 49, 'March · September'], [64, 26, 'December']];
    return t => {
      K.op(sec, E(t, 0, 1.2));
      let k = t < 6.5 ? 0 : t < 11.5 ? 1 : 2;
      const m1 = E(t, 6, 7.5), m2 = E(t, 11, 12.5);
      const th = lerp(lerp(30, 20, E(t, 1, 2.5)), lerp(43, 64, m2), m1 > 0 ? m1 : 0) * 1;
      const thv = t < 6 ? lerp(30, 20, E(t, 1, 2.5)) : (t < 11 ? lerp(20, 43, m1) : lerp(43, 64, m2));
      const al = t < 6 ? 73 : (t < 11 ? lerp(73, 49, m1) : lerp(49, 26, m2));
      const p = P.set(thv);
      // sun along the direction (cos al, -sin al) from the panel centre
      const cx = (hx + p.x2) / 2, cy = (hy + p.y2) / 2, a = al * Math.PI / 180, R = 330;
      const sx = cx + R * Math.cos(a), sy = cy - R * Math.sin(a);
      sun.setAttribute('cx', sx); sun.setAttribute('cy', sy); K.op(sun, E(t, 1, 2));
      const ux = Math.cos(a), uy = -Math.sin(a), px = (p.x2 - hx) / L, py = (p.y2 - hy) / L;
      [-.3, 0, .3].forEach((f, j) => {
        const tx = cx + px * L * f, ty = cy + py * L * f;
        const r = rays[j]; r.setAttribute('x1', tx + ux * (R - 40)); r.setAttribute('y1', ty + uy * (R - 40)); r.setAttribute('x2', tx); r.setAttribute('y2', ty - 8);
        K.op(r, E(t, 1.5, 2.5));
      });
      // right-angle mark: the ray meets the glass nearly square
      const s = 18; const bx = cx, by = cy - 8;
      sq.setAttribute('d', `M${bx + px * s} ${by + py * s} L${bx + px * s + ux * s} ${by + py * s + uy * s} L${bx + ux * s} ${by + uy * s}`); K.op(sq, E(t, 2.5, 3.5));
      const r0 = 100, rr = thv * Math.PI / 180;
      arc.setAttribute('d', `M${hx + r0} ${hy} A ${r0} ${r0} 0 0 1 ${hx + r0 * Math.cos(rr)} ${hy + r0 * Math.sin(rr)}`);
      const hb = rr / 2; ang.setAttribute('x', hx + 150 * Math.cos(hb) - 4); ang.setAttribute('y', hy + 150 * Math.sin(hb) + 12); ang.textContent = Math.round(thv) + '°';
      month.textContent = K3[k][2]; alt.textContent = 'noon sun ' + Math.round(al) + '° · panel ' + Math.round(thv) + '°';
      K.op(month, E(t, 1.5, 2.5)); K.op(alt, E(t, 1.5, 2.5));
      ghosts.forEach((gl, j) => K.op(gl, .18 * E(t, 16, 17)));
    };
  } });

/* ---------------------------------------------------------------- 8 */
add({ chapter: 'Designing it', title: 'Three iterations, one choice', dur: 18, pre: ['it-a', 'it-b', 'it-c'],
  cues: [[0, 'A · Hook-on ladder: J-hooks over a fixed hinge bar, with the screw drive from earlier tests.'],
         [5, 'B · One centreline push bar, link and lever, with no crossbar. Fewer parts, but all the load on one line.'],
         [10, "C · One folded plate per side does the hook, wall leg, pad and hinge ear at once; the frame's top tube is the hinge."],
         [14, 'We developed C: the fewest parts, the load split to both sides, and every adjustment reachable from inside.']],
  scene(svg){
    const D = [['it-a', 'A', 'hook ladder'], ['it-b', 'B', 'push bar'], ['it-c', 'C', 'side plates']];
    const disc = K.el(svg, 'circle', { cx: 770, cy: 560, r: 0, fill: C.yellowSoft });
    const big = D.map(([n]) => K.fit(svg, n, 500, 560, 780, 780));
    const let_ = D.map(([, l, s]) => { const gg = K.g(svg); K.text(gg, 60, 160, l, { serif: true, size: 120, weight: 900 }); K.text(gg, 150, 150, s, { size: 28, caps: true, fill: C.grey }); return gg; });
    const small = D.map(([n], k) => K.fit(svg, n, 170 + k * 300, 560, 290, 330));
    const lab = D.map(([, l, s], k) => { const gg = K.g(svg); K.text(gg, 170 + k * 300, 800, l, { serif: true, size: 54, anchor: 'middle', weight: 900, fill: k === 2 ? C.ink : C.grey }); K.text(gg, 170 + k * 300, 845, s, { size: 24, anchor: 'middle', caps: true, fill: k === 2 ? C.ink : C.grey }); return gg; });
    return t => {
      [0, 5, 10].forEach((a, k) => { K.op(big[k], K.inout(t, a, a + 1, a + 4.5, a + 5)); K.op(let_[k], K.inout(t, a + .2, a + 1, a + 4.5, a + 5));
        K.zoom(big[k], 500, 560, lerp(.96, 1.04, seg(t, a, a + 5))); });
      small.forEach((s, k) => K.op(s, E(t, 14 + k * .3, 15 + k * .3) * (k === 2 ? 1 : .45)));
      lab.forEach((s, k) => K.op(s, E(t, 14.5, 15.5)));
      disc.setAttribute('r', 175 * E(t, 15.5, 16.8));
    };
  } });

/* ---------------------------------------------------------------- 9 */
add({ chapter: 'Designing it', title: 'The window is the structure', dur: 16, pre: ['det3', 'det4'],
  cues: [[0, 'Renters cannot drill into the facade, and most New York interior stools are flat, so hooks would not hold.'],
         [4, 'Stool clamp: a jaw reaches under the stool edge and a thumb screw presses a padded bar up. Nothing is screwed in.'],
         [9, "Side bracket and wall pad: the panel's weight and the wind push back into the brick below the sill."],
         [13, 'The stool and the stone sill already exist at every walk-up window. They carry the kit.']],
  scene(svg){
    const n = K.text(svg, 500, 170, '0', { serif: true, size: 150, anchor: 'middle', weight: 900 });
    const nl = K.text(svg, 500, 220, 'holes drilled', { size: 28, anchor: 'middle', caps: true, fill: C.grey });
    const a = K.fit(svg, 'det3', 250, 580, 380, 560), b = K.fit(svg, 'det4', 690, 580, 560, 460);
    const la = K.text(svg, 250, 900, 'stool clamp', { size: 24, anchor: 'middle', caps: true });
    const lb = K.text(svg, 690, 900, 'side bracket + wall pad', { size: 24, anchor: 'middle', caps: true });
    return t => {
      K.op(n, E(t, 0, 1)); K.op(nl, E(t, .4, 1.4));
      K.op(a, E(t, 4, 5.2)); a.setAttribute('transform', `translate(0 ${lerp(40, 0, soft(seg(t, 4, 5.5)))})`); K.op(la, E(t, 4.5, 5.5));
      K.op(b, E(t, 9, 10.2)); b.setAttribute('transform', `translate(0 ${lerp(40, 0, soft(seg(t, 9, 10.5)))})`); K.op(lb, E(t, 9.5, 10.5));
    };
  } });

/* ---------------------------------------------------------------- 10 */
add({ chapter: 'Checking it', title: 'Wind, not weight, governs', dur: 18,
  cues: [[0, 'The panel itself is light, about 14 lb. What it has to survive is wind and snow.'],
         [2, 'Design wind for New York (ASCE 7-22): 116 mph gives 41 psf, acting square to the panel.'],
         [7, 'Wind can also pull: suction lifts the panel, so every joint must work in both directions.'],
         [10, 'Snow: 35 psf straight down. It matters only when the panel is flat, so the winter tilt is a safety rule as well as an energy choice.'],
         [15, '41 psf of wind is what sizes the clamps and the plate beams.']],
  scene(svg){
    K.defs(svg);
    const ox = 230, oy = 330, hx = ox + 150, hy = oy + 40, L = 340, th = 43, r = th * Math.PI / 180;
    section(svg, ox, oy);
    const P = panel(svg, hx, hy, L); P.set(th);
    const px = Math.cos(r), py = Math.sin(r), nx = Math.sin(r), ny = -Math.cos(r); // n = outward normal of the glass face
    const wind = [], snow = [];
    for (let k = 0; k < 6; k++) { const f = .12 + k * .15; wind.push({ x: hx + px * L * f + nx * 12, y: hy + py * L * f + ny * 12, e: K.el(svg, 'line', { stroke: C.blue, 'stroke-width': 4, 'marker-end': 'url(#ah-blue)' }) }); }
    for (let k = 0; k < 6; k++) { const f = .12 + k * .15; snow.push({ x: hx + px * L * f, y: hy + py * L * f - 12, e: K.el(svg, 'line', { stroke: '#cdb95a', 'stroke-width': 4, 'marker-end': 'url(#ah-yellow)' }) }); }
    const wt = K.text(svg, 960, 150, 'W = 41 psf', { serif: true, size: 54, anchor: 'end' });
    const wt2 = K.text(svg, 960, 190, '90° to the panel', { size: 24, anchor: 'end', caps: true, fill: C.grey });
    const st = K.text(svg, 960, 260, 'S = 35 psf', { serif: true, size: 54, anchor: 'end' });
    const st2 = K.text(svg, 960, 300, 'straight down', { size: 24, anchor: 'end', caps: true, fill: C.grey });
    const f1 = K.g(svg); K.text(f1, 960, 760, 'qh = 0.00256 · Kh · Kzt · Kd · Ke · V²', { size: 28, fill: C.grey, anchor: 'end' }); K.text(f1, 960, 800, '= 0.0030464 × 13,456 = 41 psf', { size: 28, fill: C.ink, anchor: 'end' });
    const f2 = K.g(svg); K.text(f2, 960, 870, 'pf = 0.7 · Ce · Ct · pg', { size: 28, fill: C.grey, anchor: 'end' }); K.text(f2, 960, 910, '= 0.756 × 46 = 34.8 ≈ 35 psf', { size: 28, fill: C.ink, anchor: 'end' });
    const wtl = K.text(svg, 0, 0, 'self-weight ≈ 14 lb', { size: 22, caps: true, fill: C.grey });
    const w0 = K.el(svg, 'line', { stroke: C.grey, 'stroke-width': 3, 'marker-end': 'url(#ah-grey)' });
    const cx = hx + px * L * .5, cy = hy + py * L * .5;
    w0.setAttribute('x1', cx); w0.setAttribute('y1', cy + 10); w0.setAttribute('x2', cx); w0.setAttribute('y2', cy + 60);
    wtl.setAttribute('x', cx - 20); wtl.setAttribute('y', cy + 95); wtl.setAttribute('text-anchor', 'end');
    return t => {
      K.op(w0, K.inout(t, .3, 1, 1.8, 2.3)); K.op(wtl, K.inout(t, .3, 1, 1.8, 2.3));
      // pressure (2-7s) pushes in; suction (7-10) reverses; arrows pulse along their length
      const on = E(t, 2, 2.8) * (1 - E(t, 10, 10.6)) + E(t, 15, 15.6);
      const suction = t > 7 && t < 10;
      const pulse = (t * 1.2) % 1, len = 110;
      wind.forEach(w => {
        const o = suction ? lerp(10, 60, pulse) : lerp(60, 10, pulse);
        const a1 = suction ? o : o + len, a2 = suction ? o + len : o;
        w.e.setAttribute('x1', w.x + nx * a1); w.e.setAttribute('y1', w.y + ny * a1); w.e.setAttribute('x2', w.x + nx * a2); w.e.setAttribute('y2', w.y + ny * a2);
        K.op(w.e, on * (pulse < .85 ? 1 : (1 - pulse) / .15));
      });
      const son = E(t, 10.3, 11) * (1 - E(t, 15, 15.4));
      snow.forEach(s => { const o = lerp(90, 20, pulse); s.e.setAttribute('x1', s.x); s.e.setAttribute('y1', s.y - o - 80); s.e.setAttribute('x2', s.x); s.e.setAttribute('y2', s.y - o); K.op(s.e, son * (pulse < .85 ? 1 : (1 - pulse) / .15)); });
      K.op(wt, E(t, 2, 3)); K.op(wt2, E(t, 2.3, 3.3)); K.op(f1, E(t, 3, 4));
      wt2.textContent = suction ? 'suction · can lift it' : '90° to the panel';
      K.op(st, E(t, 10.3, 11.3)); K.op(st2, E(t, 10.6, 11.6)); K.op(f2, E(t, 11, 12));
    };
  } });

/* ---------------------------------------------------------------- 11 */
add({ chapter: 'Checking it', title: 'Following the load to the wall', dur: 18, pre: ['section'],
  cues: [[0, 'Load path: panel, frame, levers and hinge, steel side plates, then the stool clamp and wall pad into the building.'],
         [7, 'Each side plate is a ¼ × 2 in A36 steel beam carrying half the panel: 20.9 in of tributary width.'],
         [11, 'Wind and snow together (61.5 psf) give 107 lb per foot along a 1.74 ft span.'],
         [14, 'Mu = wL²/8 = 107 × 1.74² ÷ 8 = 40.5 lb-ft, the moment each plate is checked for.']],
  scene(svg){
    K.defs(svg);
    const sc = K.fit(svg, 'section', 500, 480, 980, 800);
    const bg = K.g(svg); K.op(bg, 0);
    const y = 470, x1 = 200, x2 = 800;
    K.el(bg, 'line', { x1, y1: y, x2, y2: y, stroke: C.ink, 'stroke-width': 8 });
    K.el(bg, 'path', { d: `M${x1} ${y + 4} l-22 38 h44z`, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    K.el(bg, 'path', { d: `M${x2} ${y + 4} l-22 38 h44z`, fill: '#fff', stroke: C.ink, 'stroke-width': 2 });
    K.el(bg, 'line', { x1: x2 - 30, y1: y + 50, x2: x2 + 30, y2: y + 50, stroke: C.ink, 'stroke-width': 2 });
    const arrows = []; for (let k = 0; k <= 12; k++) { const x = x1 + (x2 - x1) * k / 12; arrows.push(K.el(bg, 'line', { x1: x, x2: x, y1: y - 120, y2: y - 10, stroke: C.blue, 'stroke-width': 3, 'marker-end': 'url(#ah-blue)', opacity: 0 })); }
    const top = K.el(bg, 'line', { x1, x2, y1: y - 120, y2: y - 120, stroke: C.blue, 'stroke-width': 2, opacity: 0 });
    const wl = K.text(bg, 500, y - 140, 'w = 107 lb/ft', { size: 30, anchor: 'middle' });
    const dim = K.g(bg);
    K.el(dim, 'line', { x1, x2, y1: y + 85, y2: y + 85, stroke: C.grey, 'stroke-width': 1.5 });
    [x1, x2].forEach(x => K.el(dim, 'line', { x1: x, x2: x, y1: y + 70, y2: y + 100, stroke: C.grey, 'stroke-width': 1.5 }));
    K.text(dim, 500, y + 120, 'L = 1.74 ft', { size: 26, anchor: 'middle', fill: C.grey });
    let d = `M${x1} ${y + 160}`; for (let k = 0; k <= 40; k++) { const u = k / 40; d += ` L${x1 + (x2 - x1) * u} ${y + 160 + 180 * 4 * u * (1 - u)}`; } d += ` L${x2} ${y + 160}Z`;
    const mom = K.el(bg, 'path', { d, fill: C.blueSoft, stroke: C.blue, 'stroke-width': 2, opacity: 0 });
    K.el(bg, 'line', { x1, x2, y1: y + 160, y2: y + 160, stroke: C.ink, 'stroke-width': 1.5 });
    const mu = K.text(bg, 500, y + 300, '', { serif: true, size: 50, anchor: 'middle' });
    const plate = K.text(bg, 500, 150, '¼ × 2 in A36 steel plate · each side', { size: 26, anchor: 'middle', caps: true, fill: C.grey });
    return t => {
      K.op(sc, E(t, 0, 1.2) * (1 - E(t, 6.5, 7.5))); K.zoom(sc, 500, 480, lerp(1, 1.1, seg(t, 0, 7.5)));
      K.op(bg, E(t, 7, 8));
      arrows.forEach((a, k) => K.op(a, E(t, 11 + k * .08, 11.6 + k * .08))); K.op(top, E(t, 11, 12)); K.op(wl, E(t, 11.5, 12.5));
      K.op(mom, E(t, 14, 15.5)); K.op(mu, E(t, 14, 14.5));
      mu.textContent = 'Mu = ' + K.num(40.5 * E(t, 14, 16.5), 1) + ' lb-ft';
    };
  } });

/* ---------------------------------------------------------------- 12 */
add({ chapter: 'The final design', title: 'Kit of parts', dur: 18, pre: ['kit'],
  cues: [[0, 'Nine parts, carried up the stairs and assembled at the window.'],
         [3, 'Outside: the 100 W panel in a frame exactly 2 in deep, frame tubes, levers, centre keepers and base tubes.'],
         [9, 'At the window: side brackets, stool clamps, and the spine with the push bar that runs under the closed sash.'],
         [14, 'Inside: one tray holds the battery, a planter, a phone pad and the joystick that drives the actuator.']],
  scene(svg){
    const im = K.fit(svg, 'kit', 500, 440, 980, 760);
    const parts = ['Solar panel, 2 in frame', 'Frame tubes and plugs', 'Levers and link', 'Centre keepers', 'Base tubes', 'Side brackets', 'Stool clamps', 'Spine and push bar', 'Tray: battery, planter, phone pad, joystick, actuator'];
    const n = K.text(svg, 60, 920, '', { serif: true, size: 64, weight: 900 });
    const l = K.text(svg, 150, 905, '', { size: 28 });
    const times = [3, 4.2, 5.4, 6.6, 7.8, 9, 10.6, 12.2, 14];
    return t => {
      K.op(im, E(t, 0, 1.5)); im.setAttribute('transform', `translate(0 ${lerp(-30, 0, soft(seg(t, 0, 3)))})`);
      let k = -1; times.forEach((a, j) => { if (t >= a) k = j; });
      if (k >= 0) { n.textContent = k + 1; l.textContent = parts[k]; const a = times[k]; K.op(n, E(t, a, a + .4)); K.op(l, E(t, a, a + .4)); }
      else { K.op(n, 0); K.op(l, 0); }
    };
  } });

/* ---------------------------------------------------------------- 13 */
add({ chapter: 'The final design', title: 'Four connections', dur: 18, pre: ['det1', 'det2'],
  cues: [[0, '01 · Centre hooks and keepers: the frame hangs on the centre spine, and keepers stop wind suction lifting it off.'],
         [4.5, '02 · Panel frame and lever: the lever bolts to the frame tube and turns the panel about the hinge.'],
         [9, '03 · Stool clamp: thumb screw and padded bar grip the stool; no screws go into the wood.'],
         [13.5, '04 · Side bracket and wall pad: the bracket comes over the sill and bears on the brick through a pad.']],
  scene(svg){
    const D = [['det1', 'centre hooks + keepers'], ['det2', 'panel frame + lever'], ['det3', 'stool clamp'], ['det4', 'side bracket + wall pad']];
    const ims = D.map(([n]) => K.fit(svg, n, 500, 470, 900, 720));
    const labs = D.map(([, s], k) => { const gg = K.g(svg); K.text(gg, 500, 920, '0' + (k + 1) + ' · ' + s, { size: 28, anchor: 'middle', caps: true }); return gg; });
    return t => D.forEach((_, k) => { const a = k * 4.5; const v = k === 3 ? E(t, a, a + .8) : K.inout(t, a, a + .8, a + 4.2, a + 4.7);
      K.op(ims[k], v); K.op(labs[k], v); K.zoom(ims[k], 500, 470, lerp(1, 1.08, seg(t, a, a + 4.7))); });
  } });

/* ---------------------------------------------------------------- 14 */
add({ chapter: 'The final design', title: 'Everything from inside: the tray', dur: 16, pre: ['tray'],
  cues: [[0, 'The renter never has to reach outside. Everything lives in one tray on the window stool.'],
         [2, 'Left: an open planter or shelf for plants and objects.'],
         [5, 'Joystick: drives a 12 V actuator that pushes the bar and tilts the panel to the month.'],
         [8, 'A wireless phone pad on top.'],
         [11, 'Right: the battery bay, with its display and outlets facing the room.']],
  scene(svg){
    const g = K.g(svg); const im = K.img(g, 'tray', 0, 80, 1000); const H = 1000 * 956 / 1100;
    const P = (fx, fy) => [fx * 1000, 80 + fy * H];
    const spots = [[.30, .27, 'planter', 0, -120, 2], [.575, .29, 'joystick · tilt', 0, -150, 5], [.76, .41, 'phone pad', 60, -170, 8], [.65, .49, 'battery · display + outlets', -40, 200, 11]].map(([fx, fy, s, dx, dy, at]) => {
      const [x, y] = P(fx, fy); const gg = K.g(svg);
      K.el(gg, 'line', { x1: x, y1: y, x2: x + dx, y2: y + dy, stroke: C.ink, 'stroke-width': 1.5 });
      K.el(gg, 'circle', { cx: x, cy: y, r: 9, fill: C.blue, stroke: '#fff', 'stroke-width': 3 });
      K.text(gg, x + dx, y + dy + (dy < 0 ? -12 : 34), s, { size: 26, anchor: 'middle', caps: true });
      K.op(gg, 0); return { gg, at };
    });
    return t => { K.op(im, E(t, 0, 1.2)); K.zoom(g, 560, 400, lerp(1, 1.05, seg(t, 0, 16))); spots.forEach(s => K.op(s.gg, E(t, s.at, s.at + .6))); };
  } });

/* ---------------------------------------------------------------- 15 */
add({ chapter: 'The final design', title: 'A year of adjustments', dur: 15, pre: ['sweep'],
  cues: [[0, 'Once a month the renter moves the joystick and the panel steps to the next angle.'],
         [4, 'Summer flat, winter steep: 20°, 43°, 64°.'],
         [9, 'From November to March it stays at 43° or steeper, so snow slides off and the snow load stays within what we checked.']],
  scene(svg){
    K.defs(svg);
    const im = K.fit(svg, 'sweep', 500, 520, 980, 640);
    const clip = K.el(svg, 'clipPath', { id: 'wipe' }); const cr = K.el(clip, 'rect', { x: 0, y: 0, width: 0, height: 1000 });
    im.setAttribute('clip-path', 'url(#wipe)');
    const M = [['June', '20°'], ['March · September', '43°'], ['December', '64°']];
    const big = K.text(svg, 60, 140, '', { serif: true, size: 64 });
    const sub = K.text(svg, 60, 185, '', { size: 26, caps: true, fill: C.grey });
    const rule = K.text(svg, 500, 930, 'Nov – Mar · 43° or steeper', { size: 28, anchor: 'middle', caps: true });
    return t => {
      cr.setAttribute('width', 1000 * E(t, 0, 4));
      const k = t < 5 ? 0 : t < 7 ? 1 : 2; big.textContent = M[k][1]; sub.textContent = M[k][0];
      K.op(big, E(t, 4, 4.6)); K.op(sub, E(t, 4, 4.6)); K.op(rule, E(t, 9, 10));
    };
  } });

/* ---------------------------------------------------------------- 16 */
add({ chapter: 'Results', title: 'As much as a roof panel', dur: 16,
  cues: [[0, 'Our 100 W panel (1062 × 530 mm), modelled for a typical New York year: pvlib, TMY3 Central Park, no shading from neighbours.'],
         [2, 'On a south window, tilted each month: 156 kWh a year. The same panel fixed on a roof at 35°: 150.'],
         [7, 'East and west windows still give about 120, a north window about 102 (kept at its flattest, 20°).'],
         [11, '156 kWh a year is 427 Wh a day on average, roughly seven laptop charges every day.']],
  scene(svg){
    const D = [['Window, facing south', 156, C.blue], ['Roof, 35° south, no shade', 150, '#cfcfcf'], ['Window, facing east', 120, '#dedede'], ['Window, facing west', 119, '#dedede'], ['Window, facing north', 102, '#dedede']];
    const x0 = 60, wmax = 760, s = wmax / 170;
    K.text(svg, x0, 110, 'kWh in a typical NYC year', { size: 24, caps: true, fill: C.grey });
    const rows = D.map(([l, v, c], k) => {
      const y = 190 + k * 115;
      const lab = K.text(svg, x0, y, l, { size: 28 });
      const bar = K.el(svg, 'rect', { x: x0, y: y + 16, height: 34, width: 0, fill: c });
      const val = K.text(svg, x0, y + 44, '', { size: 30, weight: 600 });
      return { lab, bar, val, v, k };
    });
    const day = K.text(svg, 500, 860, '', { serif: true, size: 90, anchor: 'middle', weight: 900 });
    const dl = K.text(svg, 500, 910, 'Wh a day · yearly average', { size: 26, anchor: 'middle', caps: true, fill: C.grey });
    return t => {
      rows.forEach(r => { const a = r.k < 2 ? 2 + r.k * 1.2 : 7 + (r.k - 2) * .8; const k = E(t, a, a + 1.6);
        K.op(r.lab, E(t, a - .3, a + .3)); r.bar.setAttribute('width', r.v * s * k);
        r.val.setAttribute('x', x0 + r.v * s * k + 14); r.val.textContent = k > 0 ? Math.round(r.v * k) : ''; });
      day.textContent = Math.round(427 * E(t, 11, 13.5)); K.op(day, E(t, 11, 11.5)); K.op(dl, E(t, 11.3, 12));
    };
  } });

/* ---------------------------------------------------------------- 17 */
add({ chapter: 'Results', title: 'Living with it', dur: 14, pre: ['room-bw', 'room'],
  cues: [[0, 'From inside, the kit reads as furniture: a tray with plants on the window stool.'],
         [5, 'The panel outside stays out of the way while the battery charges during the day.'],
         [9, 'Nothing is fixed to the building, so a renter takes it along when they move.']],
  scene(svg){
    const g = K.g(svg);
    const a = K.fit(g, 'room-bw', 500, 500, 1000, 1000), b = K.fit(g, 'room', 500, 500, 1000, 1000);
    return t => { K.op(a, E(t, 0, 1.2)); K.op(b, E(t, 5, 8)); K.zoom(g, 600, 470, lerp(1, 1.35, E(t, 0, 14))); };
  } });

/* ---------------------------------------------------------------- 18 */
add({ chapter: 'What we learned', title: 'Conclusion', dur: 14,
  cues: [[0, 'Through design: the window can be the structure. The stool and stone sill carry the kit, so clamps replace drilling.'],
         [5, 'One interior tray for battery, tilt control and charging made the system visible and usable for a renter.'],
         [9, 'Through engineering: wind, not weight, governs, and snow only matters at flat tilts. Monthly tilt lets a south window match a roof.']],
  scene(svg){
    const N = [[427, 'Wh a day · yearly average', 0], [156, 'kWh a year · south window', 2.5], [null, 'psf wind · snow it is built for', 5]];
    const rows = N.map(([v, l, at], k) => {
      const y = 260 + k * 260;
      const n = K.text(svg, 80, y, '', { serif: true, size: 150, weight: 900 });
      const s = K.text(svg, 86, y + 50, l, { size: 26, caps: true, fill: C.grey });
      K.el(svg, 'line', { x1: 80, x2: 920, y1: y + 90, y2: y + 90, stroke: C.rule, 'stroke-width': 1.5 });
      return { n, s, v, at };
    });
    return t => rows.forEach(r => { const k = E(t, r.at, r.at + 2);
      r.n.textContent = r.v == null ? Math.round(41 * k) + ' · ' + Math.round(35 * k) : Math.round(r.v * k);
      K.op(r.n, E(t, r.at, r.at + .4)); K.op(r.s, E(t, r.at + .3, r.at + .9)); });
  } });

/* ---------------------------------------------------------------- 19 */
add({ chapter: 'What we learned', title: 'Future work', dur: 16,
  cues: [[1, '01 · Instrument a prototype: a full-size kit on a real NYC window, logging tilt, wind and output.'],
         [4.5, '02 · Test to failure: lab-test the clamps and plate beams and compare with the 41 / 35 psf calculations.'],
         [8, '03 · Field energy study: a year of output on south, east and west windows against the 156 kWh model.'],
         [11.5, '04 · Renters and code: survey renters and landlords, and map the NYC code paths for window PV.']],
  scene(svg){
    const F = [['Instrument a prototype', 'Full-size kit on a real NYC window, logging tilt, wind and output.'], ['Test to failure', 'Lab-test clamps and plate beams; compare with the 41 / 35 psf calcs.'], ['Field energy study', 'A year of output on S, E and W windows against the 156 kWh model.'], ['Renters and code', 'Survey renters and landlords; map NYC code paths for window PV.']];
    const line = K.el(svg, 'line', { x1: 110, x2: 110, y1: 140, y2: 140, stroke: C.ink, 'stroke-width': 2 });
    const items = F.map(([h, s], k) => {
      const y = 190 + k * 200, gg = K.g(svg);
      K.el(gg, 'circle', { cx: 110, cy: y - 12, r: 12, fill: k === 0 ? C.yellow : C.blue });
      K.text(gg, 150, y, '0' + (k + 1) + '  ' + h, { serif: true, size: 44 });
      K.wrap(gg, 150, y + 50, s, 44, { size: 26, fill: C.grey });
      K.op(gg, 0); return { gg, at: [1, 4.5, 8, 11.5][k] };
    });
    return t => { line.setAttribute('y2', lerp(140, 880, E(t, 0, 13))); items.forEach(i => { K.op(i.gg, E(t, i.at, i.at + .8)); i.gg.setAttribute('transform', `translate(${lerp(20, 0, soft(seg(t, i.at, i.at + 1)))} 0)`); }); };
  } });

/* ---------------------------------------------------------------- 20 */
add({ chapter: 'Credits', title: 'Thank you', dur: 12,
  cues: [[0, 'Erickson Cabrera (architecture) and Cindi Sosa (structural engineering). ESP Research, City Tech, Fall 2026.'],
         [3, 'Advisors: Prof. Khashayar Koly, practicing engineer, and Prof. Juan Roque Urrutia, architect.'],
         [6, 'Thanks to Yaarit Sharoni and the Sharoni-Urrutia Studio for their feedback, and to the City Tech departments and staff.'],
         [9, 'The full poster, with the bibliography, is in the Poster tab.']],
  scene(svg){
    const g = K.g(svg);
    K.el(g, 'image', { href: K.src('logo'), x: 440, y: 90, width: 120, height: 180 });
    K.text(g, 500, 340, 'Wind-Sill PV', { serif: true, size: 72, anchor: 'middle', weight: 900 });
    K.text(g, 500, 385, 'ESP Research · City Tech · Fall 2026', { size: 24, anchor: 'middle', caps: true, fill: C.grey });
    const a = K.g(svg);
    K.text(a, 280, 500, 'Erickson Cabrera', { size: 34, anchor: 'middle', weight: 600 }); K.text(a, 280, 540, 'architecture', { size: 22, anchor: 'middle', caps: true, fill: C.grey });
    K.text(a, 720, 500, 'Cindi Sosa', { size: 34, anchor: 'middle', weight: 600 }); K.text(a, 720, 540, 'structural engineering', { size: 22, anchor: 'middle', caps: true, fill: C.grey });
    const b = K.g(svg);
    K.text(b, 500, 650, 'Advisors', { size: 22, anchor: 'middle', caps: true, fill: C.grey });
    K.text(b, 500, 695, 'Prof. Khashayar Koly · practicing engineer', { size: 28, anchor: 'middle' });
    K.text(b, 500, 735, 'Prof. Juan Roque Urrutia · architect', { size: 28, anchor: 'middle' });
    const c = K.g(svg);
    K.wrap(c, 500, 840, 'With thanks to Yaarit Sharoni and the Sharoni-Urrutia Studio, and the City Tech departments and staff.', 60, { size: 24, anchor: 'middle', fill: C.grey });
    return t => { K.op(g, E(t, 0, 1.2)); K.op(a, E(t, .8, 2)); K.op(b, E(t, 3, 4)); K.op(c, E(t, 6, 7)); };
  } });

window.STEPS = STEPS;
})();
