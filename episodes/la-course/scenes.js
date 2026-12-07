// La course — one bright set: kart race on a parking rooftop (city skyline, crowd behind the barrier, tyre stacks).
// The world stays still, road marks and barrier scroll to show speed. Baron (kart 1) far ahead, kart 2 (Rico), 47 (kart 3) behind 2 → overtakes.
window.LOOK = 'gala';
const SC = 0.62, LA = 1760, LB = 2060;   // lane y (feet)
function skyline() { x.fillStyle = vg(-600, 1250, '#7cc8ff', '#e6f6ff'); x.fillRect(-1600, -1600, 6400, 2900); cloud(200, 200, 1.2); cloud(1900, 120, 1); cloud(3000, 350, 1.1);
  [[-600, 520, '#c9b8a0'], [-200, 380, '#e7c3a0'], [250, 600, '#b9c8d8'], [700, 300, '#e9d4b0'], [1150, 480, '#c7d6c0'], [1600, 260, '#e7c3a0'], [2050, 560, '#b9c8d8'], [2500, 340, '#d8c0a8'], [2950, 470, '#c9b8a0']].forEach(([bx, by, c]) => {
    rbox(bx, by, 400, 1300 - by, 4, c, 6); for (let r = 0; r < (1200 - by) / 120; r++) for (let k = 0; k < 3; k++) rbox(bx + 40 + k * 120, by + 40 + r * 120, 70, 70, 4, '#9fd3f0', 4); }); }
function crowd(t) { const cols = ['#d6332b', '#2c4fa8', '#2f8f4f', '#b5486a', '#e2b649', '#7a5a3a'];
  for (let i = 0; i < 22; i++) { const cx = -500 + i * 170, bob = Math.sin(t * 6 + i) * 8, c = cols[i % 6];
    rrc(cx, 1300 + bob, 90, 120, 30, c, 5); ell(cx, 1215 + bob, 42, 44, SKIN, 5); if (i % 3 === 0) rrc(cx + 40, 1180 + bob, 16, 90, 6, c, 4); } }
function track(t, v) { x.fillStyle = '#7d8189'; x.fillRect(-1600, 1360, 6400, 1300); const o = (t * v) % 400;
  // barrier with sponsor-free red/white blocks, scrolling
  for (let i = -6; i < 18; i++) rbox(i * 400 - o, 1330, 200, 70, 4, i % 2 ? '#fff' : C.red, 5);
  for (let i = -6; i < 18; i++) { const bx = i * 400 - o; x.fillStyle = '#f6f6f6'; x.fillRect(bx, 1905, 180, 18); }   // lane dashes
  x.fillStyle = '#5c5f66'; x.fillRect(-1600, 2250, 6400, 3000); for (let i = -6; i < 30; i++) rbox(i * 200 - (t * v) % 200, 2240, 100, 40, 2, i % 2 ? '#fff' : C.red, 3);   // kerb
  [[-300, 2420], [2700, 2420]].forEach(([tx, ty]) => { for (let k = 0; k < 3; k++) ell(tx - ((t * v) % 3600), ty - k * 60, 90, 34, '#2a2a2e', 6); }); }
function kart(px, py, col, num, who, t, o = {}) { const s = SC;
  if (who === '47') p47(px, py - 60 * s, s, t, o); else cast(who, px, py - 60 * s, s, t, o);
  rbox(px - 300 * s, py - 330 * s, 600 * s, 230 * s, 60 * s, col, 7); rbox(px + 200 * s, py - 380 * s, 150 * s, 80 * s, 20 * s, '#2a2a2e', 6);
  ell(px - 210 * s, py - 70 * s, 85 * s, 85 * s, '#222', 7); ell(px + 210 * s, py - 70 * s, 85 * s, 85 * s, '#222', 7); ell(px - 210 * s, py - 70 * s, 30 * s, 30 * s, '#aaa', 4); ell(px + 210 * s, py - 70 * s, 30 * s, 30 * s, '#aaa', 4);
  ell(px - 80 * s, py - 215 * s, 70 * s, 70 * s, '#fff', 6); txt(String(num), px - 80 * s, py - 210 * s, 110 * s, OL, { stroke: false });
  if (o.fast) { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 10; for (let k = 0; k < 4; k++) { const yy = py - 120 * s - k * 60 * s, ox = (t * 900 + k * 70) % 140; x.beginPath(); x.moveTo(px - 340 * s - ox, yy); x.lineTo(px - 560 * s - ox, yy); x.stroke(); } } }
