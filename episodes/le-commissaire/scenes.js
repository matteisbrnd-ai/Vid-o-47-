// Le commissaire — one bright police-station set: bench + wanted posters (47 cuffed, the inspector) on the left,
// the commissaire's office door with a frosted window on the right. Until the solution the commissaire is ONLY a blurred
// gender-neutral silhouette behind the glass (rule 7a); at sol1 the door opens on a woman with the commissaire badge.
window.LOOK = 'gala';
const SC = 0.62, FY = 1900, DX = 1900;
const MUM = { hairCol: '#5a3a22', body: '#1f3a7a', body2: '#172d60', pants: '#1b2340', num: false, collar: true };
function station(t, open) { x.fillStyle = '#e9eef4'; x.fillRect(-1600, -1600, 6800, 3600); bricks(-1600, 1250, 6800, 650, '#cfd8e2', 'rgba(60,80,110,.25)');
  rbox(-200, 380, 2600, 120, 10, '#2c4fa8', 8); txt('COMMISSARIAT CENTRAL', 1100, 445, 96, '#fff', { stroke: false });
  [[-60, 'RECHERCHÉ'], [260, 'RECHERCHÉ']].forEach(([px, s]) => { rbox(px, 640, 260, 340, 6, '#fbf3e4', 6); txt(s, px + 130, 690, 44, C.red, { stroke: false }); ell(px + 130, 830, 70, 76, '#d9c8b0', 5); });
  rbox(600, 660, 560, 380, 8, '#9fd3f0', 9); rbox(1200, 1000, 200, 260, 8, '#8b95a5', 6);   // window + water cooler
  rbox(100, 1640, 860, 60, 12, '#8a5a3a', 7); rbox(140, 1700, 50, 200, 6, '#6b4428', 5); rbox(870, 1700, 50, 200, 6, '#6b4428', 5);   // bench
  // office door
  rbox(DX - 300, 760, 600, 1150, 8, '#6b4428', 10); if (!open) { rbox(DX - 260, 800, 520, 1100, 6, '#8a5a3a', 8); rbox(DX - 200, 860, 400, 420, 8, '#dfe8f0', 7);
      x.save(); x.beginPath(); x.rect(DX - 200, 860, 400, 420); x.clip(); x.filter = 'blur(14px)'; x.fillStyle = 'rgba(50,60,80,.75)'; x.beginPath(); x.arc(DX + Math.sin(t) * 10, 1030, 80, 0, 7); x.fill(); x.fillRect(DX - 150 + Math.sin(t) * 10, 1110, 300, 200); x.filter = 'none'; x.restore();
      rbox(DX - 170, 1300, 340, 70, 6, '#e2b649', 5); txt('COMMISSAIRE', DX, 1337, 50, OL, { stroke: false }); ell(DX + 200, 1420, 18, 18, '#e2b649', 5); }
  else { rbox(DX - 260, 800, 520, 1100, 6, '#3a2a1e', 0); poly([[DX + 260, 800], [DX + 420, 760], [DX + 420, 1950], [DX + 260, 1900]], '#8a5a3a', 8); }
  x.fillStyle = '#b8c2cc'; x.fillRect(-1600, FY, 6800, 3000); x.fillStyle = 'rgba(0,0,0,.06)'; for (let i = -12; i < 50; i++) x.fillRect(i * 160, FY, 5, 3000); }
function cuffs(cx, cy, s) { x.save(); x.translate(cx, cy); x.scale(s, s); x.strokeStyle = OL; x.lineWidth = 18; x.beginPath(); x.arc(-40, 0, 34, 0, 7); x.stroke(); x.beginPath(); x.arc(40, 0, 34, 0, 7); x.stroke();
  x.strokeStyle = '#c9d0da'; x.lineWidth = 10; x.beginPath(); x.arc(-40, 0, 34, 0, 7); x.stroke(); x.beginPath(); x.arc(40, 0, 34, 0, 7); x.stroke(); x.restore(); }
