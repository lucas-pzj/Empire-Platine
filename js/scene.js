'use strict';
// ===================== LES DÉCORS : de la chambre à la tour =====================
const PNT = ['#1f2430', '#39424f', '#5a5048', '#20345c', '#2b2b2b', '#6a6f78'];
const tapG = (k, inner, l) => `<g data-a="say" data-k="${k}" role="button" aria-label="${esc(l || k)}">${inner}</g>`;
const R4 = (x, y, w, h, f, r, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''}${o ? ` opacity="${o}"` : ''}/>`;
const P4 = (d, f, o) => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
const L4 = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${o ? ` opacity="${o}"` : ''}/>`;

// ---------- Quelqu'un en pied : (x, y) = les pieds, ou les fesses quand la personne est assise ----------
// même silhouette que les passants de Clandestin : grosse tête, jambes courtes, boîte 48 × 100
function fig(p, x, y, s, o) {
  o = o || {}; const L = p.lk || {}, z = hsh('pn' + (p.id || p.b)), pant = o.pant || PNT[z % PNT.length], sk = SKN[L.sk || 0], bot = L.mk === 'robot', top = L.top === 'chef' ? '#fbfbfd' : L.top === 'armure' || bot ? '#cdd5e1' : L.top === 'gilet' ? '#f3ead8' : L.tc || '#2a3bd8', arm = L.top === 'debardeur' ? sk[0] : top, hand = bot ? '#c3ccd9' : sk[0], pose = o.pose || 'stand', K = o.k || 2.95;
  const A = (d, hx, hy) => `<path d="${d}" stroke="${arm}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="3.600" fill="${hand}"/>`;
  let b = pose === 'desk' ? '' : pose === 'sit' ? `<path d="M12 66h26q4 0 4 5v6h-30z" fill="${pant}"/><rect x="34" y="72" width="8" height="21" rx="3" fill="${pant}"/><rect x="25" y="72" width="8" height="21" rx="3" fill="${pant}"/><path d="M24 92h11q4 0 4 5h-15zM33 92h11q4 0 4 5h-15z" fill="#f3f1ec"/>` : `<rect x="14" y="66" width="9" height="28" rx="3" fill="${pant}"/><rect x="25" y="66" width="9" height="28" rx="3" fill="${pant}"/><path d="M11 93h12v5h-14q0-4 2-5zM25 93h12q2 1 2 5h-14z" fill="#f3f1ec"/>`;
  b += `<path d="M8 49c0-7 5-9 16-9s16 2 16 9v19q0 3-3 3H11q-3 0-3-3z" fill="${top}"/>`;
  if (L.top === 'survet') b += '<path d="M10.500 47v22M37.500 47v22" stroke="#fff" stroke-width="1.800" opacity=".7"/>';
  if (['survet', 'hoodie', 'doudoune'].includes(L.top)) b += '<path d="M24 48v22" stroke="rgba(0,0,0,.18)" stroke-width="1.200"/>';
  if (L.top === 'chef') b += circ([[20.500, 54, 1], [27.500, 54, 1], [20.500, 61, 1], [27.500, 61, 1]], '#2a3157');
  if (L.top === 'costard' || L.top === 'blazer') b += '<path d="M24 50l-3 21h6z" fill="#f4f5f8"/>';
  const L1 = A('M11 50q-6 9-2 17', 9.500, 69), R1 = A('M37 50q6 9 2 17', 38.500, 69);
  const back = pose === 'up' ? A('M10 50q-8-10-5-24', 5, 24) + A('M38 50q8-10 5-24', 43, 24) : pose === 'desk' ? '' : pose === 'sit' ? A('M11 50q-6 8 3 15', 15, 65) + A('M37 50q6 8-3 15', 33, 65) : pose === 'mic' || pose === 'phone' ? L1 : L1 + R1;
  const front = pose === 'mic' ? A('M37 51q11 4-3-12', 33.500, 38.500) + '<g transform="rotate(-32 32 36)"><rect x="30.500" y="34" width="3.400" height="10" rx="1.200" fill="#15171c"/><circle cx="32.200" cy="32.500" r="3.200" fill="#c3ccd9"/></g>' : pose === 'phone' ? A('M37 51q9 5-2 8', 34, 58.500) + '<rect x="29.500" y="51" width="5.500" height="10" rx="1.300" fill="#15171c"/>' : pose === 'desk' ? A('M11 50q-6 9 5 14', 17, 64) + A('M37 50q6 9-5 14', 31, 64) : '';
  const head = `<g transform="translate(-3.270 -5.180) scale(.4545)">${bust(p, {fig: 1, mood: o.mood, sing: pose === 'mic' || o.sing})}</g>`;
  const cy = pose === 'desk' ? 67 : pose === 'sit' ? 72 : 98, d = p.duo && !o.one ? `<g transform="translate(29 0)">${fig(Object.assign({}, p, {duo: 0, id: p.id + 'b', lk: Object.assign({}, p.lk, p.lk2 || {})}), 0, 0, 1, Object.assign({}, o, {raw: 1}))}</g>` : '';
  const g = `<g class="${o.still ? '' : 'bob'}" style="animation-delay:-${(z % 19) / 10}s">${back}${b}${head}${front}</g>`;
  if (o.raw) return g;
  const G2 = `<g transform="translate(${x} ${y}) scale(${(s * K).toFixed(3)}) translate(${d ? -38.500 : -24} ${-cy})">${d}${g}</g>`;
  const w = (d ? 77 : 44) * K * s, hh = (cy - 6) * K * s, mk = o.mark ? `<g class="hop"><circle cx="${x + w * 0.36}" cy="${y - hh + 6}" r="8" fill="#e23b2e" stroke="#fff" stroke-width="1.800"/><text x="${x + w * 0.36}" y="${y - hh + 10}" font-size="11.500" text-anchor="middle" fill="#fff" ${AF}>!</text></g>` : '';
  return o.tap ? `<g data-a="in" data-k="${esc(o.tap)}" role="button" aria-label="${esc(p.b || 'Quelqu’un')}"><rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh + 6}" fill="transparent"/>${G2}${mk}</g>` : G2;
}

