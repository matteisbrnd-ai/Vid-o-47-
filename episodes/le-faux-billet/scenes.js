// Le faux billet — one bright street set, two shops side by side: Momo's sneaker shop (left) and the Tasty Crousty snack (right, 47 at the counter).
// Money is always drawn as big readable notes (100 € with a FAUX stamp once revealed, 70 € = 50 + 20) and a shoe box « 30 € ».
window.LOOK = 'gala';
const SC = 0.62, FY = 1900, MOMO = { hairCol: '#1f1a18', body: '#2f8f4f', body2: '#257040', pants: '#2a2f3a' };
function note(cx, cy, s, val, fake, rot = 0) { x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s); const col = val === 100 ? '#7fc98a' : val === 50 ? '#f0a24a' : '#7aa6e0';
  rbox(-120, -60, 240, 120, 10, col, 6); ell(-60, 0, 36, 36, 'rgba(255,255,255,.5)', 3); txt(val + ' €', 40, fake ? -18 : 4, fake ? 54 : 64, OL, { stroke: false });
  if (fake) { x.translate(30, 74); x.rotate(-0.12); rbox(-70, -26, 140, 52, 6, '#fff', 0); x.strokeStyle = C.red; x.lineWidth = 7; x.strokeRect(-70, -26, 140, 52); txt('FAUX', 0, 3, 48, C.red, { stroke: false }); } x.restore(); }
function shoebox(cx, cy, s, price = true) { x.save(); x.translate(cx, cy); x.scale(s, s); rbox(-110, -60, 220, 120, 8, '#f2781f', 6); rbox(-120, -78, 240, 30, 6, '#d9651a', 5); txt('👟', -40, 10, 70, OL, { stroke: false });
  if (price) { rbox(10, -30, 90, 60, 8, '#fff', 4); txt('30 €', 55, 2, 40, C.red, { stroke: false }); } x.restore(); }
function street(t) { x.fillStyle = vg(-800, 900, '#7cc8ff', '#e6f6ff'); x.fillRect(-1600, -1600, 6800, 2600); cloud(300, 100, 1.2); cloud(2600, 50, 1);
  // Momo's sneaker shop
  rbox(-200, 520, 1800, 1400, 6, '#f6ead0', 8); rbox(-120, 430, 1640, 140, 10, '#2c4fa8', 8); txt('MOMO SNEAKERS', 700, 505, 100, '#fff', { stroke: false });
  for (let r = 0; r < 3; r++) { rbox(-100, 760 + r * 230, 760, 26, 4, '#8a5a3a', 5); for (let k = 0; k < 5; k++) shoebox(-20 + k * 150, 710 + r * 230, 0.55, false); }
  rbox(780, 1500, 640, 400, 8, '#8a5a3a', 8); rbox(760, 1480, 680, 40, 8, '#6b4428', 7); rbox(1220, 1380, 160, 110, 10, '#3a3d44', 6); rbox(1240, 1395, 120, 50, 6, '#7cff8a', 4); txt('30 €', 1300, 1422, 40, OL, { stroke: false });
  // wall between shops
  bricks(1600, 430, 200, 1490, '#c9a27a');
  // Tasty Crousty snack
  rbox(1800, 520, 1600, 1400, 6, '#fff3dc', 8); rbox(1860, 430, 1480, 140, 10, C.red, 8); txt('TASTY CROUSTY', 2600, 505, 100, '#fff', { stroke: false });
  rbox(1950, 640, 1300, 300, 10, '#2b2b30', 7); [['TENDERS', '6 €'], ['MENU XL', '9 €'], ['CIAO ENERGY', '2 €']].forEach(([a, b], i) => { txt(a, 2150 + i * 430, 740, 56, '#ffd23f', { stroke: false }); txt(b, 2150 + i * 430, 830, 60, '#fff', { stroke: false }); });
  rbox(2900, 1080, 300, 220, 10, '#c9ced6', 7); rbox(2930, 1110, 240, 100, 6, '#e2b649', 4);   // fryer
  rbox(1980, 1500, 1200, 400, 8, '#d6332b', 8); rbox(1960, 1480, 1240, 40, 8, '#a32620', 7); rbox(2050, 1400, 150, 90, 8, '#3a3d44', 6);
  x.fillStyle = '#b9aea0'; x.fillRect(-1600, FY, 6800, 3000); x.fillStyle = 'rgba(0,0,0,.08)'; for (let i = -12; i < 50; i++) x.fillRect(i * 160, FY, 5, 3000); }
