// Personaje "Mr. Crux" en papercraft: marioneta de piezas de papel recortado.
// Origen (0,0) = cadera. Escala base: ~1400 px de alto.
// Depende de: ctx, pieza(), rnd() definidos en papercraft.html.

const CRUX = {
  piel: '#c98d63', pielSombra: '#a9714d', pelo: '#1b1716', barba: 'rgba(70,55,45,0.55)',
  camiseta: '#222226', estampa: '#c9a96a', tirantes: '#6e1f2a', metal: '#b9b4a8',
  pantalon: '#141416', bolsillo: '#1d1d20', zapatilla: '#1a1a1a', suela: '#f1ede4',
  marco: '#111', labio: '#9c5a4a', reloj: '#0e0e10', tinta: 'rgba(40,40,50,0.6)',
};

function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// Brazo de dos segmentos. lado: -1 izquierda pantalla, 1 derecha.
function brazoCrux(lado, a1, a2, extra) {
  ctx.save();
  ctx.translate(lado * 172, -405);
  ctx.rotate(a1);
  pieza(() => rr(-30, 110, 60, 125, 28), CRUX.piel);                  // brazo
  pieza(() => rr(-42, -24, 84, 150, 36), CRUX.camiseta);              // manga
  if (extra === 'tatuaje') {                                           // tatuaje antebrazo
    ctx.translate(0, 220); ctx.rotate(a2);
    pieza(() => rr(-28, -10, 56, 215, 26), CRUX.piel);
    ctx.strokeStyle = CRUX.tinta; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 50, 14, 0, 6.28); ctx.moveTo(-12, 80); ctx.lineTo(12, 95); ctx.moveTo(12, 80); ctx.lineTo(-12, 95); ctx.stroke();
  } else {
    ctx.translate(0, 220); ctx.rotate(a2);
    pieza(() => rr(-28, -10, 56, 215, 26), CRUX.piel);
    if (extra === 'reloj') pieza(() => rr(-34, 120, 68, 36, 8), CRUX.reloj, 6);
  }
  ctx.restore();
}

// Mano levantada para explicar (sustituye al brazo derecho de pantalla)
function brazoExplica(s) {
  const mov = Math.sin(s * 0.8) * 0.12;
  ctx.save();
  ctx.translate(172, -405); ctx.rotate(-0.55);
  pieza(() => rr(-30, 110, 60, 110, 28), CRUX.piel);
  ctx.translate(0, 210); ctx.rotate(-2.4 + mov);
  pieza(() => rr(-28, -10, 56, 180, 26), CRUX.piel);
  pieza(() => rr(-34, 120, 68, 34, 8), CRUX.reloj, 6);
  pieza(() => { ctx.beginPath(); ctx.ellipse(0, 200, 42, 50, 0, 0, 6.28); }, CRUX.piel);   // mano
  pieza(() => rr(18, 150, 20, 60, 10), CRUX.piel, 6);                                      // pulgar
  ctx.restore();
}

function pierna(lado) {
  ctx.save(); ctx.translate(lado * 75, 0);
  pieza(() => { ctx.beginPath(); ctx.roundRect(-80, -10, 160, 600, [20, 20, 30, 30]); }, CRUX.pantalon);
  pieza(() => rr(lado * 40 - 32, 200, 64, 110, 10), CRUX.bolsillo, 6);                    // bolsillo cargo
  ctx.fillStyle = '#000'; ctx.fillRect(lado * 40 - 32, 205, 64, 4);
  // zapatilla (sin logos de marca)
  pieza(() => { ctx.beginPath(); ctx.roundRect(-70 + lado * 10, 580, 150, 70, [30, 40, 14, 14]); }, CRUX.zapatilla);
  ctx.fillStyle = CRUX.suela; ctx.beginPath(); ctx.roundRect(-74 + lado * 10, 630, 158, 26, 10); ctx.fill();
  ctx.fillStyle = CRUX.suela; ctx.beginPath(); ctx.roundRect(-40 + lado * 10, 592, 70, 22, 10); ctx.fill();
  ctx.restore();
}

