// Les pilules — one warm prison set: 47's cell (bars, bunk, poster) on the left, the guard's desk on the right
// (wall clock that really moves, pill box, Ciao can, keys on a hook). New guard silhouette at the door on the far right.
window.LOOK = 'gala';
const SC = 0.62, FY = 1900;
function clock(cx, cy, r, h, m) { ell(cx, cy, r, r, '#fff', 9); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; x.fillStyle = OL; x.fillRect(cx + Math.cos(a) * r * 0.82 - 5, cy + Math.sin(a) * r * 0.82 - 5, 10, 10); }
  const am = (m / 60) * 6.283 - 1.5708, ah = ((h % 12) + m / 60) / 12 * 6.283 - 1.5708; x.lineCap = 'round'; x.strokeStyle = OL; x.lineWidth = 14; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ah) * r * 0.5, cy + Math.sin(ah) * r * 0.5); x.stroke();
  x.lineWidth = 9; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(am) * r * 0.78, cy + Math.sin(am) * r * 0.78); x.stroke(); ell(cx, cy, 12, 12, C.red, 4); }
const hm = v => { const h = Math.floor(v), m = Math.round((v - h) * 60); return [h, m === 60 ? 0 : m]; };
const lbl = v => { const [h, m] = hm(v); return h + ' H' + (m ? ' ' + String(m).padStart(2, '0') : ''); };
function capsule(px, py, s, col = '#e85d5d') { x.save(); x.translate(px, py); x.rotate(-0.4); x.scale(s, s); x.beginPath(); x.roundRect(-60, -26, 120, 52, 26); fs('#fff', 6); x.beginPath(); x.roundRect(-60, -26, 60, 52, [26, 0, 0, 26]); fs(col, 6); x.restore(); }
function setRoom(t, clk, taken) { x.fillStyle = '#efe2c4'; x.fillRect(-1600, -1600, 6400, 3600); bricks(-1600, -200, 6400, 2100, '#e6d3ad', 'rgba(120,90,60,.25)');
  x.fillStyle = '#a8916a'; x.fillRect(-1600, FY, 6400, 3000); x.fillStyle = 'rgba(0,0,0,.06)'; for (let i = -16; i < 50; i++) x.fillRect(i * 130, FY, 4, 3000);
  // cell
  rbox(-80, 600, 1060, 1300, 6, '#d9c59c', 8); rbox(60, 1420, 560, 120, 10, '#6b4428', 7); rbox(70, 1360, 540, 70, 20, '#f4f2ec', 6); rbox(120, 760, 260, 340, 4, '#fff', 6); txt('GTA 6', 250, 900, 70, C.red, { stroke: false }); txt('BIENTÔT DEHORS', 250, 1010, 32, OL, { stroke: false });
  for (let i = 0; i < 8; i++) { x.strokeStyle = OL; x.lineWidth = 26; x.beginPath(); x.moveTo(-40 + i * 140, 560); x.lineTo(-40 + i * 140, FY); x.stroke(); x.strokeStyle = '#8b95a5'; x.lineWidth = 14; x.stroke(); }
  rbox(-80, 560, 1060, 60, 6, '#8b95a5', 8);
  // desk area
  rbox(1350, 500, 900, 120, 10, '#2f5fb3', 6); txt('SURVEILLANCE', 1800, 565, 70, '#fff', { stroke: false });
  clock(1800, 1080, 170, ...hm(clk));
  rbox(2240, 1180, 30, 80, 6, '#6b4428', 5); txt('🔑', 2255, 1300, 70, OL, { stroke: false });
  rbox(2500, 700, 420, 1200, 8, '#6b4428', 8); rbox(2560, 780, 300, 400, 6, '#cfe6f5', 6); }