function consoleBox(w, h) { x.fillStyle = '#e6f6ff'; x.fillRect(0, 0, w, h); rbox(w * 0.15, h * 0.18, w * 0.7, h * 0.5, 16, '#1b1b1f', 7); rbox(w * 0.22, h * 0.25, w * 0.56, h * 0.36, 8, '#3a8ad6', 4);
  txt('GTA 6', w / 2, h * 0.43, 90, '#fff', { sw: 8 }); rbox(w * 0.3, h * 0.72, w * 0.4, h * 0.14, 30, '#2a2a2e', 6); txt('🏆', w / 2, h * 0.92, 50, OL, { stroke: false }); }
function order(w, h, after) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); const rows = after ? [['1', 'BARON', '#d6332b'], ['2', '47', C.orange], ['3', 'KART 2', '#2c4fa8']] : [['1', 'BARON', '#d6332b'], ['2', 'KART 2', '#2c4fa8'], ['3', '47', C.orange]];
  txt(after ? 'APRÈS' : 'AVANT', w / 2, 50, 56, OL, { stroke: false }); rows.forEach(([n, s, c], i) => { const y = 140 + i * 110; ell(90, y, 42, 42, n === '2' && after ? C.red : '#fff', 6); txt(n, 90, y + 4, 56, n === '2' && after ? '#fff' : OL, { stroke: false }); rbox(160, y - 40, w - 200, 80, 16, c, 6); txt(s, 160 + (w - 200) / 2, y + 4, 56, '#fff', { stroke: false }); }); }
function hookPic(w, h) { x.fillStyle = '#7d8189'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) x.fillRect(i * 140 + 20, h / 2 - 6, 80, 12);
  const k = (cx, cy, c, n) => { rbox(cx - 80, cy - 40, 160, 80, 26, c, 6); ell(cx - 50, cy + 40, 26, 26, '#222', 5); ell(cx + 50, cy + 40, 26, 26, '#222', 5); ell(cx, cy - 2, 30, 30, '#fff', 4); txt(n, cx, cy + 2, 46, OL, { stroke: false }); };
  k(w - 130, h * 0.3, '#d6332b', '1'); k(w * 0.48, h * 0.72, '#2c4fa8', '2'); k(140, h * 0.72, C.orange, '47');
  x.strokeStyle = C.red; x.lineWidth = 10; x.beginPath(); x.moveTo(200, h * 0.55); x.quadraticCurveTo(w * 0.48, h * 0.28, w * 0.68, h * 0.55); x.stroke(); poly([[w * 0.68, h * 0.55], [w * 0.62, h * 0.47], [w * 0.71, h * 0.46]], C.red, 0);
  txt('?', w * 0.82, h * 0.72, 120, C.red, { sw: 8 }); }