function torsoCrux() {
  pieza(() => { ctx.beginPath(); ctx.moveTo(-190, -425); ctx.quadraticCurveTo(0, -465, 190, -425); ctx.lineTo(165, 20); ctx.lineTo(-165, 20); ctx.closePath(); }, CRUX.camiseta);
  // estampa "OLD SCHOOL GENTLEMAN" con calavera
  ctx.save();
  ctx.fillStyle = CRUX.estampa; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 30px Georgia, serif';
  const t = 'OLD SCHOOL';
  [...t].forEach((ch, i) => { const a = -0.7 + i * (1.4 / (t.length - 1)); ctx.save(); ctx.translate(Math.sin(a) * 120, -160 - Math.cos(a) * 130); ctx.rotate(a); ctx.fillText(ch, 0, 0); ctx.restore(); });
  ctx.beginPath(); ctx.arc(0, -215, 48, Math.PI, 0); ctx.lineTo(48, -200); ctx.quadraticCurveTo(0, -150, -48, -200); ctx.closePath(); ctx.fill(); // cráneo
  ctx.fillRect(-26, -178, 52, 26);                                                                       // mandíbula
  ctx.fillStyle = '#5ab0d6'; ctx.beginPath(); ctx.arc(-19, -212, 12, 0, 6.28); ctx.arc(19, -212, 12, 0, 6.28); ctx.fill(); // gafas aviador
  ctx.fillStyle = CRUX.camiseta; for (let i = -2; i <= 2; i++) ctx.fillRect(i * 10 - 2, -170, 3, 16);     // dientes
  ctx.fillStyle = '#7a2230'; ctx.fillRect(-60, -142, 120, 24);                                          // cinta
  ctx.fillStyle = CRUX.estampa; ctx.font = '900 27px Georgia, serif'; ctx.fillText('GENTLEMAN', 0, -92);
  ctx.restore();
  // tirantes
  [-1, 1].forEach(l => {
    pieza(() => { ctx.beginPath(); ctx.moveTo(l * 105, -440); ctx.lineTo(l * 132, -440); ctx.lineTo(l * 112, 10); ctx.lineTo(l * 88, 10); ctx.closePath(); }, CRUX.tirantes, 5);
    pieza(() => rr(l * 100 - 12, -20, 24, 30, 4), CRUX.metal, 4);
  });
  }