function desk(t, taken) { rbox(1300, 1660, 700, 60, 10, '#8a5a3a', 8); rbox(1340, 1720, 50, 180, 6, '#6b4428', 6); rbox(1910, 1720, 50, 180, 6, '#6b4428', 6);
  rbox(1340, 1570, 150, 90, 12, '#fff', 6); txt('+', 1415, 1615, 70, C.red, { stroke: false }); for (let i = taken; i < 3; i++) capsule(1560 + i * 110, 1630, 0.8);
  x.save(); x.translate(1920, 1585); rbox(-45, -80, 90, 160, 20, '#2fd0c0', 6); x.rotate(-1.5708); txt('CIAO', 0, 4, 44, '#fff', { stroke: true, sw: 5 }); x.restore(); }
function hookPic(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); [0, 1, 2].forEach(i => { const cx = 130 + i * (w - 260) / 2; capsule(cx, h * 0.38, 1.4);
  txt(i === 0 ? '22 H' : i === 2 ? '? H' : '', cx, h * 0.72, i === 2 ? 110 : 80, i === 2 ? C.red : OL, { stroke: false }); });
  txt('1 TOUTES LES 30 MIN', w / 2, h * 0.92, 56, C.green, { stroke: false }); }
function timeline(w, h, k) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); const xs = [90, w / 2, w - 90]; x.strokeStyle = OL; x.lineWidth = 8; x.beginPath(); x.moveTo(90, h * 0.45); x.lineTo(w - 90, h * 0.45); x.stroke();
  ['22 H', '22 H 30', '23 H'].forEach((s, i) => { if (k < i / 3) return; capsule(xs[i], h * 0.28, 1); txt(s, xs[i], h * 0.62, 56, i === 2 ? C.red : OL, { stroke: false }); });
  if (k > 0.5) { txt('30 MIN', (xs[0] + xs[1]) / 2, h * 0.84, 48, C.green, { stroke: false }); txt('30 MIN', (xs[1] + xs[2]) / 2, h * 0.84, 48, C.green, { stroke: false }); } }
