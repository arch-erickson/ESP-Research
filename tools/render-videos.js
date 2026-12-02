#!/usr/bin/env node
/* Wind-Sill PV · prerender the non interactive 3D steps to video on a local GPU.
   Needs: Node 18+, `npm i playwright` (then `npx playwright install chromium`), ffmpeg on the PATH (or --ffmpeg <path>).
   Run from anywhere:   node tools/render-videos.js            (all ten steps, 1300x2340, 30 fps, high quality)
   The frame is the live stage: 1080 design units wide plus 110 units of drawing on each side, 2340 units tall (5:9). The player places the clip exactly like the live scene
   (same scale rule, top aligned), so a phone of any height shows the same layout; --size must keep the 5:9 ratio (1300x2340, 1000x1800, 800x1440 ...).
   Options: --only intro,tray   --fps 30   --size 1300x2340   --quality high|mid|low   --crf 22   --headed   --allow-any-gpu   --no-register   --no-still   --ffmpeg <path>
   It serves the site folder on a local port, opens tools/capture.html (scene only, no player chrome, no caption), steps update(t) frame by frame,
   pipes PNG frames to ffmpeg (H.264 high, yuv420p, faststart, GOP = fps, no audio), writes assets/video/NN-id.mp4 and assets/stills/NN-id.webp,
   and rewrites assets/videos.js. It aborts unless the WebGL renderer string contains "NVIDIA" (override: --allow-any-gpu). */
const fs = require('fs'), path = require('path'), http = require('http'), { spawn, spawnSync } = require('child_process');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; }, flag = (k) => args.includes('--' + k);
const SITE = path.resolve(__dirname, '..'), FPS = +opt('fps', 30), SW = 1300, SH = 2340, PADV = 110, SIZE = opt('size', SW + 'x' + SH).split('x').map(Number), Q = opt('quality', 'high'), CRF = opt('crf', '22'), FFMPEG = opt('ffmpeg', (() => { try { return require('ffmpeg-static') || 'ffmpeg'; } catch (e) { return 'ffmpeg'; } })());
const ALL = ['intro', 'problem', 'facades', 'window', 'iterations', 'structure', 'loadpath', 'joints', 'tray', 'battery'];
const ONLY = opt('only', '') ? opt('only', '').split(',') : ALL;
let chromium; try { chromium = require('playwright').chromium; } catch (e) { try { chromium = require(process.env.PLAYWRIGHT || 'playwright-core').chromium; } catch (e2) { console.error('Playwright not found: npm i playwright && npx playwright install chromium'); process.exit(1); } }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => { const p = path.normalize(path.join(SITE, decodeURIComponent(req.url.split('?')[0]))); if (!p.startsWith(SITE)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(buf); }); });
const pad = (n) => String(n).padStart(2, '0');
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); const port = server.address().port;
  const gpuArgs = process.platform === 'win32' ? ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--force_high_performance_gpu'] : flag('allow-any-gpu') ? ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : ['--enable-gpu', '--ignore-gpu-blocklist'];
  const browser = await chromium.launch({ headless: !flag('headed'), args: gpuArgs, ...(opt('channel', '') ? { channel: opt('channel', '') } : {}) });
  const page = await browser.newPage({ viewport: { width: SW, height: SH }, deviceScaleFactor: Math.min(1, SIZE[0] / SW) });
  page.on('pageerror', (e) => console.log('page error:', e.message.slice(0, 300)));
  await page.goto('http://127.0.0.1:' + port + '/tools/capture.html?q=' + Q + '&h=' + SH + '&pad=' + PADV); await page.waitForFunction(() => window.CAP && window.SCENES);
  const gpu = await page.evaluate(() => window.CAP.gpu()); console.log('WebGL renderer:', gpu);
  if (!/NVIDIA/i.test(gpu) && !flag('allow-any-gpu')) { console.error('Not an NVIDIA renderer. In Windows Graphics settings set this browser to "High performance", or pass --allow-any-gpu.'); await browser.close(); server.close(); process.exit(2); }
  const steps = await page.evaluate(() => window.CAP.steps()); const done = [];
  fs.mkdirSync(path.join(SITE, 'assets', 'video'), { recursive: true }); fs.mkdirSync(path.join(SITE, 'assets', 'stills'), { recursive: true });
  for (const id of ONLY) {
    const st = steps.find((s) => s.id === id); if (!st) { console.log('unknown step', id); continue; }
    const name = pad(st.n) + '-' + id, out = path.join(SITE, 'assets', 'video', name + '.mp4'), n = Math.round(st.dur * FPS), t0 = Date.now();
    await page.evaluate((id) => window.CAP.start(id), id);
    const ff = spawn(FFMPEG, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-an', '-vf', 'scale=' + SIZE[0] + ':' + SIZE[1] + ':flags=lanczos', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', String(CRF), '-g', String(FPS), '-keyint_min', String(FPS), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise((r) => ff.on('close', r)); const stillAt = Math.round(n * 0.92);
    for (let f = 0; f < n; f++) { await page.evaluate((t) => window.CAP.frame(t), f / FPS); const png = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: SW, height: SH } });
      if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
      if (f === stillAt && SIZE[0] >= SW && !flag('no-still')) {   /* stills only from full size renders: they are the posters and the fallbacks */ const tmp = path.join(SITE, 'assets', 'stills', name + '.png'); fs.writeFileSync(tmp, png); const r = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', tmp, '-q:v', '92', path.join(SITE, 'assets', 'stills', name + '.webp')]); if (r.status === 0) fs.unlinkSync(tmp); }
      if (f % FPS === 0) process.stdout.write('\r' + name + ' ' + f + '/' + n + ' frames'); }
    ff.stdin.end(); const code = await closed; await page.evaluate(() => window.CAP.stop());
    const ok = code === 0 && fs.existsSync(out) && fs.statSync(out).size > 1000; console.log('\r' + name + (ok ? ' ok ' : ' FAILED ') + (ok ? (fs.statSync(out).size / 1e6).toFixed(2) + ' MB ' : '') + ((Date.now() - t0) / 1000).toFixed(0) + ' s'); if (ok) done.push(id);
  }
  if (!flag('no-register') && done.length) { const vf = path.join(SITE, 'assets', 'videos.js'); const cur = fs.existsSync(vf) ? fs.readFileSync(vf, 'utf8') : ''; const ids = new Set((cur.match(/([a-z-]+)\s*:\s*true/g) || []).map((s) => s.split(':')[0].trim().replace(/['"]/g, ''))); done.forEach((d) => ids.add(d));
    fs.writeFileSync(vf, '/* steps listed here play assets/video/NN-id.mp4 instead of the live 3D scene */\nwindow.VIDEOS = { ' + [...ids].map((d) => "'" + d + "': true").join(', ') + ' };\n'); console.log('videos.js:', [...ids].join(', ')); }
  await browser.close(); server.close();
})().catch((e) => { console.error(e); process.exit(1); });