// ---------- Les objets ----------
const skyS = (x, y, w, h, id) => `<g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${R4(x, y, w, h, '#6a3a83')}${P4(`M${x} ${y + h * 0.35}H${x + w}V${y + h}H${x}Z`, '#b0507f')}${P4(`M${x} ${y + h * 0.62}H${x + w}V${y + h}H${x}Z`, '#ff9c5b', 0.5)}<circle cx="${x + w * 0.74}" cy="${y + h * 0.26}" r="${Math.min(13, h * 0.15)}" fill="#f4f6ff"/><circle cx="${x + w * 0.74 - 5}" cy="${y + h * 0.26 - 3}" r="${Math.min(11, h * 0.13)}" fill="#6a3a83"/>${[...Array(Math.round(w / 13))].map((_, i) => { const z = hsh(id + i), bh = h * (0.24 + (z % 40) / 100), bx = x + i * 13.500 - 2; return R4(bx, y + h - bh, 12.500, bh, ['#4a2f63', '#573670', '#43295a'][z % 3]) + [...Array(Math.floor(bh / 9))].map((_, r) => (z >>> r) % 3 ? '' : R4(bx + 2.500 + ((z >>> (r + 4)) % 2) * 4.500, y + h - bh + 4 + r * 9, 3, 4, '#ffd98a')).join(''); }).join('')}</g></g>`;
const plantS = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k || 1})">${P4('M-9 0L-7-16H7L9 0Z', '#e8ecf4')}${P4('M1-16H7L9 0H2Z', '#aab4c6')}${['M0-16C-4-36-20-40-24-54C-10-50-1-36 0-16', 'M0-16C4-38 18-44 26-52C22-36 8-28 0-16', 'M0-16C-2-40-6-54 0-70C7-54 4-36 0-16', 'M0-16C-8-26-20-24-28-30C-18-36-6-28 0-16', 'M0-16C8-24 20-20 30-26C20-34 6-28 0-16'].map((d, i) => P4(d, ['#1f8f5f', '#2fae74', '#17774d', '#2fae74', '#1f8f5f'][i])).join('')}</g>`;
const couchS = (x, y, w, c) => `${R4(x, y - 44, w, 40, c, 9)}${R4(x, y - 44, w, 12, 'rgba(255,255,255,.14)', 6)}${R4(x - 9, y - 30, 20, 34, c, 8)}${R4(x + w - 11, y - 30, 20, 34, c, 8)}${R4(x + w - 11, y - 30, 20, 34, 'rgba(0,0,0,.22)', 8)}${R4(x + 9, y - 14, w - 18, 16, c, 5)}${R4(x + 9, y - 14, w - 18, 16, 'rgba(255,255,255,.1)', 5)}${L4(`M${x + w / 2} ${y - 13}V${y + 1}`, 'rgba(0,0,0,.25)', 1.600)}${R4(x + 2, y + 3, 6, 6, '#0b0e2c')}${R4(x + w - 8, y + 3, 6, 6, '#0b0e2c')}`;
// la console : rangées de faders et de voyants
function deskS(x, y, w, h, rows) {
  const n = Math.floor((w - 16) / 9); let s = P4(`M${x} ${y}H${x + w}L${x + w + 10} ${y + h}H${x - 10}Z`, 'url(#gpl)') + P4(`M${x + 5} ${y + 5}H${x + w - 5}L${x + w + 3} ${y + h - 6}H${x - 3}Z`, '#141945');
  for (let i = 0; i < n; i++) { const X = x + 11 + i * 9, z = hsh('dk' + i); s += `<path d="M${X} ${y + h * 0.42}V${y + h - 11}" stroke="#3a4390" stroke-width="1.400"/>` + R4(X - 2.600, y + h * 0.46 + (z % 100) / 100 * (h * 0.32), 5.200, 5, 'url(#gch)', 1) + `<circle cx="${X}" cy="${y + h * 0.27}" r="2" fill="${['#34f08a', '#34f08a', '#ffd23c', '#ff2a36', '#7fe9ff'][(z >>> 8) % 5]}" class="led" style="animation-delay:-${(z % 30) / 10}s"/>`; }
  return s;
}
const vuS = (x, y, w) => `${R4(x, y, w, w * 0.62, 'url(#gch)', 3)}${R4(x + 2.500, y + 2.500, w - 5, w * 0.62 - 5, '#fff3d2', 2)}<path d="M${x + 6} ${y + w * 0.4}Q${x + w / 2} ${y + 3} ${x + w - 6} ${y + w * 0.4}" stroke="#141945" stroke-width="1" fill="none"/><path d="M${x + w * 0.68} ${y + w * 0.24}Q${x + w * 0.82} ${y + w * 0.29} ${x + w - 6} ${y + w * 0.4}" stroke="#ff2a36" stroke-width="2" fill="none"/><path class="vu" style="transform-origin:${x + w / 2}px ${y + w * 0.58}px" d="M${x + w / 2} ${y + w * 0.56}V${y + w * 0.16}" stroke="#0b0f3a" stroke-width="1.300"/>`;
const micS = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k || 1})"><path d="M0 0V-62M-13 0H13" stroke="url(#gchh)" stroke-width="3"/><rect x="-6" y="-84" width="12" height="24" rx="6" fill="url(#gch)"/><path d="M-6-73H6" stroke="#1a2340" stroke-width="1.400"/><circle cx="14" cy="-74" r="9" fill="rgba(10,13,60,.55)" stroke="url(#gch)" stroke-width="1.600"/></g>`;
const spkS = (x, y, w, h) => `${R4(x, y, w, h, '#11153f', 3)}${R4(x, y, w * 0.3, h, 'rgba(255,255,255,.07)', 3)}<circle cx="${x + w / 2}" cy="${y + h * 0.28}" r="${w * 0.2}" fill="url(#gpl)"/><circle class="boom" style="transform-origin:${x + w / 2}px ${y + h * 0.67}px" cx="${x + w / 2}" cy="${y + h * 0.67}" r="${w * 0.35}" fill="#2a3170"/><circle class="boom" style="transform-origin:${x + w / 2}px ${y + h * 0.67}px" cx="${x + w / 2}" cy="${y + h * 0.67}" r="${w * 0.15}" fill="url(#gpl)"/>`;
// l'écran avec les pistes du logiciel
function dawS(x, y, w, h) { let s = R4(x, y, w, h, '#0a0d33', 3) + R4(x + 3, y + 3, w - 6, h - 6, '#1a2166', 2); const cs = ['#ff2a36', '#ffd23c', '#34f08a', '#7fe9ff', '#ff5fa8']; for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const z = hsh('dw' + r + i); if (z % 4) s += R4(x + 6 + i * (w - 12) / 6, y + 6 + r * (h - 12) / 5, (w - 12) / 6 * (0.5 + (z % 5) / 10), (h - 12) / 5 - 2, cs[r], 1); } return s + `<path class="head" d="M${x + 6} ${y + 4}V${y + h - 4}" stroke="#fff" stroke-width="1.300" style="--w:${w - 14}px"/>`; }
// un disque encadré, petit format, accroché au mur
function wallDisc(w, x, y, s) { const f = {gold: 'url(#ggo)', plat: 'url(#gpl)', diam: 'url(#gdi)'}[w.k]; return `<g transform="translate(${x} ${y}) scale(${s || 1})" data-a="palm" role="button" aria-label="${esc(w.s)}"><rect x="-17" y="-19" width="34" height="40" fill="#0b0f3a"/><rect x="-17" y="-19" width="34" height="40" fill="none" stroke="url(#gch)" stroke-width="2.400"/><circle cx="0" cy="-3" r="12.500" fill="${f}"/><circle cx="0" cy="-3" r="9.500" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".7"/><circle cx="0" cy="-3" r="7" fill="none" stroke="rgba(0,0,0,.18)" stroke-width=".7"/><circle cx="0" cy="-3" r="3.800" fill="#ff2a36"/><circle cx="0" cy="-3" r="1" fill="#0b0f3a"/><rect x="-9" y="13" width="18" height="4" fill="${f}"/></g>`; }
const palmS = pos => S.palm.slice(0, pos.length).map((w, i) => wallDisc(w, pos[i][0], pos[i][1], pos[i][2] || 1)).join('');
// les objets venus des autres Empire
function linkObjs(x, y) {
  let s = '', X = x; if (!S) return s;
  if (S.links.ban) { s += tapG('ban', `<g transform="translate(${X} ${y})">${P4('M-13-15L0-25 13-15Z', 'url(#ggo)')}${R4(-11, -15, 22, 3, 'url(#ggo)')}${[-9, -3, 3, 8].map(a => R4(a - 1, -12, 3, 9, 'url(#ggo)')).join('')}${R4(-13, -3, 26, 3, 'url(#ggo)')}</g>`, 'La banque'); X += 32; }
  if (S.links.ff) { s += tapG('ff', `<g transform="translate(${X} ${y})">${P4('M-13-13C-13-24 13-24 13-13Z', '#e79a3c')}${R4(-14, -13, 28, 3.500, '#63b34a', 1.600)}${R4(-13, -9.500, 26, 4.500, '#6b3417', 2)}${P4('M-13-5H13C13-1 9 0 6 0H-6C-9 0-13-1-13-5Z', '#d98a30')}<g fill="#fff3d2"><circle cx="-5" cy="-18" r="1"/><circle cx="1" cy="-19.500" r="1"/><circle cx="6" cy="-17" r="1"/></g></g>`, 'Le burger'); X += 32; }
  if (S.links.cla) s += tapG('cla', `<g transform="translate(${X} ${y})"><g stroke="#e8ecf4" stroke-width="2"><path d="M-9 0L8-15M9 0L-8-15"/></g>${R4(-11, -18, 22, 4, '#f07a24', 1.500)}<path d="M9-17L13-34" stroke="#f07a24" stroke-width="4"/></g>`, 'La chaise pliante');
  return s;
}
// qui est là aujourd'hui, avec un point d'exclamation s'il a un truc à dire
function crowdHq(spots) {
  if (S.car) return crewL().slice(0, spots.length).map((p, i) => palS(p, spots[i][0], spots[i][1], spots[i][2], spots[i][3], spots[i][3]));
  const L = S.art.filter(p => p.off <= 0 && p.id !== S.self); return spots.slice(0, L.length).map((q, i) => { const p = L[i]; return fig(p, q[0], q[1], q[2], Object.assign({tap: 'p:' + p.id, mark: storyDue(p), flip: q[4]}, {pose: q[3] || 'sit'})); });
}
const logoW = (x, y, w, s, f) => { const t = enseigne().toUpperCase().slice(0, 18); return `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${f || 'url(#gch)'}" ${DF} ${t.length > 4 ? `textLength="${Math.min(w, t.length * s * 0.86)}" lengthAdjust="spacingAndGlyphs"` : ''} stroke="#0b0f3a" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke">${esc(t)}</text>`; };