function draw(t) {
  const id = curId(t), tMal = WF('s1', /malade/i), tPil = WF('s1', /pilules/i), tDort = WF('s2', /dort/i), tPrem = WF('s3', /première/i), tNouv = WF('s3', /nouveau/i),
    tCalc = WF('s4', /calcule/i), tTrop = WF('s4', /Trop/i), tTrois2 = WF('sol2', /trois/i), tDeux = WF('sol2', /deux$/i), tLit = WF('sol3', /lit/i), tFil = WF('sol3', /filer/i);
  let clk = 21.75; if (id === 's3' && t >= tPrem || id === 's4' || ['q', 'c1', 'c2', 'sol1'].includes(id)) clk = 22; if (id === 'sol2') clk = 22 + seg(t, S('sol2'), B.sol2.end); if (id === 'sol3' || id === 'end') clk = 23 + 0.25 * seg(t, S('sol3'), tLit);
  let taken = 0; if (clk >= 22) taken = 1; if (clk >= 22.5) taken = 2; if (clk >= 23) taken = 3;
  const sleep = clk >= 23;
  const K = [[0, 0, 640, 1110, 1.45], [B.ff.end - 0.1, 1.2, 1100, 1300, 0.6], [tMal, 1.0, 1850, 1350, 1.0], [tPil, 1.0, 1750, 1500, 1.4], [S('s2'), 1.2, 1700, 1250, 0.85],
    [S('s3'), 1.0, 1900, 1300, 1.1], [tNouv, 1.0, 2500, 1200, 0.8], [S('s4'), 1.0, 350, 1300, 1.3], [S('q'), 0.8, 350, 1300, 1.2], [S('c1'), 1.0, 1100, 1300, 0.55],
    [S('sol1'), 1.0, 1900, 1350, 0.9], [S('sol2'), 1.0, 1300, 1300, 0.55], [S('sol3'), 1.0, 1950, 1350, 0.9], [tLit, 1.0, 350, 1300, 1.2], [S('end'), 1.0, 1100, 1300, 0.55]];
  camPath(t, K);
  setRoom(t, clk);
  desk(t, taken);
  cast('guard', 2100, FY - 10, SC, t, { mood: sleep ? 'neutral' : id === 's1' ? 'worried' : 'neutral', look: -1, blink: !sleep, armUp: id === 's3' && t >= tPrem && t < tPrem + 1.2 });
  if (sleep) { x.save(); x.translate(2100, FY - 10 - 520 * SC - 114 * SC); [-55, 55].forEach(ex => { rbox(ex * SC * 0.76 - 30, -6, 60, 14, 6, OL, 0); }); x.restore(); txt('Z z z', 2250 + Math.sin(t * 3) * 10, 1040, 90, '#2f5fb3', { sw: 8 }); }
  if (id === 's3' && t >= tNouv) cast('guard', 2710, FY - 30, SC, t, { mood: 'angry', look: -1, hatCol: '#1a1a1a', body: '#1f3a7a' });
  const gaveUp = id === 's4' && t >= tTrop || ['q', 'c1', 'c2', 'sol1', 'sol2'].includes(id);
  if (id === 'sol3' && t >= tLit || id === 'end') p47(340, 1430, SC, t, { mood: 'neutral', look: 1 });
  else p47(gaveUp ? 340 : 620, gaveUp ? 1430 : FY - 30, SC, t, { mood: id === 'ff' ? 'worried' : id === 's1' || id === 's2' ? 'smug' : id === 's4' && t >= tTrop ? 'worried' : id === 's4' ? 'neutral' : id.startsWith('sol') ? 'shock' : 'worried', look: 1, sweat: id === 'ff' || id === 's4', blink: t > 0.6 });
  resetCam();
  hookCard(t, [['3 PILULES · 1 TOUTES LES 30 MIN', 66], ['1RE À 22 H… LA DERNIÈRE ?', 86, C.red]], B.ff.end + 0.1);
  if (id === 'ff') polaroid(540, 880, 760, 560, 1, hookPic, '', 0.02);
  if (id === 'ff' && t >= B.ff.end) rewindFx(t, B.ff.next);
  if (id === 's1' && t < tPil) banner('PRISON · CE SOIR', 540, 330, P(t, S('s1') + 0.3));
  if (id === 's1' && t >= tPil || id === 's2') polaroid(560, 700, 560, 440, P(t, tPil, 0.3), hookPic, 'LE TRAITEMENT', -0.04);
  if (id === 's2' && t >= tDort) pill('💤 APRÈS LA DERNIÈRE : IL DORT', 540, 1250, P(t, tDort), C.green);
  if (id === 's3' && t >= tPrem && t < tNouv) pill('💊 1RE PILULE : 22 H', 540, 340, P(t, tPrem), C.brown);
  if (id === 's3' && t >= tNouv) pill('⚠️ 23 H 15 : NOUVEAU GARDIEN', 540, 340, P(t, tNouv), C.red);
  if (id === 's4' && t >= tCalc && t < tTrop) speech('3 × 30 MIN = 23 H 30…', 540, 460, P(t, tCalc, 0.2), 72);
  if (id === 's4' && t >= tTrop) stamp('TROP TARD ?', P(t, tTrop, 0.25), 460);
  germanCards(t, [['À QUELLE HEURE', 80], ['LA DERNIÈRE PILULE ?', 88, C.red]]);
  if (id === 'sol1') paperCard([['23 H !', 150, C.red], ['(PAS 23 H 30)', 66]], 540, 420, P(t, S('sol1') + 0.2), { w: 680 });
  if (id === 'sol2') polaroid(560, 720, 820, 440, P(t, S('sol2') + 0.1, 0.3), (w, h) => timeline(w, h, seg(t, tTrois2 - 2.2, B.sol2.end - 0.4)), '3 PILULES = 2 ATTENTES', -0.03);
  if (id === 'sol3' && t >= tFil && t < tLit) pill('⏱️ 15 MIN POUR FILER', 540, 340, P(t, tFil), C.green);
  if (id === 'sol3' && t >= tLit) stamp('IL EST RESTÉ AU LIT', P(t, tLit, 0.25), 420);
}
