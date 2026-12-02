// Uso: node render_papel.js <posts.json> <carpeta_salida> [soloPreview: ms,ms,...]
// Estilo papercraft (papel.html). Cada post:
// { file, audio, script (texto exacto de la voz), intro, tag, title:["LÍNEA",...], hl:[índices de línea en ámbar], titleSize,
//   big (número que sube), bigSuffix, subs:[...], list:[...], vs:[["MITO","…"],["REALIDAD","…"]],
//   sync:["palabra", ...] (cada elemento del contenido aparece cuando la voz dice esa palabra), cta, credit,
//   scene: reloj|cerebro|bombilla|notas|lista|mito (utilería de papel; si falta se elige por tag/tipo),
//   bg: imagen de fondo IA (ruta relativa al JSON; ver ESTILO_IA.md), reemplaza cielo/colinas/utilería,
//   trans: fold|torn (transición inicial; si falta se alternan por orden) }
// Subtítulos: tiempos por palabra estimados por longitud (o reales si el post trae words:[{w,s,e}] en ms).
const { chromium } = require('playwright');
const { spawn, execSync } = require('child_process');
const path = require('path'), fs = require('fs');
const DIR = __dirname, FPS = 30, LEAD = 2300; // la voz entra después de la intro del personaje
const [, , jsonPath, outArg, previewArg] = process.argv;
const OUT = path.resolve(outArg || path.join(DIR, 'out')); fs.mkdirSync(OUT, { recursive: true });
const posts = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ%]/g, '');

function wordTimes(script, durMs) {
  const ws = script.split(/\s+/).filter(Boolean);
  const weight = w => w.replace(/[^\p{L}\p{N}]/gu, '').length + 2 + (/[.,:;?!]$/.test(w) ? 5 : 0);
  const tot = ws.reduce((a, w) => a + weight(w), 0);
  let t = LEAD, g = 0, n = 0; const out = [];
  ws.forEach((w, i) => {
    const d = durMs * weight(w) / tot;
    out.push({ w, s: Math.round(t), e: Math.round(t + d), g });
    t += d; n++;
    if (n >= 5 || /[.,:;?!]$/.test(w)) { g++; n = 0; }
  });
  return out;
}

// efectos de papel generados (sin archivos externos)
const SFXDIR = path.join(OUT, '_sfx'); fs.mkdirSync(SFXDIR, { recursive: true });
const SFXDEF = {
  tear: 'anoisesrc=d=0.55:c=white:a=0.7,highpass=f=1400,lowpass=f=7500,tremolo=f=38:d=0.85,afade=t=in:d=0.02,afade=t=out:st=0.12:d=0.43,volume=0.9',
  fold: 'anoisesrc=d=0.5:c=pink:a=0.8,bandpass=f=2600:w=2200,afade=t=in:d=0.1,afade=t=out:st=0.12:d=0.38,volume=1.1',
  drop: 'anoisesrc=d=0.14:c=brown:a=0.9,lowpass=f=1100,highpass=f=120,afade=t=out:st=0.02:d=0.12,volume=1.4',
};
for (const [k, f] of Object.entries(SFXDEF)) execSync(`ffmpeg -y -loglevel error -nostdin -f lavfi -i "${f}" -ar 48000 -ac 1 "${path.join(SFXDIR, k + '.wav')}"`);
// música generada: pizzicato + celesta que entran curiosos y crecen con percusión (sin música comercial)
function music(D) {
  const R = `if(lt(mod(t,8),2),220,if(lt(mod(t,8),4),174.61,if(lt(mod(t,8),6),261.63,196)))`;
  const A = `if(eq(mod(floor(t*3),4),0),1,if(eq(mod(floor(t*3),4),1),1.25,if(eq(mod(floor(t*3),4),2),1.5,2)))`;
  const e = `(0.5+0.5*min(1,t/${D}))*(` +
    `0.42*sin(2*PI*${R}*${A}*t)*exp(-14*mod(t,1/3))` +
    `+0.16*sin(2*PI*4*${R}*t)*exp(-5*mod(t,2/3))*gt(t,2)` +
    `+0.20*sin(2*PI*${R}/2*t)*sin(PI*mod(t,2)/2)` +
    `+0.50*sin(2*PI*58*mod(t,2/3))*exp(-16*mod(t,2/3))*gt(t,${(D * 0.45).toFixed(1)})` +
    `+0.06*sin(2*PI*1.5*${R}*t)*sin(PI*mod(t,2)/2)*gt(t,${(D * 0.6).toFixed(1)}))`;
  return `aevalsrc='${e}':s=48000:d=${D}`;
}
posts.forEach((p, i) => { if (!p.trans) p.trans = i % 2 ? 'torn' : 'fold'; });