function prisonDad(w, h, t) { x.fillStyle = '#efe2c4'; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h - 10); x.scale(0.42, 0.42); toon(0, 0, 1, { t, hat: 'hair', hairCol: '#3a2a22', body: '#e2862a', body2: '#c46f1c', pants: '#e2862a', num: false, mood: 'worried', look: 0, collar: true }); x.restore();
  x.strokeStyle = OL; x.lineWidth = 16; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(30 + i * (w - 60) / 5, 0); x.lineTo(30 + i * (w - 60) / 5, h); x.stroke(); } }
function hookPic(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); const dx = w * 0.27;
  rbox(dx - 120, 40, 240, h - 60, 6, '#8a5a3a', 6); rbox(dx - 90, 80, 180, 170, 6, '#dfe8f0', 5); x.fillStyle = 'rgba(50,60,80,.7)'; x.beginPath(); x.arc(dx, 150, 40, 0, 7); x.fill(); x.fillRect(dx - 70, 195, 140, 60);
  txt('?', dx, h * 0.68, 110, C.red, { sw: 8 });
  speechAt(dx + 20, 0, 'C\'EST MON FILS');
  const px = w * 0.74; x.save(); x.beginPath(); x.rect(px - 150, 90, 300, h - 110); x.clip(); x.translate(px - 150, 90); prisonDad(300, h - 110, 0); x.restore(); x.strokeStyle = OL; x.lineWidth = 6; x.strokeRect(px - 150, 90, 300, h - 110);
  txt('EN PRISON', px, h - 30, 50, C.red, { stroke: false }); }
