// Les sœurs — Christmas. One warm set, two rooms side by side: 47's flat (tree, wrapping table, piggy bank) on the left,
// tante Rosa's living room (fireplace, stockings) on the right. Rosa's children are NOT shown before the solution (rule 7a).
window.LOOK = 'gala';
const SC = 0.62, FY = 1900, SANTA = { body: '#c8302a', body2: '#a32620', pants: '#a32620', numCol: '#fff' };
function kid(cx, by, s, girl, t = 0) { x.save(); x.translate(cx, by + Math.sin(t * 5 + cx) * 4); x.scale(s, s); rrc(0, -110, 120, 170, 40, girl ? '#e8739a' : '#2c4fa8', 6); ell(0, -250, 75, 78, SKIN, 6);
  if (girl) { ell(-80, -270, 26, 40, '#7a3a22', 5); ell(80, -270, 26, 40, '#7a3a22', 5); } x.beginPath(); x.ellipse(0, -290, 78, 48, 0, Math.PI, 0); fs('#7a3a22', 6);
  ell(-26, -245, 11, 13, OL, 0); ell(26, -245, 11, 13, OL, 0); x.beginPath(); x.arc(0, -215, 22, 0.2, Math.PI - 0.2); x.lineWidth = 6; x.strokeStyle = OL; x.stroke(); x.restore(); }
function gift(cx, by, s, col) { x.save(); x.translate(cx, by); x.scale(s, s); rbox(-70, -120, 140, 120, 8, col, 6); x.fillStyle = '#ffd23f'; x.fillRect(-12, -120, 24, 120); x.fillRect(-70, -72, 140, 24);
  ell(-24, -132, 26, 16, '#ffd23f', 5); ell(24, -132, 26, 16, '#ffd23f', 5); x.restore(); }
function can(cx, by, s) { x.save(); x.translate(cx, by); x.scale(s, s); rbox(-24, -80, 48, 80, 10, '#2fd0c0', 5); txt('CIAO', 0, -40, 22, '#fff', { stroke: false }); x.restore(); }
function tree(cx, by, t) { pine(cx, by, 760, '#2f6b45'); ['#d6332b', '#ffd23f', '#2c4fa8', '#fff'].forEach((c, i) => { for (let k = 0; k < 4; k++) { const yy = by - 200 - k * 130, xx = cx + (k % 2 ? -1 : 1) * (60 + i * 30) * (1 - k * 0.18); ell(xx, yy, 18, 18, (Math.floor(t * 2) + i + k) % 3 ? c : '#fff6a0', 4); } });
  poly([[cx, by - 810], [cx + 30, by - 760], [cx - 30, by - 760]], '#ffd23f', 5); }
function rooms(t, nGifts, broken) { x.fillStyle = '#2b3a6b'; x.fillRect(-1600, -1600, 6800, 3600); x.fillStyle = '#f3dfc0'; x.fillRect(-1600, -800, 3200, 1300); x.fillStyle = '#e9e2f0'; x.fillRect(1760, -800, 3000, 1300);
  // 47's flat
  rbox(-300, 400, 1900, 1520, 4, '#f3dfc0', 0); for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? '#efd6b2' : '#f3dfc0'; x.fillRect(-300 + i * 160, 400, 80, 1500); }
  rbox(80, 600, 420, 520, 8, '#9fd3f0', 9); for (let k = 0; k < 14; k++) ell(110 + (k * 73) % 380, 640 + ((k * 131 + t * 60) % 460), 8, 8, '#fff', 0);   // snowy window
  tree(1440, FY, t);
  rbox(250, 1580, 800, 50, 8, '#8a5a3a', 7); rbox(290, 1630, 40, 270, 6, '#6b4428', 5); rbox(970, 1630, 40, 270, 6, '#6b4428', 5);
  if (!broken) { ell(380, 1510, 80, 66, '#f29bb8', 6); ell(445, 1500, 20, 24, '#f29bb8', 5); ell(345, 1490, 10, 10, OL, 0); }
  else { poly([[300, 1580], [340, 1520], [380, 1560], [420, 1500], [460, 1580]], '#f29bb8', 5); [0, 1, 2].forEach(k => ell(520 + k * 40, 1570, 16, 10, '#e2b649', 4)); }
  for (let i = 0; i < nGifts; i++) { const gx = 600 + (i % 4) * 110 + (i > 3 ? 55 : 0), gy = i > 3 ? 1460 : 1580; gift(gx, gy, 0.7, ['#d6332b', '#2c4fa8', '#2f8f4f', '#b5486a'][i % 4]); can(gx + 40, gy - 10, 0.6); }
  // wall
  bricks(1600, 400, 160, 1520, '#a86a4a');
  // tante Rosa's living room
  rbox(1760, 400, 1800, 1520, 4, '#e9e2f0', 0); for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? '#e0d6ea' : '#e9e2f0'; x.fillRect(1760 + i * 160, 400, 80, 1500); }
  rbox(2600, 1150, 700, 750, 8, '#b9ad98', 8); rbox(2740, 1450, 420, 450, 10, '#3a2a1e', 7); const fl = 1 + Math.sin(t * 9) * 0.08;
  poly([[2830, 1880], [2950, 1880 - 200 * fl], [3070, 1880]], '#f2781f', 5); poly([[2880, 1880], [2950, 1880 - 120 * fl], [3020, 1880]], '#ffd23f', 0);
  [0, 1, 2, 3, 4].forEach(k => rbox(2650 + k * 125, 1180, 70, 120, 14, k % 2 ? '#fff' : '#d6332b', 5));
  rbox(1900, 1550, 560, 200, 40, '#7a5aa0', 8); rbox(1880, 1480, 120, 280, 40, '#6a4a90', 7);   // sofa
  x.fillStyle = '#c9a27a'; x.fillRect(-1600, FY, 6800, 3000); x.fillStyle = 'rgba(0,0,0,.07)'; for (let i = -12; i < 50; i++) x.fillRect(i * 160, FY, 5, 3000); }