for (const p of posts) {
  p.audio = path.resolve(path.dirname(jsonPath), p.audio);
  const d = parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${p.audio}"`).toString()) * 1000;
  p.voiceMs = d;
  p.duration = Math.ceil((LEAD + d + 2600) / 100) * 100;
  if (!p.words) p.words = wordTimes(p.script, d);
  if (p.sync) {
    let from = 0;
    p.at = p.sync.map(k => { if (k == null) return null; const i = p.words.findIndex((w, j) => j >= from && norm(w.w).startsWith(norm(k))); if (i < 0) return null; from = i + 1; return Math.max(2300, p.words[i].s - 150); });
  }
}

(async () => {
  const browser = await chromium.launch();
  await Promise.all(posts.map(async p => {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await page.goto('file://' + path.join(DIR, 'papel.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all([...document.images].filter(i => i.getAttribute("src")).map(i => i.decode())));
    if (p.bg) { const f = path.resolve(path.dirname(jsonPath), p.bg); await page.evaluate(u => new Promise((ok, ko) => { const i = document.getElementById('bgimg'); i.onload = ok; i.onerror = () => ko(new Error('bg no carga')); i.src = u; }), 'data:image/' + (f.endsWith('.png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64')); }
    await page.evaluate(c => window.build(c), p);
    const sfx = (await page.evaluate(() => window.__sfx || [])).filter(e => e.t < p.duration - 400);
    if (previewArg) {
      for (const ms of previewArg.split(',').map(Number)) { await page.evaluate(m => window.seek(m), ms); await page.screenshot({ path: path.join(OUT, `${p.file}_${ms}.png`) }); }
      console.log('preview', p.file, p.duration + 'ms'); return;
    }
    const secs = (p.duration / 1000).toFixed(2);
    // música: baja al ~16 % cuando habla la voz; efectos de papel en transición y en cada tarjeta que cae
    const pad = `${music(secs)},lowpass=f=5200,volume=0.40,afade=t=in:d=1.2,afade=t=out:st=${(p.duration / 1000 - 2).toFixed(2)}:d=2[pad]`;
    const kinds = Object.keys(SFXDEF);
    let sf = '', lbl = [];
    kinds.forEach((k, ki) => { const ev = sfx.filter(e => e.k === k); if (!ev.length) return;
      sf += `[${2 + ki}:a]asplit=${ev.length}${ev.map((_, j) => `[${k}${j}]`).join('')};`;
      ev.forEach((e, j) => { sf += `[${k}${j}]adelay=${Math.round(e.t)}|${Math.round(e.t)},volume=${k === 'drop' ? 0.55 : 0.7}[${k}d${j}];`; lbl.push(`[${k}d${j}]`); }); });
    const sfxMix = lbl.length ? `${sf}${lbl.join('')}amix=inputs=${lbl.length}:normalize=0:duration=longest[fx];` : '';
    const filt = `${pad};${sfxMix}[1:a]aresample=48000,adelay=${LEAD}|${LEAD},apad,asplit=2[v][sc];[pad][sc]sidechaincompress=threshold=0.02:ratio=10:attack=30:release=400:makeup=1[duck];` +
      `[v][duck]${lbl.length ? '[fx]' : ''}amix=inputs=${lbl.length ? 3 : 2}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[a]`;
    const sfxIn = kinds.flatMap(k => ['-i', path.join(SFXDIR, k + '.wav')]);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-nostdin', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', p.audio, ...sfxIn,
      '-filter_complex', filt, '-map', '0:v', '-map', '[a]', '-t', secs, '-c:a', 'aac', '-b:a', '192k',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-preset', 'medium', '-movflags', '+faststart', path.join(OUT, p.file + '.mp4')]);
    ff.stdin.on('error', () => {});
    const n = Math.round(p.duration / 1000 * FPS);
    for (let i = 0; i < n; i++) {
      await page.evaluate(ms => window.seek(ms), i * 1000 / FPS);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    await page.screenshot({ path: path.join(OUT, p.file + '_ultimo_frame.png') });
    console.log('ok', p.file, p.duration + 'ms');
  }));
  await browser.close();
})();