function speechAt(cx, cy, s) { font(44); const w = x.measureText(s).width + 40; rbox(cx - 20, cy + 10, w, 60, 26, '#fff', 5); txt(s, cx - 20 + w / 2, cy + 42, 44, OL, { stroke: false }); }
function draw(t) {
  const id = curId(t), tSac = WF('s1', /sac/i), tCom = WF('s1', /commissariat/i), tPorte = WF('s2', /porte/i), tNet = WF('s2', /net/i), tFils = WF('s2', /fils/i), tPri = WF('s3', /prison/i),
    tDix = WF('s3', /ans/i), tAutre = WF('s3', /autre/i), tMent = WF('s4', /ment/i), tMere = WF('sol1', /MÈRE/i), tFemme = WF('sol2', /femme/i), tHomme = WF('sol2', /homme/i), tTendu = WF('sol3', /tendu/i);
  const ORDER = ['ff', 's1', 's2', 's3', 's4', 'q', 'c1', 'c2', 'sol1', 'sol2', 'sol3', 'end'], after = b => ORDER.indexOf(id) > ORDER.indexOf(b);
  const open = id === 'sol1' && t >= tMere - 0.3 || after('sol1'), MX = id === 'sol2' ? lerp(DX, 1180, seg(t, S('sol2'), S('sol2') + 1.5)) : after('sol2') ? 1180 : DX;
  const K = [[0, 0, 620, 1150, 1.4], [B.ff.end - 0.1, 1.2, 1000, 1350, 0.66], [tCom, 1.0, 600, 1350, 1.0], [S('s2'), 1.0, 1700, 1250, 0.9], [tFils, 0.8, DX, 1150, 1.3],
    [S('s3'), 1.0, 620, 1300, 1.1], [S('s4'), 1.0, 450, 1450, 1.1], [S('q'), 0.8, DX, 1150, 1.2], [S('c1'), 1.0, 1100, 1350, 0.66], [S('sol1'), 0.6, DX, 1200, 1.0],
    [tMere, 0.6, DX, 1400, 1.5], [S('sol2'), 1.5, 900, 1450, 0.9], [S('sol3'), 1.0, 900, 1450, 0.95], [S('end'), 1.0, 1100, 1350, 0.66]];
  camPath(t, K, id === 'sol1' && t > tMere && t < tMere + 0.4 ? 6 : 0);
  station(t, open);
  if (open) { const hy = FY - 10 - 630 * SC; rbox(MX - 125 * SC, hy - 40 * SC, 250 * SC, 330 * SC, 90 * SC, MUM.hairCol, 6); }
  if (open) cast('woman', MX, FY - 10, SC, t, { ...MUM, walk: id === 'sol2' && t < S('sol2') + 1.5 ? t : 0, mood: id === 'sol3' ? 'angry' : id === 'sol1' ? 'smug' : 'smile', look: -1, armUp: id === 'sol3' && t >= tTendu });
  if (open) { const hy = FY - 10 - 630 * SC; ell(MX, hy - 140 * SC, 55 * SC, 45 * SC, MUM.hairCol, 6); ell(MX - 112 * SC, hy + 40 * SC, 10, 10, '#e2b649', 3); ell(MX + 112 * SC, hy + 40 * SC, 10, 10, '#e2b649', 3); }
  if (open) { rbox(MX - 50, FY - 10 - 430 * SC, 100, 60, 8, '#e2b649', 4); txt('★', MX, FY - 10 - 400 * SC, 40, OL, { stroke: false }); }
  const walkIn = id === 's1' && t < tCom + 1.2, px = walkIn ? lerp(-200, 620, seg(t, S('s1'), tCom + 1.2)) : 620;
  cast('inspector', px - 330, FY - 10, SC, t, { mood: id === 's4' || id === 's3' ? 'worried' : id === 'sol2' ? 'shock' : 'smug', look: 1, walk: walkIn ? t : 0 });
  p47(px, FY - 10, SC, t, { mood: id === 'ff' || id === 's2' && t >= tFils ? 'shock' : id === 's3' ? 'worried' : id === 'sol1' || id === 'sol2' ? 'shock' : id === 'sol3' ? 'worried' : 'worried', look: 1, noArms: true, walk: walkIn ? t : 0, sweat: id === 'ff' || id === 'sol3', blink: t > 0.6 });
  cuffs(px, FY - 10 - 300 * SC, 0.8 * SC / 0.62);
  resetCam();
  hookCard(t, [['« C\'EST MON FILS », DIT LE COMMISSAIRE', 56], ['MAIS LE PÈRE DE 47 EST EN PRISON…', 58], ['QUI EST-CE ?', 100, C.red]], B.ff.end + 0.1);
  if (id === 'ff') polaroid(540, 920, 760, 480, 1, hookPic, '', 0.02);
  if (id === 'ff' && t >= B.ff.end) rewindFx(t, B.ff.next);
  if (id === 's1' && t < tCom) banner('VOL AU MUSÉE · PRIS !', 540, 330, P(t, S('s1') + 0.3), C.red);
  if (id === 's2' && t >= tNet) speech('JE NE PEUX PAS M\'OCCUPER DE LUI…', 540, 420, P(t, tNet, 0.2), 54);
  if (id === 's2' && t >= tFils) speech("C'EST MON FILS.", 540, 560, P(t, tFils, 0.2), 80);
  if (id === 's3' && t >= tPri) polaroid(560, 700, 520, 520, P(t, tPri, 0.3), (w, h) => prisonDad(w, h, t), 'SON PÈRE · EN PRISON DEPUIS 10 ANS', -0.03);
  if (id === 's3' && t >= tAutre) pill('1 SEUL PÈRE', 540, 1180, P(t, tAutre), C.red);
  if (id === 's4' && t >= tMent) stamp('AUCUN MENSONGE', P(t, tMent, 0.25), 420);
  germanCards(t, [['QUI EST', 84], ['LE COMMISSAIRE ?', 100, C.red]]);
  if (id === 'sol1' && t >= tMere) paperCard([['SA MÈRE !', 150, C.red]], 540, 420, P(t, tMere, 0.25), { w: 720 });
  if (id === 'sol2' && t >= tFemme) pill('👮‍♀️ LA COMMISSAIRE = UNE FEMME', 540, 340, P(t, tFemme), C.blue);
  if (id === 'sol2' && t >= tHomme) paperCard([['TON CERVEAU A', 60], ['IMAGINÉ UN HOMME 🧠', 76, C.red]], 540, 560, P(t, tHomme), { w: 760 });
  if (id === 'sol3' && t >= tTendu) stamp('NOËL TENDU 🎄', P(t, tTendu, 0.25), 420);
}