function hookPic(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); note(w * 0.3, h * 0.36, 1.35, 100, true, -0.08); txt('→', w * 0.58, h * 0.36, 110, OL, { stroke: false }); shoebox(w * 0.8, h * 0.38, 1, true);
  txt('LE VENDEUR A PERDU', w / 2, h * 0.72, 54, OL, { stroke: false }); txt('COMBIEN ?', w / 2, h * 0.88, 84, C.red, { stroke: false }); }
function ledger47(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); txt('47 (TASTY CROUSTY)', w / 2, 60, 52, OL, { stroke: false });
  txt('A DONNÉ : 100 €', w / 2, 170, 60, C.red, { stroke: false }); txt('A REÇU : 100 €', w / 2, 260, 60, C.green, { stroke: false }); txt('= 0 €', w / 2, 370, 100, OL, { stroke: false }); }
function ledgerB(w, h) { x.fillStyle = '#fbf3e4'; x.fillRect(0, 0, w, h); txt('LE BARON EMPORTE', w / 2, 60, 52, OL, { stroke: false });
  note(w * 0.24, 190, 0.9, 50); note(w * 0.24, 300, 0.9, 20); txt('+', w * 0.52, 245, 90, OL, { stroke: false }); shoebox(w * 0.78, 245, 0.9);
  txt('70 + 30 = 100 €', w / 2, h - 50, 76, C.red, { stroke: false }); }
