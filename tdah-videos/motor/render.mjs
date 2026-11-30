// Uso: node motor/render.mjs episodios/ejemplo [--prueba]
// Lee escenas.json, dibuja cada fotograma con Playwright y lo une con FFmpeg.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = resolve(process.argv[2] || 'episodios/ejemplo');
const prueba = process.argv.includes('--prueba'); // solo 5 s, para revisar rápido
const datos = JSON.parse(readFileSync(join(dir, 'escenas.json'), 'utf8'));
const fps = datos.fps || 30;
const duracion = prueba ? Math.min(5, datos.duracion) : datos.duracion;
const total = Math.round(duracion * fps);
const salida = join(dir, prueba ? 'prueba.mp4' : 'video.mp4');
const audio = datos.audio && existsSync(join(dir, datos.audio)) ? join(dir, datos.audio) : null;

const motor = join(dirname(fileURLToPath(import.meta.url)), 'papercraft.html');
const navegador = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const pagina = await navegador.newPage({ viewport: { width: 1080, height: 1920 } });
await pagina.goto(pathToFileURL(motor).href);
await pagina.evaluate(([d, b]) => window.preparar(d, b), [datos, pathToFileURL(dir).href + '/']);

const args = ['-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
if (audio) args.push('-i', audio);
args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20');
if (audio) args.push('-c:a', 'aac', '-b:a', '192k', '-shortest');
args.push('-t', String(duracion), salida);
const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'ignore', 'inherit'] });

const lienzo = pagina.locator('#c');
for (let f = 0; f < total; f++) {
  await pagina.evaluate(t => window.dibujar(t), f / fps);
  const img = await lienzo.screenshot({ type: 'jpeg', quality: 92 });
  if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
  if (f % fps === 0) process.stdout.write(`\r${Math.round(f / total * 100)}%`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await navegador.close();
console.log(`\nListo: ${salida}`);
