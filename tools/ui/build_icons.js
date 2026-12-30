// Home-screen icons: an empty hook on the wallpaper. No park artwork. node tools/ui/build_icons.js
const { start, root } = require('../animations/lib'), path = require('path');
(async () => { const s = await start(), p = await s.b.newPage({ viewport:{ width:512, height:512 } }); await p.goto(s.url + 'index.html');
  await p.evaluate(async () => { const hook = document.querySelector('#hook').closest('svg').outerHTML;
    document.body.innerHTML = hook + '<div style="position:fixed;inset:0;background:radial-gradient(circle at 25% 15%,#f2b05a55,#0000 60%),url(assets/ui/wallpaper.webp) 50% 40%/760px"></div><div style="position:fixed;left:126px;top:150px;width:260px;height:410px;background:url(assets/ui/empty-hook.webp) 50% 0/100% auto no-repeat;filter:brightness(1.25)"></div><svg style="position:fixed;left:171px;top:92px;width:170px;height:221px"><use href="#hook"/></svg>'; await new Promise((r) => setTimeout(r, 800)); });
  for (const size of [512, 192, 180]) { const shot = (await p.screenshot()).toString('base64'); const q = await s.b.newPage({ viewport:{ width:size, height:size } }); await q.setContent(`<body style="margin:0"><img width="${size}" height="${size}" style="display:block" src="data:image/png;base64,${shot}">`); await q.waitForTimeout(150); await q.screenshot({ path:path.join(root, `assets/ui/icon-${size}.png`) }); }
  await s.close(); process.exit(0); })();