// ---------- Ton matos : chaque niveau a son dessin, le même dans la chambre et sur la fiche d'achat ----------
const starS = (x, y, k) => `<path d="M${x} ${y - 5 * k}L${x + 1.300 * k} ${y - 1.300 * k} ${x + 5 * k} ${y} ${x + 1.300 * k} ${y + 1.300 * k} ${x} ${y + 5 * k} ${x - 1.300 * k} ${y + 1.300 * k} ${x - 5 * k} ${y} ${x - 1.300 * k} ${y - 1.300 * k}Z" fill="#fff"/>`;
const MICD = [   // (0, 0) = le pied, posé sur le bureau
  () => `<path d="M0 0L8-50 30-62" stroke="url(#gchh)" stroke-width="4" fill="none" stroke-linejoin="round"/><g transform="rotate(24 34 -62)">${R4(27, -74, 14, 24, '#ff2a36', 7)}${R4(27, -69, 14, 4, '#fff')}${R4(27, -61, 14, 4, '#fff')}</g>`,
  () => `<path d="M-7 2L2-14 11 2M2-14V-42L24-56" stroke="#2b3170" stroke-width="3.400" fill="none" stroke-linejoin="round" stroke-linecap="round"/><g transform="rotate(34 29 -60)">${R4(25, -62, 8, 22, '#3a4490', 3)}${R4(24, -50, 10, 4, '#ffd23c')}<circle cx="29" cy="-66" r="8" fill="#aab4c6"/><path d="M22-68h14M22-64h14M26-73v14M32-73v14" stroke="#7d889c" stroke-width=".9"/></g>`,
  () => `<path d="M0 0L5-34-2-56 20-70" stroke="url(#gchh)" stroke-width="4.400" fill="none" stroke-linejoin="round"/><circle cx="5" cy="-34" r="3.400" fill="#2b3170"/><circle cx="-2" cy="-56" r="3" fill="#2b3170"/><circle cx="30" cy="-61" r="13" fill="none" stroke="#2b3170" stroke-width="2"/>${R4(23, -78, 14, 32, 'url(#gch)', 6)}${R4(23, -78, 14, 14, '#8c97aa', 6)}<path d="M23-73h14M23-69h14" stroke="#5f6b85" stroke-width=".9"/><circle cx="30" cy="-55" r="1.800" fill="#ff2a36"/><circle cx="47" cy="-62" r="9" fill="rgba(20,24,70,.5)" stroke="#141945" stroke-width="1.800"/>`,
  () => `<path d="M0 0L6-36-3-60 20-76" stroke="url(#gchh)" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="6" cy="-36" r="4" fill="url(#ggo)"/><circle cx="-3" cy="-60" r="3.600" fill="url(#ggo)"/>${R4(20, -88, 22, 44, 'url(#ggo)', 9)}${R4(23, -85, 16, 21, '#8a5a12', 6)}<path d="M23-80h16M23-75.500h16M23-71h16M27-85v21M31-85v21M35-85v21" stroke="#ffd35e" stroke-width="1.100"/>${R4(20, -61, 22, 5, '#0b0f3a')}<circle cx="31" cy="-51" r="2.200" fill="#ff2a36"/><circle cx="49" cy="-70" r="8.500" fill="rgba(20,24,70,.5)" stroke="url(#ggo)" stroke-width="2"/>${starS(16, -90, 1)}${starS(47, -44, 0.7)}`
];
const ORDD = [   // (0, 0) = le bord gauche de l'écran, au niveau du bureau
  () => `${R4(4, -54, 62, 47, '#d9cba4', 5)}${R4(4, -54, 62, 5, '#efe4c4', 3)}${R4(10, -46, 50, 33, '#17301f', 5)}<path d="M15-39h22M15-33h34M15-27h12M15-21h28" stroke="#5ee08a" stroke-width="2.200"/>${R4(29, -21, 5, 3, '#5ee08a')}${R4(18, -7, 34, 8, '#c4b48a', 2)}<path d="M52-52l14 3-3 13-13-3z" fill="#ffd23c"/><path d="M54-47l8 2M53-43l7 1.600" stroke="#8a6a12" stroke-width="1"/><circle class="blink" cx="60" cy="-9.500" r="1.600" fill="#34f08a"/>`,
  () => `${P4('M8-46H66L70-5H4Z', '#3a4490')}<g transform="translate(12 -42)">${dawS(0, 0, 50, 33)}</g>${P4('M-2-5H76L80 1H-6Z', 'url(#gch)')}${R4(-24, -10, 18, 11, '#c92f3c', 2)}<circle cx="-19" cy="-4.500" r="2.600" fill="url(#gch)"/><circle cx="-12" cy="-4.500" r="2.600" fill="url(#gch)"/><circle class="blink" cx="-8.500" cy="-8" r="1" fill="#34f08a"/>`,
  () => `${R4(0, -58, 72, 48, 'url(#gchh)', 4)}${dawS(3, -55, 66, 42)}${P4('M30-10H42L46 1H26Z', 'url(#gch)')}`,
  () => `${R4(-8, -68, 60, 44, '#141945', 4)}${dawS(-5, -65, 54, 38)}${R4(55, -72, 32, 54, '#141945', 4)}${dawS(58, -69, 26, 48)}${P4('M16-24H28L33 1H11Z', 'url(#gch)')}${P4('M67-18H75L79 1H63Z', 'url(#gch)')}`
];
// l'acoustique : des boîtes d'œufs, un placard, une vraie cabine (coordonnées de la chambre)
const eggS = (x, y) => `${R4(x, y, 27, 17, '#cdb98d', 2)}${[0, 1, 2].map(i => [0, 1].map(r => `<circle cx="${x + 5 + i * 8.500}" cy="${y + 4.700 + r * 7.600}" r="3.100" fill="#a98f5d"/><circle cx="${x + 4.300 + i * 8.500}" cy="${y + 4 + r * 7.600}" r="1.500" fill="#e2d2ab"/>`).join('')).join('')}`;
const foamS = (x, y, w, h, c, d) => { let s = R4(x, y, w, h, c); const n = Math.max(2, Math.round(w / 9)), m = Math.max(2, Math.round(h / 14)), a = w / n, b = h / m; for (let r = 0; r < m; r++) for (let i = 0; i < n; i++) s += P4(`M${(x + i * a).toFixed(1)} ${(y + r * b).toFixed(1)}h${a.toFixed(1)}l${(-a / 2).toFixed(1)} ${b.toFixed(1)}z`, d, 0.55); return s; };
const CABD = [
  () => '',
  () => [[106, 74], [135, 72], [164, 70], [106, 93], [135, 91], [164, 89]].map(q => eggS(q[0], q[1])).join(''),
  () => `${CABD[1]()}${R4(197, 80, 54, 128, '#8a5527', 2)}${foamS(202, 86, 44, 118, '#ff5a7a', '#c92f52')}${P4('M197 80L184 86V206L197 208Z', '#a96a34')}<circle cx="188" cy="148" r="2" fill="#ffd35e"/><path d="M202 93H246" stroke="url(#gchh)" stroke-width="2.600"/><path d="M212 93q0 5-9 9v44h20V102q-9-4-9-9" fill="#2a3bd8"/><path d="M213 104v42" stroke="rgba(0,0,0,.25)" stroke-width="1.400"/><path d="M233 93v25" stroke="#141945" stroke-width="1.600"/>${R4(228.500, 116, 9, 16, 'url(#gch)', 4)}<path d="M229 121h8" stroke="#1a2340" stroke-width="1"/>`,
  () => `${CABD[1]()}${R4(194, 66, 68, 142, '#a5602c', 3)}${R4(194, 66, 68, 7, '#c98a4c', 3)}${R4(200, 88, 56, 66, 'url(#gch)', 4)}${foamS(204, 92, 48, 58, '#ffb35c', '#e08a34')}<path d="M228 92v14" stroke="#141945" stroke-width="1.800"/>${R4(222.500, 104, 11, 20, 'url(#gch)', 5)}<path d="M223 110h10" stroke="#1a2340" stroke-width="1"/><path d="M240 100q8-7 8 4v14" stroke="#141945" stroke-width="2.200" fill="none"/>${R4(245, 116, 6, 10, '#141945', 2.500)}${P4('M206 92L226 92 210 150H204Z', '#fff', 0.35)}${R4(206, 162, 44, 40, '#8a5527', 2)}${R4(243, 178, 3, 10, '#ffd35e', 1)}${R4(212, 74, 32, 11, '#0b0f3a', 3)}<circle class="blink" cx="218" cy="79.500" r="2.800" fill="#ff2a36"/>${TXT(224, 82.500, 15, 7, '#fff', 'REC')}`
];
// la vignette d'une fiche d'achat
const matPic = (k, i) => `<svg class="matp" viewBox="${{mic: '-22 -96 90 104', ord: '-32 -80 126 90', cab: '96 60 172 152'}[k]}" aria-hidden="true">${k === 'cab' && !i ? `<path d="M130 100h100v76H130zM180 100v76M130 138h100" stroke="#e8ecf4" stroke-width="7" fill="#9db2ee"/><path d="M196 176q14-34 40-44" stroke="#8a93b8" stroke-width="5" fill="none" stroke-linecap="round"/>` : {mic: MICD, ord: ORDD, cab: CABD}[k][i]()}</svg>`;
// ce que chaque pote a dans les mains
const PALP = {
  beat: (x, y) => `${P4(`M${x - 13} ${y - 25}H${x + 13}L${x + 15} ${y - 11}H${x - 15}Z`, '#2b3170')}${R4(x - 10, y - 23, 20, 9, '#8feaff', 1)}<path d="M${x - 7} ${y - 18}l3-3 3 5 4-6 3 5 2-2" stroke="#2a37c8" stroke-width="1.400" fill="none"/>`,
  cam: (x, y) => `${R4(x - 11, y - 28, 20, 14, '#1f2430', 2.500)}<circle cx="${x - 2}" cy="${y - 21}" r="5.200" fill="#8c97aa"/><circle cx="${x - 2}" cy="${y - 21}" r="3" fill="#0b0f3a"/><circle class="blink" cx="${x + 6}" cy="${y - 25}" r="1.500" fill="#ff2a36"/>`,
  man: (x, y) => `${R4(x - 9, y - 30, 18, 20, '#a5602c', 2)}${R4(x - 7, y - 27, 14, 16, '#fff', 1)}<path d="M${x - 5} ${y - 23}h10M${x - 5} ${y - 19}h10M${x - 5} ${y - 15}h6" stroke="#8c97aa" stroke-width="1.300"/>`
};
const palS = (p, x, y, s, pose, no) => fig(p, x, y, s, {pose: pose || 'sit', tap: 'c:' + p.r, mark: palDue(p)}) + (no ? '' : `<g pointer-events="none">${PALP[p.r](x, y)}</g>`);
const enseigne = () => S.car && !isSig() && ME() ? ME().b : S.label;