function draw(t) {
  const id = curId(t), tPrend = WF('s1', /prend/i), tCent = WF('s1', /^cent/i), tCourt = WF('s2', /court/i), tMon = WF('s2', /monnaie\.?$/i), tRend = WF('s3', /rend/i), tPart = WF('s3', /part/i),
    tHeure = WF('s4', /heure/i), tFaux = WF('s4', /FAUX/i), tRend4 = WF('s4', /rendre/i), tZero = WF('sol2', /zéro/i), tBaron3 = WF('sol3', /Baron/i), tTot = WF('sol3', /Total/i);
  const ORDER = ['ff', 's1', 's2', 's3', 's4', 'q', 'c1', 'c2', 'sol1', 'sol2', 'sol3', 'end'], after = b => ORDER.indexOf(id) > ORDER.indexOf(b);
  // Momo
  let mx = 1000; if (id === 's2') { const a = seg(t, tCourt, tCourt + 1.4), b = seg(t, tMon + 0.4, B.s2.end + 0.3); mx = b > 0 ? lerp(2250, 1000, b) : lerp(1000, 2250, a); }
  if (id === 's4' || after('s4')) mx = 1050;
  const running = id === 's2' && (t > tCourt && t < tCourt + 1.4 || t > tMon + 0.4);
  // Baron
  const bx = id === 's3' && t > tPart ? lerp(450, -500, seg(t, tPart, tPart + 1.6)) : (after('s3') ? -900 : 450);
  // 47
  const px = id === 's4' && t >= tHeure || after('s4') ? lerp(2500, 1500, id === 's4' ? seg(t, tHeure, tHeure + 1.0) : 1) : 2500;
  const K = [[0, 0, 520, 1120, 1.4], [B.ff.end - 0.1, 1.2, 800, 1300, 0.62], [tPrend, 1.0, 800, 1300, 0.95], [tCent, 0.8, 700, 1250, 1.3], [S('s2'), 1.0, 1650, 1300, 0.66],
    [tMon, 0.8, 2350, 1250, 1.1], [S('s3'), 1.0, 750, 1300, 1.0], [tPart, 1.2, 500, 1300, 0.7], [S('s4'), 1.0, 1650, 1300, 0.66], [tFaux, 0.8, 1300, 1250, 1.1],
    [S('q'), 0.8, 1300, 1250, 1.0], [S('c1'), 1.0, 1650, 1300, 0.66], [S('sol1'), 1.0, 1300, 1250, 0.9], [S('sol2'), 1.0, 1650, 1300, 0.66], [S('end'), 1.0, 1650, 1300, 0.66]];
  camPath(t, K);
  street(t);
  p47(px, FY - 10, SC, t, { mood: id === 's4' && t >= tFaux ? 'angry' : id === 's2' && t > tMon - 1 ? 'smile' : id.startsWith('sol') || id === 'end' ? 'smug' : 'neutral', look: -1, armUp: id === 's2' && t > tMon - 0.5 && t < tMon + 0.6 || id === 's4' && t >= tFaux });
  if (bx > -800) { cast('boss', bx, FY - 10, SC, t, { mood: 'smug', look: id === 's3' && t > tPart ? -1 : 1, walk: id === 's3' && t > tPart ? t : 0, armUp: id === 'ff' || id === 's1' && t >= tCent });
    if (id === 'ff' || id === 's1' && t >= tCent) note(bx + 120, FY - 10 - 560 * SC, 0.9, 100, false, -0.2);
    if (id === 's3' && t > tRend) { shoebox(bx + 80, FY - 10 - 300 * SC, 0.7); note(bx - 70, FY - 10 - 330 * SC, 0.6, 50); } }
  cast('inspector', mx, FY - 10, SC, t, { ...MOMO, mood: id === 's4' && t >= tFaux || id === 'sol1' ? 'shock' : running ? 'worried' : 'smile', look: id === 's2' && t > tMon + 0.4 ? -1 : id === 's4' ? 1 : -1, walk: running ? t : 0, armUp: id === 's3' && t >= tRend && t < tPart || id === 's4' && t >= tRend4 });
  if (id === 's2' && t > tCourt && t < tMon) note(mx + 70, FY - 10 - 420 * SC, 0.7, 100);
  if (id === 's2' && t >= tMon) { note(mx + 60, FY - 10 - 440 * SC, 0.6, 50, false, 0.1); note(mx + 60, FY - 10 - 380 * SC, 0.6, 20, false, -0.1); }
  if (id === 's4' && t >= tFaux) note(px - 120, FY - 10 - 560 * SC, 1.1, 100, true, -0.15);
  if (id === 's4' && t >= tRend4) note(mx + 150, FY - 10 - 500 * SC, 0.9, 100, false, 0.15);
  resetCam();
  hookCard(t, [['FAUX BILLET DE 100 € · BASKETS 30 €', 60], ['COMBIEN IL A PERDU ?', 92, C.red]], B.ff.end + 0.1);
  if (id === 'ff') polaroid(540, 870, 760, 540, 1, hookPic, '', 0.02);
  if (id === 'ff' && t >= B.ff.end) rewindFx(t, B.ff.next);
  if (id === 's1' && t < tCent) banner('CHEZ MOMO SNEAKERS', 540, 330, P(t, S('s1') + 0.3));
  if (id === 's1' && t >= tCent) pill('👟 30 €  ·  💶 BILLET DE 100 €', 540, 340, P(t, tCent), C.brown);
  if (id === 's2' && t < tMon) pill('😬 PAS DE MONNAIE', 540, 340, P(t, S('s2') + 0.2), C.red);
  if (id === 's2' && t >= tMon) pill('47 FAIT LA MONNAIE DE 100 €', 540, 340, P(t, tMon), C.green);
  if (id === 's3' && t >= tRend) pill('MOMO REND 70 € + 👟', 540, 340, P(t, tRend), C.brown);
  if (id === 's4' && t >= tFaux && t < tRend4) stamp('BILLET FAUX !', P(t, tFaux, 0.25), 420);
  if (id === 's4' && t >= tRend4) pill('MOMO REND 100 € À 47', 540, 340, P(t, tRend4), C.red);
  germanCards(t, [['COMBIEN MOMO', 84], ['A PERDU, EN TOUT ?', 88, C.red]]);
  if (id === 'sol1') paperCard([['100 € !', 150, C.red], ['(PAS 170, PAS 200)', 62]], 540, 420, P(t, S('sol1') + 0.2), { w: 700 });
  if (id === 'sol2') polaroid(560, 720, 640, 440, P(t, S('sol2') + 0.1, 0.3), ledger47, 'AVEC 47 : NEUTRE', -0.03);
  if (id === 'sol3') polaroid(560, 740, 700, 520, P(t, S('sol3') + 0.1, 0.3), ledgerB, 'LA VRAIE PERTE', 0.03);
}
