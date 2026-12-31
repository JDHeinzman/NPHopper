// Home-screen icons, drawn from tools/ui/icon.svg. No park artwork. node tools/ui/build_icons.js
const { start, root } = require('../animations/lib'), fs = require('fs'), path = require('path');
(async () => { const s = await start(), svg = fs.readFileSync(path.join(__dirname, 'icon.svg'), 'utf8');
  // Android trims "maskable" icons to its own shapes, so that one keeps the frame inside the middle four fifths.
  const roomy = svg.replace(/(<rect width="1024" height="1024" fill="url\(#lamp\)"\/>)([\s\S]*)<\/svg>/, '$1<g transform="translate(512 512) scale(.78) translate(-512 -512)">$2</g></svg>');
  for (const [name, size, art] of [['app-icon-512', 512, svg], ['app-icon-192', 192, svg], ['app-icon-180', 180, svg], ['app-icon-48', 48, svg], ['app-icon-maskable', 512, roomy]]) {
    const big = await s.b.newPage({ viewport:{ width:1024, height:1024 } }); await big.setContent(`<body style="margin:0">${art.replace('<svg ', '<svg width="1024" height="1024" style="display:block" ')}`); const shot = (await big.screenshot()).toString('base64'); await big.close();
    const p = await s.b.newPage({ viewport:{ width:size, height:size } }); await p.setContent(`<body style="margin:0"><canvas width="${size}" height="${size}" style="display:block"></canvas>`);
    await p.evaluate(async ([data, size]) => { const i = new Image(); i.src = 'data:image/png;base64,' + data; await i.decode(); let from = i, w = 1024; while (w / 2 >= size) { w /= 2; const c = new OffscreenCanvas(w, w), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, w, w); from = c; } const x = document.querySelector('canvas').getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, size, size); }, [shot, size]);
    await p.screenshot({ path:path.join(root, `assets/ui/${name}.png`) }); await p.close(); }
  await s.close(); process.exit(0); })();