const HQS = [
  // ---------- 0 : la chambre ----------
  () => {
    const car = S.car && !isSig(), M = car && S.mat || {mic: 0, cab: 0, ord: 2}, C1 = car ? crewL().map((p, i) => palS(p, [282, 326, 370][i], 238, 0.355)) : crowdHq([[318, 236, 0.36], [262, 252, 0.33]]);
    return R4(0, 0, 400, 270, '#9db2ee') + P4('M0 0H400V26L0 78Z', '#8297dc') + P4('M0 78L400 26V34L0 86Z', '#c3d0f8') + P4('M0 206H400V270H0Z', '#c79a6b') + P4('M0 206H400V212H0Z', '#dcb68a') +
      skyS(262, 66, 98, 76, 'cw0') + `<path d="M260 64h102v80H260zM311 64v80M260 104h102" fill="none" stroke="#e8ecf4" stroke-width="5"/>` + P4('M252 58H270C268 90 262 120 254 150H248Z', '#ff5a7a') + P4('M352 58H372L378 150H366C360 120 354 90 352 58Z', '#d93a5c') + R4(244, 54, 138, 5, 'url(#gch)', 2) +
      tapG('poster', `<g transform="translate(26 2) rotate(-3 196 120)">${R4(172, 92, 44, 60, '#f0f2f7')}<g transform="translate(172 90) scale(.43)">${OBJ.eclair}</g>${TXT(175, 140, 38, 9.5, '#ff2a36', 'COMPLET')}${TXT(175, 148, 38, 5.4, '#0b0f3a', 'sauf devant', {f: AF})}</g><path d="M216 88h9v8h-9z" fill="#ffd23c" opacity=".9"/>`, 'Poster').repeat(M.cab > 1 ? 0 : 1) + (M.cab ? tapG(['', 'oeufs', 'placard', 'cabine'][M.cab], CABD[M.cab](), ['', 'Les boîtes d’œufs', 'Le placard', 'La cabine'][M.cab]) : '') + palmS(car ? [[22, 108, 0.72], [52, 104, 0.72], [82, 98, 0.72]] : [[150, 88, 0.8], [110, 98, 0.8], [186, 82, 0.8]]) +
      // le bureau et l'écran
      (M.ord > 1 ? spkS(12, 136, 26, 44) : M.ord ? `${R4(8, 160, 18, 20, '#1f2894', 3)}<circle class="boom" style="transform-origin:17px 171px" cx="17" cy="171" r="6" fill="url(#gpl)"/>` : '') + P4('M0 180H196V190H0Z', '#c98a4c') + P4('M0 190H196V196H0Z', '#8a5527') + R4(8, 196, 10, 60, '#8a5527') + R4(178, 196, 10, 60, '#8a5527') +
      fig(meP(), 82, 192, 0.44, {pose: 'desk', tap: 'me'}) + P4('M0 180H196V190H0Z', '#d99a58') + P4('M0 190H196V196H0Z', '#8a5527') + R4(18, 196, 160, 40, '#6f4320') + R4(18, 196, 160, 7, 'rgba(0,0,0,.25)') + (M.ord > 2 ? `${R4(100, 200, 70, 34, '#141945', 2)}${[0, 1, 2].map(r => `${R4(103, 203 + r * 10, 64, 8, '#2b3170', 1)}${[0, 1, 2, 3, 4, 5].map(i => `<circle class="led" style="animation-delay:-${(r * 7 + i * 3) % 10 / 4}s" cx="${108 + i * 7}" cy="${207 + r * 10}" r="1.700" fill="${['#34f08a', '#ffd23c', '#34f08a', '#ff2a36', '#7fe9ff'][(r + i) % 5]}"/>`).join('')}${R4(152, 205 + r * 10, 12, 4, 'url(#gch)', 1)}`).join('')}` : '') +
      tapG(M.ord ? 'ecran' : 'vieuxpc', `<g transform="translate(120 180)">${ORDD[M.ord]()}</g>`, 'L’ordinateur') + tapG('clavier', `${R4(26, 176, 58, 9, '#f4f6fb', 2)}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => R4(31 + i * 6.600, 176, 3, 5, '#0b0f3a')).join('')}`, 'Le clavier') +
      // le micro coiffé d'une chaussette
      tapG(['chaussette', 'micro1', 'micro2', 'micro3'][M.mic], `<g transform="translate(12 178)">${MICD[M.mic]()}</g>`, 'Le micro') +
      // le lit
      R4(214, 208, 186, 34, '#e8ecf4', 6) + P4('M236 200C290 192 360 194 400 200V236H232Z', '#6f86d8') + P4('M236 200C290 192 360 194 400 200V210C350 204 290 204 234 212Z', '#93a6ea') + R4(368, 184, 42, 22, '#fff', 8) + R4(208, 236, 200, 10, '#c98a4c') + C1.slice().reverse().join('') +
      tapG('pizza', `<g transform="rotate(-6 214 256)">${R4(196, 250, 40, 8, '#d99a58')}${R4(196, 247, 40, 4, '#f0c48a')}</g>`, 'La pizza') + linkObjs(36, 262);
  },
  // ---------- 1 : la cave ----------
  () => {
    const C1 = crowdHq([[252, 214, 0.38], [310, 214, 0.38], [364, 250, 0.4, 'stand']]); let br = '';
    for (let r = 0; r < 12; r++) for (let i = 0; i < 12; i++) { const z = hsh('br' + r + ':' + i); br += R4(i * 36 - (r % 2) * 18, r * 17.500, 34, 15.500, ['#b98b74', '#c29780', '#ad7f69', '#bd9079'][z % 4], 1); }
    return R4(0, 0, 400, 270, '#9a705c') + br + P4('M0 0V210C0 60 90 14 200 14S400 60 400 210V0Z', '#6f584d') + `<path d="M0 210C0 60 90 14 200 14S400 60 400 210" stroke="#8f7466" stroke-width="5" fill="none"/>` + P4('M0 206H400V270H0Z', '#6f584d') + P4('M0 206H400V211H0Z', '#8f7466') +
      `<path d="M200 14V52" stroke="#0b0e35" stroke-width="2"/>` + P4('M200 60L108 206H292Z', '#ffe3a0', 0.16) + tapG('ampoule', `<circle class="bulb" cx="200" cy="60" r="9" fill="#ffe9b0"/>${R4(195, 48, 10, 7, 'url(#gch)', 1)}`, 'L’ampoule') +
      // mousse acoustique
      [[60, 96], [96, 96], [60, 132]].map(q => `<g>${R4(q[0], q[1], 33, 33, '#ff5a7a', 2)}${[0, 1, 2].map(i => P4(`M${q[0] + i * 11} ${q[1]}l5.500 33 5.500-33z`, '#c92f52', 0.55)).join('')}</g>`).join('') +
      tapG('vin', `${R4(8, 128, 42, 80, '#8a5527', 2)}${[0, 1, 2].map(r => [0, 1].map(i => `<circle cx="${19 + i * 20}" cy="${142 + r * 24}" r="8.500" fill="#3a1f0d"/>${(r + i) % 3 ? `<circle cx="${19 + i * 20}" cy="${142 + r * 24}" r="6" fill="#1f8f5f"/><circle cx="${17 + i * 20}" cy="${140 + r * 24}" r="1.800" fill="#fff" opacity=".7"/>` : ''}`).join('')).join('')}`, 'Les bouteilles du voisin') + palmS([[262, 92], [304, 92], [262, 136, 0.8], [304, 136, 0.8], [220, 100, 0.8]]) +
      couchS(222, 226, 124, '#a8431f') + C1.slice(0, 2).join('') + fig(meP(), 124, 214, 0.44, {pose: 'desk', tap: 'me'}) + spkS(62, 158, 24, 42) + deskS(70, 194, 118, 34) + tapG('ecran', `${R4(150, 154, 52, 36, 'url(#gchh)', 3)}${dawS(152.500, 156.500, 47, 31)}`, 'L’écran') + R4(66, 228, 10, 30, '#0b0e35') + R4(180, 228, 10, 30, '#0b0e35') +
      (C1[2] || micS(366, 252, 1)) + `<path d="M352 0V44H400" stroke="url(#gchh)" stroke-width="9" fill="none"/>` + tapG('goutte', `<circle class="drip" cx="352" cy="52" r="2.600" fill="#7fe9ff"/><ellipse cx="352" cy="258" rx="13" ry="3" fill="#7fe9ff" opacity=".55"/>`, 'La fuite') +
      tapG('rat', `<g transform="translate(30 254)"><ellipse cx="0" cy="-6" rx="12" ry="7" fill="#aab4c6"/><circle cx="12" cy="-9" r="5" fill="#aab4c6"/><path d="M-11-4C-22-2-24 4-30 0" stroke="#ff9ab0" stroke-width="2" fill="none"/><circle cx="14" cy="-10" r="1" fill="#0b0f3a"/><path d="M7-10C7-19 17-19 17-10" stroke="#ff2a36" stroke-width="2" fill="none"/><circle cx="9" cy="-9" r="2.600" fill="#ff2a36"/></g>`, 'Le rat mélomane') + linkObjs(98, 260);
  },
  // ---------- 2 : le studio ----------
  () => {
    const car = S.car, sgn = isSig(), L = car ? [] : S.art.filter(p => p.off <= 0 && p.id !== S.self), sg = car ? meP() : L[0] || (S.self && AP(S.self)), B = car && !sgn && pal('beat'), eng = !car ? meP() : B && !B.off ? B : sgn ? ingP() : null, CR = car ? crewL().filter(p => p !== eng) : [], C1 = car ? [''].concat(CR.map((p, i) => palS(p, [318, 366, 30][i], [238, 238, 258][i], [0.38, 0.38, 0.42][i], i > 1 ? 'stand' : 'sit', i > 1))) : crowdHq([[0, 0, 0], [318, 238, 0.38], [366, 238, 0.38], [30, 258, 0.42, 'stand']]);
    return R4(0, 0, 400, 270, '#b88a66') + [...Array(14)].map((_, i) => R4(i * 30, 0, 14, 206, '#ab7d5a')).join('') + P4('M0 206H400V270H0Z', '#5b4740') + P4('M0 206H400V211H0Z', '#c9a27e') +
      R4(84, 34, 190, 126, 'url(#gch)', 6) + R4(91, 41, 176, 112, '#ffb35c') + P4('M91 41H267V80L91 120Z', '#ffd9a0', 0.7) + [...Array(8)].map((_, i) => R4(95 + i * 22, 41, 11, 112, '#e08a34', 0, 0.35)).join('') +
      (sgn ? logoW(179, 26, 180, 17) : '') + (sg ? fig(sg, 178, 214, 0.44, {pose: 'mic', tap: car ? 'me' : 'p:' + sg.id, mark: car ? 0 : storyDue(sg), one: 1}) : micS(178, 152, 1)) + R4(84, 153, 190, 60, '#b88a66') + R4(84, 153, 190, 7, 'url(#gch)') + P4('M98 44L150 44 104 150H98Z', '#fff', 0.2) + P4('M236 44H252L206 150H190Z', '#fff', 0.13) +
      tapG('rec', `${R4(290, 40, 46, 20, '#0b0f3a', 4)}<circle class="blink" cx="301" cy="50" r="4.500" fill="#ff2a36"/>${TXT(309, 54, 22, 10, '#fff', 'REC')}`, 'Le voyant REC') + palmS([[34, 62], [34, 112], [308, 92], [352, 92], [352, 44], [308, 138, 0.8], [352, 138, 0.8]]) +
      spkS(62, 166, 26, 38) + spkS(262, 166, 26, 38) + vuS(112, 164, 40) + vuS(158, 164, 40) + vuS(204, 164, 40) + (eng ? fig(eng, 172, 238, 0.42, {pose: 'desk', tap: !car ? 'me' : eng.r ? 'c:' + eng.r : 'ing'}) : '') + deskS(74, 208, 206, 46) + R4(76, 254, 12, 14, '#0b0e35') + R4(266, 254, 12, 14, '#0b0e35') + couchS(292, 246, 100, '#ff2a36') + C1.slice(1).join('') + linkObjs(110, 153);
  },
  // ---------- 3 : le loft ----------
  () => {
    const C1 = crowdHq([[236, 232, 0.41], [292, 232, 0.41], [58, 258, 0.45, 'stand'], [350, 256, 0.45, 'phone', 1], [180, 262, 0.42, 'stand']]);
    return R4(0, 0, 400, 270, '#efe5d8') + skyS(12, 20, 236, 150, 'cw3') + [12, 70, 129, 188, 247].map(x => R4(x - 2.500, 18, 5, 154, '#e8ecf4')).join('') + R4(10, 92, 240, 4, '#e8ecf4') + R4(8, 168, 244, 7, 'url(#gch)') + P4('M258 0H400V206H258Z', '#c9806a') +
      tapG('enseigne', logoW(329, 52, 122, 24), 'Ton enseigne') + `<path d="M268 60H390" stroke="#7fe9ff" stroke-width="2" class="neon"/>` + palmS([[282, 98], [324, 98], [366, 98], [282, 146], [324, 146], [366, 146]]) +
      P4('M0 206H400V270H0Z', '#c98a4c') + P4('M0 206H400V212H0Z', '#f0c48a') + [...Array(7)].map((_, i) => L4(`M${i * 64 - 20} 270L${i * 58 + 14} 212`, 'rgba(80,40,10,.3)', 1.400)).join('') + plantS(24, 208, 0.9) + linkObjs(152, 168) +
      tapG('cafe', `${R4(94, 160, 34, 40, 'url(#gch)', 4)}${R4(99, 166, 24, 12, '#0b0f3a', 2)}<circle cx="104" cy="172" r="2" fill="#34f08a"/>${R4(104, 188, 14, 8, '#fff', 2)}<path class="steam" d="M108 185q3-4 0-8M114 185q3-4 0-8" stroke="#fff" stroke-width="1.600" fill="none"/>`, 'La machine à café') + R4(84, 200, 56, 10, '#0b0f3a') + R4(88, 210, 5, 34, '#0b0f3a') + R4(131, 210, 5, 34, '#0b0f3a') +
      couchS(200, 244, 130, '#f0f2f7') + C1.slice(0, 2).join('') + fig(meP(), 150, 256, 0.47, {pose: 'phone', tap: 'me'}) + C1.slice(2).join('');
  },
  // ---------- 4 : l'immeuble ----------
  () => {
    const C1 = crowdHq([[42, 252, 0.45, 'stand'], [94, 258, 0.45, 'phone'], [322, 256, 0.46, 'stand'], [368, 250, 0.45, 'stand'], [280, 264, 0.45, 'phone']]);
    return R4(0, 0, 400, 270, '#e3e7ef') + P4('M0 0H400V40H0Z', '#c3cad8') + [...Array(9)].map((_, i) => R4(20 + i * 44, 8, 24, 10, '#fffbe6', 2)).join('') + P4('M96 40H304V196H96Z', '#1f2ae0') + P4('M96 40H304V52H96Z', '#1720a6') +
      `<g><circle cx="200" cy="116" r="56" fill="url(#gpl)"/>${[48, 40, 32].map(r => `<circle cx="200" cy="116" r="${r}" fill="none" stroke="rgba(20,30,70,.2)" stroke-width="1.200"/>`).join('')}<circle cx="200" cy="116" r="21" fill="#ff2a36"/><circle cx="200" cy="116" r="4" fill="#0b0f3a"/></g>` + tapG('enseigne', `${R4(110, 104, 180, 26, '#0b0f3a')}${logoW(200, 125, 168, 20)}`, 'Ton enseigne') +
      [[14, 70], [328, 70]].map(q => `${R4(q[0], q[1], 58, 128, 'url(#gch)', 2)}${R4(q[0] + 4, q[1] + 5, 24, 123, '#aab4c6')}${R4(q[0] + 30, q[1] + 5, 24, 123, '#98a3b7')}`).join('') + tapG('ascenseur', `${R4(338, 54, 38, 13, '#0b0f3a', 2)}${TXT(345, 64, 24, 9, '#ff2a36', '▲ 3')}`, 'L’ascenseur') + palmS([[84, 66, 0.7], [84, 104, 0.7], [84, 142, 0.7], [316, 66, 0.7], [316, 104, 0.7], [316, 142, 0.7]]) +
      P4('M0 196H400V270H0Z', '#f4f6fa') + P4('M0 196H400V202H0Z', '#c3cad8') + P4('M96 202H304L330 270H70Z', '#1f2ae0', 0.16) + P4('M150 202H250L262 240H138Z', '#ff2a36', 0.16) + tapG('accueil', `${P4('M132 204H268L276 244H124Z', 'url(#gpl)')}${P4('M132 204H268L269 210H131Z', '#fff')}${TXT(170, 230, 60, 11, '#0b0f3a', 'ACCUEIL', {f: AF})}`, 'L’accueil') + plantS(300, 222, 1.05) + linkObjs(148, 204) + fig(meP(), 236, 262, 0.5, {pose: 'stand', tap: 'me'}) + C1.join('');
  },
  // ---------- 5 : la tour ----------
  () => {
    const C1 = crowdHq([[254, 232, 0.42], [312, 232, 0.42], [44, 254, 0.46, 'stand'], [98, 262, 0.46, 'phone'], [366, 258, 0.46, 'stand', 1]]);
    return skyS(0, 0, 400, 196, 'cw5') + `<g class="heli"><ellipse cx="96" cy="44" rx="16" ry="7" fill="#e8ecf4"/><path d="M82 44l-22-5M96 37v-5M76 32h40" stroke="#e8ecf4" stroke-width="2.200"/><circle cx="104" cy="42" r="4" fill="#0b0f3a"/><circle class="blink" cx="60" cy="38" r="2" fill="#ff2a36"/></g>` + [66, 133, 200, 267, 334].map(x => R4(x - 2, 0, 4, 196, 'url(#gchh)')).join('') + R4(0, 0, 400, 12, 'url(#gch)') +
      P4('M0 190H400V270H0Z', '#4b3a5c') + P4('M0 190H400V196H0Z', 'url(#gch)') + `<ellipse cx="200" cy="236" rx="190" ry="32" fill="#b8475a"/><ellipse cx="200" cy="236" rx="190" ry="32" fill="none" stroke="url(#gch)" stroke-width="3"/><ellipse cx="200" cy="236" rx="150" ry="24" fill="none" stroke="#d2707f" stroke-width="1.200"/><ellipse cx="200" cy="236" rx="110" ry="17" fill="none" stroke="#d2707f" stroke-width="1.200"/>` +
      tapG('statue', `${R4(138, 196, 44, 16, 'url(#gch)', 2)}<circle cx="160" cy="146" r="52" fill="url(#gpl)"/>${[44, 36, 28].map(r => `<circle cx="160" cy="146" r="${r}" fill="none" stroke="rgba(20,30,70,.2)" stroke-width="1.200"/>`).join('')}<circle cx="160" cy="146" r="18" fill="#ff2a36"/><circle cx="160" cy="146" r="3.500" fill="#0b0f3a"/>`, 'Le disque géant') + tapG('enseigne', logoW(300, 66, 170, 28), 'Ton enseigne') + palmS([[250, 104], [292, 104], [334, 104], [376, 104], [250, 150], [292, 150], [334, 150], [376, 150]]) +
      couchS(218, 246, 128, '#f0f2f7') + C1.slice(0, 2).join('') + fig(meP(), 184, 264, 0.52, {pose: 'phone', tap: 'me'}) + C1.slice(2).join('') + `<g transform="translate(24 53) scale(.8)">${linkObjs(122, 268)}</g>`;
  }
];
// l'open space de Monopole, quand tu es stagiaire
function jobScene() {
  const b = {id: 'edo', b: 'Édouard', g: 'h', age: 58, mood: S.job.rel > 60 ? 66 : 38, lk: RIV.mono.lk};
  return R4(0, 0, 400, 270, '#d9dde6') + P4('M0 0H400V34H0Z', '#b9c1ce') + [...Array(6)].map((_, i) => R4(14 + i * 66, 8, 44, 9, '#fffbe6', 2)).join('') + skyS(20, 52, 150, 92, 'cwj') + [20, 95, 170].map(x => R4(x - 2, 50, 4, 96, '#8c97aa')).join('') + tapG('mono', `${R4(196, 54, 186, 40, '#1f2430')}${TXT(206, 81, 166, 19, 'url(#ggo)', 'MONOPOLE')}`, 'Monopole Musique') +
    P4('M0 200H400V270H0Z', '#8792a8') + P4('M0 200H400V206H0Z', '#aab4c6') + [[210, 122], [252, 122], [294, 122], [336, 122]].map((q, i) => wallDisc({k: ['gold', 'plat', 'gold', 'diam'][i], s: 'Un disque d’un autre'}, q[0], q[1])).join('') + fig(b, 336, 252, 0.5, {tap: 'edo', flip: 1}) +
    tapG('photocop', `${R4(26, 168, 62, 62, '#f4f6fa', 4)}${R4(26, 168, 62, 10, '#aab4c6', 3)}${R4(34, 186, 30, 5, '#0b0f3a')}<circle class="blink" cx="78" cy="188" r="3" fill="#ff2a36"/>${R4(20, 206, 14, 4, '#fff')}`, 'La photocopieuse') +
    fig(meP(), 172, 254, 0.5, {pose: 'stand', tap: 'me'}) + tapG('cafes', `<g transform="translate(206 208)">${R4(-24, 0, 52, 5, 'url(#gch)', 2)}${[-18, -6, 6, 18].map(x => `${R4(x - 4, -11, 9, 11, '#fff', 1.500)}<path class="steam" d="M${x} -13q3-4 0-8" stroke="#fff" stroke-width="1.500" fill="none"/>`).join('')}</g>`, 'Les cafés') + plantS(112, 232, 1);
}
function hqScene() {
  const j = S.job, i = S.car ? (isSig() ? 2 : S.lieu || 0) : S.hq, s = j ? jobScene() : HQS[i]();
  return `<svg viewBox="0 0 400 270" class="scn" role="img" aria-label="${esc(j ? 'Monopole Musique' : isSig() ? 'Le studio de ' + S.label : HQ[i].n)}">${s}</svg>`;
}
// ce que répondent les objets quand on les touche
const SAY = {
  poster: ['Ce concert n’a jamais eu lieu. Le poster, si.', 'Il tient avec du chewing-gum. Menthe.'], ecran: ['47 onglets ouverts, dont un qui fait de la musique.', 'Le ventilateur souffle en do dièse.', 'Projet : « FINAL_vraifinal_3b ».'], clavier: ['Il manque le fa. Tu composes sans.', 'Une miette sous le si bémol. Elle fait partie du son.'],
  chaussette: ['Une chaussette propre. Enfin, elle l’était en octobre.', 'Pointure 42. Très bonne pour les « p ».'], pizza: ['Quatre fromages, dont un que tu n’avais pas commandé.', 'Elle est là depuis mardi. Lequel, on ne sait plus.'], ampoule: ['Elle clignote sur le temps. Personne ne lui a demandé.'], vin: ['Le voisin les compte chaque dimanche.', '« Ne touche pas au Bourgogne », dit le mot. Le Bourgogne est à toi, donc.'],
  goutte: ['Ploc. 92 BPM.', 'Un ingé son l’a déjà samplée.'], rat: ['Il vient pour le boom-bap. Il part pendant la trap.', 'Tu l’as appelé Mixeur.'], rec: ['Quand c’est rouge, on se tait. Quand c’est éteint, on se tait aussi, on sait jamais.'], enseigne: ['Ton nom, en métal. Ta mère a une photo.', 'Trois lettres ont coûté plus cher que ta première voiture.'], cafe: ['4 000 €. Il a le goût de 4 000 €. Un peu brûlé.', 'Personne ne sait la nettoyer. Personne n’en parle.'],
  micro1: ['Il grésille en la. Tu composes en la.', 'Le scotch fait partie du son.'], micro2: ['Il entend tout. Même ce que tu penses du voisin.', 'L’anti-pop a déjà arrêté onze postillons.'], micro3: ['Un crooner a pleuré dedans en 1961. Tu l’essuies avec respect.', 'Ta mère l’a pris pour un trophée. Elle n’a pas tort.'],
  oeufs: ['Soixante-douze œufs. Tu ne veux plus jamais voir une omelette.', 'Ça n’isole rien. Mais ça rassure.'], placard: ['Tu rappes entre un manteau et une parka. Très bon public.', 'On n’entend plus la rue. On sent un peu la naphtaline.'], cabine: ['Porte fermée, le monde s’arrête. Porte ouverte, ta mère demande si tu as faim.', 'Elle a coûté plus cher que le reste de la chambre. Chambre comprise.'],
  vieuxpc: ['Il démarre en onze minutes. Tu écris un couplet pendant ce temps.', 'Une mise à jour est disponible depuis 2014.'],
  ascenseur: ['Il passe ton dernier tube. En version flûte de Pan.'], accueil: ['« Vous avez rendez-vous ? » C’est ton immeuble. « Vous avez rendez-vous ? »'], statue: ['Onze tonnes de platine. Enfin, d’inox. Chut.'], mono: ['Ils ont trente étages et zéro fenêtre qui s’ouvre.'], photocop: ['Bourrage papier. Depuis 2019.', 'Elle garde tout en mémoire. Intéressant.'], cafes: ['Allongé, serré, noisette, et « surprends-moi ». Celui-là est pour Édouard.'],
  ban: ['Un petit temple doré. Il est lourd, et un peu condescendant.'], ff: ['Un burger en résine. Enfin, tu espères qu’il est en résine.'], cla: ['Une chaise pliante. Personne ne s’assoit dessus. On sait à qui elle est.']
};
const sayK = k => pick(SAY[k] || ['Joli.']);