function cabezaCrux(s, habla) {
  ctx.save(); ctx.translate(0, -560);
  ctx.rotate((habla ? Math.sin(s * 0.7) * 0.04 : 0));
  pieza(() => rr(-45, 80, 90, 90, 20), CRUX.pielSombra);                                       // cuello
  pieza(() => { ctx.beginPath(); ctx.ellipse(-108, 5, 22, 36, 0, 0, 6.28); ctx.ellipse(108, 5, 22, 36, 0, 0, 6.28); }, CRUX.piel); // orejas
  pieza(() => { ctx.beginPath(); ctx.moveTo(-108, -60); ctx.quadraticCurveTo(-112, 90, -40, 130); ctx.quadraticCurveTo(0, 150, 40, 130); ctx.quadraticCurveTo(112, 90, 108, -60); ctx.quadraticCurveTo(0, -150, -108, -60); ctx.closePath(); }, CRUX.piel); // cara
  // barba de pocos días + perilla
  ctx.fillStyle = CRUX.barba;
  ctx.beginPath(); ctx.moveTo(-100, 40); ctx.quadraticCurveTo(-95, 100, -40, 128); ctx.quadraticCurveTo(0, 145, 40, 128); ctx.quadraticCurveTo(95, 100, 100, 40); ctx.quadraticCurveTo(60, 110, 0, 112); ctx.quadraticCurveTo(-60, 110, -100, 40); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 112, 20, 24, 0, 0, 6.28); ctx.fill();                       // perilla
  ctx.beginPath(); ctx.moveTo(-42, 62); ctx.quadraticCurveTo(0, 46, 42, 62); ctx.quadraticCurveTo(0, 58, -42, 66); ctx.fill(); // bigote
  // nariz
  ctx.fillStyle = CRUX.pielSombra; ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(-22, 35, -14, 42); ctx.quadraticCurveTo(0, 48, 14, 42); ctx.quadraticCurveTo(6, 30, 0, -10); ctx.fill();
  // boca
  const abre = habla ? 4 + rnd(s + 3) * 20 : 3;
  ctx.fillStyle = CRUX.labio; ctx.beginPath(); ctx.ellipse(0, 82, 30, abre / 2 + 6, 0, 0, 6.28); ctx.fill();
  if (abre > 10) { ctx.fillStyle = '#3a1612'; ctx.beginPath(); ctx.ellipse(0, 82, 22, abre / 2 - 2, 0, 0, 6.28); ctx.fill(); }
  // ojos (parpadeo cada ~3 s)
  const parpadea = (s % 37) === 0;
  ctx.fillStyle = '#1a1410';
  [-44, 44].forEach(x => {
    if (parpadea) { ctx.fillRect(x - 14, -26, 28, 4); }
    else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, -22, 13, 8, 0, 0, 6.28); ctx.fill(); ctx.fillStyle = '#2c4f8a'; ctx.beginPath(); ctx.arc(x, -22, 6.5, 0, 6.28); ctx.fill(); ctx.fillStyle = '#1a1410'; }
  });
  // cejas gruesas
  ctx.fillStyle = CRUX.pelo;
  [-1, 1].forEach(l => { ctx.beginPath(); ctx.moveTo(l * 18, -52); ctx.quadraticCurveTo(l * 45, -70, l * 78, -56); ctx.lineTo(l * 76, -46); ctx.quadraticCurveTo(l * 45, -58, l * 20, -42); ctx.closePath(); ctx.fill(); });
  // lentes de pasta negra con cristal ámbar
  [-1, 1].forEach(l => {
    const g = ctx.createLinearGradient(0, -50, 0, 5); g.addColorStop(0, 'rgba(140,130,210,0.25)'); g.addColorStop(1, 'rgba(232,168,74,0.45)');
    ctx.fillStyle = g; rr(l * 46 - 40, -50, 80, 54, 8); ctx.fill();
    ctx.lineWidth = 11; ctx.strokeStyle = CRUX.marco; rr(l * 46 - 40, -50, 80, 54, 8); ctx.stroke();
  });
  ctx.fillStyle = CRUX.marco; ctx.fillRect(-8, -36, 16, 9); ctx.fillRect(-112, -40, 28, 9); ctx.fillRect(84, -40, 28, 9);
  // pelo rizado: racimo de círculos
  pieza(() => {
    ctx.beginPath();
    const rizos = [[-104, -78, 24], [104, -78, 24], [-98, -108, 32], [98, -110, 32], [-70, -138, 36], [-28, -152, 38], [18, -156, 38], [62, -146, 36], [92, -128, 28], [-45, -118, 38], [0, -126, 40], [45, -120, 38], [-5, -170, 26], [40, -172, 22], [-50, -166, 22]];
    rizos.forEach(([x, y, r]) => { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.28); });
    ctx.moveTo(-108, -110); ctx.lineTo(108, -110); ctx.lineTo(112, -62); ctx.lineTo(96, -62); ctx.quadraticCurveTo(0, -112, -96, -62); ctx.lineTo(-112, -62); ctx.closePath(); // mismo sentido que los rizos
  }, CRUX.pelo, 12);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 4;                                // brillo en rizos
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-70 + i * 28, -140 + (i % 2) * 14, 16, 3.6, 5.4); ctx.stroke(); }
  ctx.restore();
}

// pose: 'habla' (manos en bolsillos), 'explica' (levanta la mano), 'quieto'
function dibujarCrux(s, pose) {
  const habla = pose !== 'quieto';
  brazoCrux(-1, 0.14, -0.38, 'tatuaje');
  if (pose !== 'explica') brazoCrux(1, -0.14, 0.38, 'reloj');
  torsoCrux();
  pierna(-1); pierna(1);
  pieza(() => rr(-158, -14, 316, 40, 8), '#0c0c0d', 6);                // cinturón
  [-1, 1].forEach(l => pieza(() => rr(l * 100 - 12, -14, 24, 34, 4), CRUX.metal, 4)); // pinzas de tirantes
  if (pose === 'explica') brazoExplica(s);
  cabezaCrux(s, habla);
}