function draw(t) {
  const id = curId(t), tCon = WF('s1', /console/i), tPar = WF('s2', /parié/i), tDer = WF('s2', /Dernier/i), tDbl = WF('s3', /double/i), tLeve = WF('s4', /lève/i), tPrem = WF('s4', /premier/i),
    tPas = WF('sol1', /Pas/i), tSa = WF('sol2', /place/i), tBar = WF('sol3', /Baron/i), tCons3 = WF('sol3', /console/i);
  const done = !['ff', 's1', 's2'].includes(id) && !(id === 's3' && t < tDbl), k = id === 's3' ? eIO(seg(t, tDbl - 0.2, tDbl + 0.7)) : done ? 1 : 0;
  const x47 = lerp(560, 1900, k), y47 = lerp(LB, LA, Math.sin(Math.min(1, k) * Math.PI / 2)), xB = 2700 + (id === 'sol3' ? 700 * seg(t, tBar, tBar + 2) : 0);
  const K = [[0, 0, 600, 1230, 1.3], [B.ff.end - 0.1, 1.2, 1300, 1500, 0.58], [tCon, 1.0, 1300, 1500, 0.5], [S('s2'), 1.2, 2700, 1450, 1.0], [tDer, 1.2, 1100, 1650, 0.6],
    [S('s3'), 0.8, 900, 1550, 0.9], [tDbl, 0.9, 1500, 1550, 0.75], [S('s4'), 0.8, 1900, 1300, 1.4], [S('q'), 0.6, 1900, 1350, 1.2], [S('c1'), 1.0, 1500, 1550, 0.58],
    [S('sol1'), 0.8, 1900, 1300, 1.2], [S('sol2'), 1.0, 1500, 1550, 0.58], [S('sol3'), 1.0, 2800, 1500, 0.8], [tCons3, 1.0, 3300, 1450, 1.0], [S('end'), 1.0, 1500, 1550, 0.58]];
  camPath(t, K, id === 's3' && t > tDbl && t < tDbl + 0.5 ? 6 : 0);
  skyline(); crowd(t); track(t, 1400);
  if (id === 'sol3') { const fx = 3300; for (let r = 0; r < 18; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? '#fff' : '#111'; x.fillRect(fx + c * 50, 1400 + r * 50, 50, 50); } rbox(fx - 20, 900, 140, 120, 10, '#fff', 6); txt('🏁', fx + 50, 960, 80, OL, { stroke: false }); }
  kart(xB, LA, '#d6332b', 1, 'boss', t, { mood: id === 'sol3' || id === 'end' ? 'smug' : 'smug', look: -1, armUp: id === 'sol3' && t > tCons3, fast: true });
  if (id === 'sol3' && t > tCons3) { x.save(); x.translate(xB - 40, LA - 900 * SC); rbox(-80, -60, 160, 110, 12, '#1b1b1f', 6); txt('GTA 6', 0, -4, 46, '#fff', { stroke: false }); x.restore(); }
  const moodR = id === 's3' && t > tDbl ? 'shock' : 'smug';
  kart(1300, LB, '#2c4fa8', 2, 'rico', t, { mood: moodR, look: -1, fast: true });
  const won = id === 's4' && t > tLeve || ['q', 'c1', 'c2'].includes(id);
  kart(x47, y47, C.orange, 3, '47', t, { mood: id.startsWith('sol') || id === 'end' ? 'shock' : won ? 'smile' : id === 's2' ? 'worried' : 'smug', look: 1, armsUp: won, sweat: id === 'ff' || id === 's2', fast: true, blink: t > 0.6 });
  resetCam();
  hookCard(t, [['IL DOUBLE LE 2E…', 96], ['IL EST À QUELLE PLACE ?', 84, C.red]], B.ff.end + 0.1);
  if (id === 'ff') polaroid(540, 900, 760, 560, 1, hookPic, '', 0.02);
  if (id === 'ff' && t >= B.ff.end) rewindFx(t, B.ff.next);
  if (id === 's1' && t < tCon) banner('TOIT DU PARKING · COURSE', 540, 330, P(t, S('s1') + 0.3));
  if (id === 's1' && t >= tCon) polaroid(560, 700, 520, 500, P(t, tCon, 0.3), consoleBox, 'À GAGNER', -0.04);
  if (id === 's2' && t >= tPar && t < tDer) speech('IL FINIRA JAMAIS 1ER !', 540, 420, P(t, tPar, 0.2), 70);
  if (id === 's2' && t >= tDer) banner('DERNIER TOUR', 540, 330, P(t, tDer), C.red);
  if (id === 's3' && t >= tDbl) onoma('VROUM !', 560, 520, P(t, tDbl, 0.2), 150);
  if (id === 's4' && t >= tPrem) speech('JE SUIS 1ER ! 🏆', 540, 420, P(t, tPrem, 0.2), 80);
  germanCards(t, [['IL EST À QUELLE PLACE,', 74], ['VRAIMENT ?', 100, C.red]]);
  if (id === 'sol1') paperCard([['2E !', 160, C.red], ['(PAS 1ER)', 70]], 540, 420, P(t, S('sol1') + 0.2), { w: 640 });
  if (id === 'sol2') { polaroid(320, 720, 500, 440, P(t, S('sol2') + 0.1, 0.3), (w, h) => order(w, h, false), '', -0.04); if (t >= tSa) polaroid(770, 820, 500, 440, P(t, tSa, 0.3), (w, h) => order(w, h, true), '', 0.04); }
  if (id === 'sol3' && t >= tCons3) stamp('LE BARON GAGNE', P(t, tCons3, 0.25), 420);
}