function phone(cx, cy, s) { x.save(); x.translate(cx, cy); x.scale(s, s); rbox(-34, -62, 68, 124, 14, '#1b1b1f', 5); rbox(-26, -50, 52, 92, 6, '#8fd0ff', 0); x.restore(); }
function hookPic(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); txt('4 FILLES', w * 0.3, 54, 60, '#c0507a', { stroke: false }); txt('CHACUNE A 1 FRÈRE', w * 0.68, 54, 46, '#2c4fa8', { stroke: false });
  [0, 1, 2, 3].forEach(i => kid(80 + i * 120, h * 0.72, 0.55, true)); txt('+', w * 0.66, h * 0.55, 90, OL, { stroke: false });
  txt('?', w * 0.84, h * 0.55, 160, C.red, { sw: 8 }); txt('= ? ENFANTS', w / 2, h * 0.93, 60, C.red, { stroke: false }); }
function wrongSum(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); txt('4 FILLES + 4 FRÈRES', w / 2, h * 0.3, 60, OL, { stroke: false }); txt('= 8 ?', w / 2, h * 0.68, 140, C.red, { stroke: false }); }
function draw(t) {
  const id = curId(t), tNoel = WF('s1', /Noël/i), tRosa = WF('s1', /Rosa/i), tApp = WF('s2', /appelle/i), tRep = WF('s2', /répond/i), tCompte = WF('s3', /compte/i), tHuit = WF('s3', /huit/i),
    tTir = WF('s4', /tirelire/i), tEmb = WF('s4', /emballe/i), tMeme = WF('sol2', /MÊME/i), tGar = WF('sol2', /garçon/i), tCinq = WF('sol3', /cinq/i), tTrop = WF('sol3', /trop/i);
  const ORDER = ['ff', 's1', 's2', 's3', 's4', 'q', 'c1', 'c2', 'sol1', 'sol2', 'sol3', 'end'], after = b => ORDER.indexOf(id) > ORDER.indexOf(b);
  const nG = id === 's4' ? Math.floor(8 * seg(t, tEmb, B.s4.end)) : after('s4') ? 8 : id === 'ff' ? 0 : 0, broken = id === 's4' && t >= tTir || after('s4');
  const showKids = id === 'sol2' || id === 'sol3' || id === 'end';
  const K = [[0, 0, 1130, 1150, 1.4], [B.ff.end - 0.1, 1.2, 1000, 1350, 0.66], [tNoel, 1.0, 900, 1300, 0.9], [S('s2'), 0.8, 1130, 1250, 1.2], [tRep, 1.2, 2200, 1300, 1.0],
    [S('s3'), 1.0, 1130, 1250, 1.2], [S('s4'), 1.0, 700, 1450, 1.0], [S('q'), 0.8, 1130, 1250, 1.1], [S('c1'), 1.0, 1650, 1300, 0.62], [S('sol1'), 1.0, 2250, 1300, 0.9],
    [S('sol2'), 1.0, 2250, 1500, 1.05], [S('sol3'), 1.0, 950, 1400, 0.95], [S('end'), 1.0, 1650, 1300, 0.62]];
  camPath(t, K);
  rooms(t, nG, broken);
  const onPhone = id === 's2';
  cast('woman', 2200, FY - 10, SC, t, { mood: showKids ? 'smile' : onPhone ? 'smile' : 'neutral', look: -1, armUp: onPhone });
  if (onPhone) phone(2200 - 110, FY - 10 - 700 * SC, 0.9);
  if (showKids) { [[1980, true], [2380, true], [2520, true], [2080, true], [2280, false]].forEach(([kx, g], i) => kid(kx + (i === 3 ? -60 : 0), FY - 10 + (i % 2 ? 40 : 0), 0.8, g, t));
    if (id === 'sol2' && t >= tMeme) { x.strokeStyle = C.red; x.lineWidth = 10; [1980, 2380, 2520, 2020].forEach(kx => { x.beginPath(); x.moveTo(kx, FY - 340); x.quadraticCurveTo((kx + 2280) / 2, FY - 520, 2280, FY - 300); x.stroke(); }); } }
  const p47o = { ...SANTA, mood: id === 'ff' ? 'worried' : id === 's3' && t >= tHuit ? 'smile' : id === 's4' ? 'smile' : id === 'sol1' || id === 'sol2' ? 'shock' : id === 'sol3' && t >= tTrop ? 'smile' : 'neutral', look: 1, armUp: onPhone || id === 's3' && t > tCompte, blink: t > 0.6 };
  p47(1130, FY - 10, SC, t, p47o); if (onPhone) phone(1130 + 110, FY - 10 - 700 * SC, 0.9);
  if (id === 'sol3' && t >= tTrop) { [0, 1, 2].forEach(k => gift(1300 + k * 130, FY - 10, 0.8, '#ffd23f')); }
  resetCam();
  hookCard(t, [['4 FILLES… CHACUNE A 1 FRÈRE', 74], ['COMBIEN D\'ENFANTS ?', 96, C.red]], B.ff.end + 0.1);
  if (id === 'ff') polaroid(540, 880, 760, 540, 1, hookPic, '', 0.02);
  if (id === 'ff' && t >= B.ff.end) rewindFx(t, B.ff.next);
  if (id === 's1' && t < tRosa) banner('24 DÉCEMBRE · 47 PÈRE NOËL', 540, 330, P(t, S('s1') + 0.3), C.red);
  if (id === 's1' && t >= tRosa) pill('🎁 1 CADEAU PAR ENFANT', 540, 340, P(t, tRosa), C.green);
  if (id === 's2' && t < tRep) speech('TU AS COMBIEN D\'ENFANTS ?', 540, 460, P(t, tApp, 0.2), 66);
  if (id === 's2' && t >= tRep) polaroid(540, 640, 760, 360, P(t, tRep, 0.3), (w, h) => { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); txt('« J\'AI 4 FILLES…', w / 2, h * 0.3, 70, OL, { stroke: false }); txt('ET CHAQUE FILLE A UN FRÈRE »', w / 2, h * 0.72, 56, C.red, { stroke: false }); }, 'TANTE ROSA', -0.03);
  if (id === 's3' && t >= tCompte) polaroid(560, 680, 680, 380, P(t, tCompte, 0.3), wrongSum, 'LE CALCUL DE 47', 0.03);
  if (id === 's4' && t >= tTir && t < tEmb) onoma('CRAC !', 540, 520, P(t, tTir, 0.2), 150);
  if (id === 's4' && t >= tEmb) pill('🎁 ' + Math.max(1, nG) + ' / 8 PAQUETS', 540, 340, P(t, tEmb), C.red);
  germanCards(t, [["COMBIEN D'ENFANTS", 84], ['A TANTE ROSA ?', 96, C.red]]);
  if (id === 'sol1') paperCard([['5 !', 170, C.red], ['(PAS 8)', 70]], 540, 420, P(t, S('sol1') + 0.2), { w: 600 });
  if (id === 'sol2' && t >= tGar) pill('4 FILLES · 1 SEUL FRÈRE', 540, 340, P(t, tGar), C.blue);
  if (id === 'sol3' && t >= tCinq && t < tTrop) paperCard([['4 + 1 = 5', 130, C.red]], 540, 420, P(t, tCinq), { w: 640 });
  if (id === 'sol3' && t >= tTrop) stamp('3 CADEAUX POUR 47 😏', P(t, tTrop, 0.25), 420);
}
