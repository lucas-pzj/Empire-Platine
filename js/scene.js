'use strict';
// ===================== LES DÉCORS : de la chambre à la tour =====================
const PNT = ['#141833', '#2c3350', '#4b4a58', '#1d2a5c', '#5a5146', '#0e1022', '#6b7486'];
const tapG = (k, inner, l) => `<g data-a="say" data-k="${k}" role="button" aria-label="${esc(l || k)}">${inner}</g>`;
const R4 = (x, y, w, h, f, r, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''}${o ? ` opacity="${o}"` : ''}/>`;
const P4 = (d, f, o) => `<path d="${d}" fill="${f}"${o ? ` opacity="${o}"` : ''}/>`;
const L4 = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${o ? ` opacity="${o}"` : ''}/>`;

// ---------- Quelqu'un en pied : (x, y) = les pieds, ou les fesses quand la personne est assise ----------
function fig(p, x, y, s, o) {
  o = o || {}; const L = p.lk || {}, z = hsh('pn' + (p.id || p.b)), pant = o.pant || PNT[z % PNT.length], sk = SKN[L.sk || 0], top = L.top === 'chef' ? '#fbfbfd' : L.top === 'armure' || L.mk === 'robot' ? 'url(#gpl)' : L.tc || '#2a3bd8', arm = L.top === 'debardeur' ? sk[0] : top, hand = L.mk === 'robot' ? 'url(#gch)' : sk[0], pose = o.pose || 'stand', sit = pose === 'sit' || pose === 'desk';
  const A1 = (d, h) => `<path d="${d}" stroke="${arm}" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="rgba(0,0,0,.16)" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o.lit === 'l' ? 'opacity="0"' : ''}/><circle cx="${h[0]}" cy="${h[1]}" r="8.500" fill="${hand}"/>`;
  let b = '';
  if (pose !== 'desk') {
    b += sit ? `<path d="M36 196C22 214 20 226 24 240L28 292H46L46 238 58 210ZM84 196C98 214 100 226 96 240L92 292H74L74 238 62 210Z" fill="${pant}"/><path d="M84 196C98 214 100 226 96 240L92 292H82L84 238 74 208Z" fill="rgba(0,0,0,.22)"/><path d="M20 290H47V301H14C14 294 17 291 20 290ZM73 290H100C103 291 106 294 106 301H73Z" fill="#f2f4f8"/><path d="M14 298H47V301H14ZM73 298H106V301H73Z" fill="#9aa5b8"/>`
      : `<path d="M34 190H86L84 326H65L60 226 55 326H36Z" fill="${pant}"/><path d="M62 190H86L84 326H70L66 226Z" fill="rgba(0,0,0,.22)"/><path d="M30 324H56V336H24C24 329 27 326 30 324ZM64 324H90C94 326 97 329 97 336H64Z" fill="#f2f4f8"/><path d="M24 333H56V336H24ZM64 333H97V336H64Z" fill="#9aa5b8"/>`;
  }
  b += `<path d="M16 124C28 110 92 110 104 124L94 204C80 212 40 212 26 204Z" fill="${top}"/><path d="M72 112C92 114 100 118 104 124L94 204C86 208 78 209 72 210C80 170 82 140 72 112Z" fill="rgba(0,0,0,.2)"/>`;
  if (['survet', 'hoodie', 'doudoune'].includes(L.top)) b += `<path d="M60 128V206" stroke="url(#gchh)" stroke-width="2.600"/>`;
  if (L.top === 'survet') b += `<path d="M24 140L32 204M96 140L88 204" stroke="#fff" stroke-width="2.400" opacity=".85"/>`;
  if (L.top === 'chef') b += circ([[50, 150, 2.200], [70, 150, 2.200], [50, 168, 2.200], [70, 168, 2.200]], '#2a3157');
  if (L.top === 'costard' || L.top === 'blazer' || L.top === 'gilet') b += `<path d="M60 142L52 208H68Z" fill="${L.top === 'gilet' ? '#f3ead8' : '#f4f5f8'}"/>`;
  const head = bust(p, {mood: o.mood, sing: pose === 'mic' || o.sing});
  const back = pose === 'mic' ? A1('M22 128L6 162-8 190', [-8, 192]) : pose === 'up' ? A1('M22 128L4 96 14 58', [14, 54]) + A1('M98 128L116 96 106 58', [106, 54]) : pose === 'desk' ? '' : pose === 'sit' ? A1('M20 130L12 170 34 198', [36, 200]) + A1('M100 130L108 170 86 198', [84, 200]) : A1('M20 130L11 166 16 200', [16, 204]) + A1('M100 130L109 166 104 200', [104, 204]);
  const front = pose === 'mic' ? A1('M98 130L112 152 82 104', [80, 102]) + `<g transform="rotate(-28 76 96)"><rect x="72" y="92" width="8" height="26" rx="3" fill="#0e1022"/><circle cx="76" cy="88" r="7.500" fill="url(#gch)"/></g>` : pose === 'phone' ? A1('M98 130L108 168 78 160', [76, 158]) + `<rect x="66" y="144" width="13" height="22" rx="2.500" fill="#0e1022"/><rect x="68" y="147" width="9" height="15" fill="#7fe9ff"/>` : pose === 'desk' ? A1('M20 130L14 168 40 178', [44, 178]) + A1('M100 130L106 168 80 178', [76, 178]) : '';
  const cy = sit ? (pose === 'desk' ? 186 : 206) : 336, d = p.duo && !o.one ? `<g transform="translate(74 0)">${fig(Object.assign({}, p, {duo: 0, id: p.id + 'b', lk: Object.assign({}, p.lk, p.lk2 || {})}), 0, 0, 1, Object.assign({}, o, {raw: 1}))}</g>` : '';
  const g = `<g class="${o.still ? '' : 'bob'}" style="animation-delay:-${(z % 19) / 10}s">${back}${b}${head}${front}</g>`;
  if (o.raw) return g;
  const sh = sit ? '' : `<ellipse cx="${x}" cy="${y}" rx="${(d ? 78 : 44) * s}" ry="${7 * s}" fill="#050724" opacity=".32"/>`;
  const G2 = sh + `<g transform="translate(${x} ${y}) scale(${s}) translate(${d ? -97 : -60} ${-cy})">${d}${g}</g>`;
  const w = (d ? 190 : 116) * s, hh = (sit ? 215 : 336) * s, mk = o.mark ? `<g class="hop"><circle cx="${x + w * 0.36}" cy="${y - hh + 6}" r="8" fill="#ff2a36" stroke="#fff" stroke-width="1.800"/><text x="${x + w * 0.36}" y="${y - hh + 10}" font-size="11.500" text-anchor="middle" fill="#fff" ${AF}>!</text></g>` : '';
  return o.tap ? `<g data-a="in" data-k="${esc(o.tap)}" role="button" aria-label="${esc(p.b || 'Quelqu’un')}"><rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh + 6}" fill="transparent"/>${G2}${mk}</g>` : G2;
}

// ---------- Les objets ----------
const skyS = (x, y, w, h, id) => `<g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${R4(x, y, w, h, '#0a0d3c')}${P4(`M${x} ${y + h * 0.35}H${x + w}V${y + h}H${x}Z`, '#1c2391')}${P4(`M${x} ${y + h * 0.62}H${x + w}V${y + h}H${x}Z`, '#ff5a7a', 0.5)}<circle cx="${x + w * 0.74}" cy="${y + h * 0.26}" r="${Math.min(13, h * 0.15)}" fill="#f4f6ff"/><circle cx="${x + w * 0.74 - 5}" cy="${y + h * 0.26 - 3}" r="${Math.min(11, h * 0.13)}" fill="#0a0d3c"/>${[...Array(Math.round(w / 13))].map((_, i) => { const z = hsh(id + i), bh = h * (0.24 + (z % 40) / 100), bx = x + i * 13.500 - 2; return R4(bx, y + h - bh, 12.500, bh, ['#0b0e35', '#10144a', '#0d1140'][z % 3]) + [...Array(Math.floor(bh / 9))].map((_, r) => (z >>> r) % 3 ? '' : R4(bx + 2.500 + ((z >>> (r + 4)) % 2) * 4.500, y + h - bh + 4 + r * 9, 3, 4, '#ffd98a')).join(''); }).join('')}</g></g>`;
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
  const L = S.art.filter(p => p.off <= 0 && p.id !== S.self); return spots.slice(0, L.length).map((q, i) => { const p = L[i]; return fig(p, q[0], q[1], q[2], Object.assign({tap: 'p:' + p.id, mark: storyDue(p), flip: q[4]}, {pose: q[3] || 'sit'})); });
}
const logoW = (x, y, w, s, f) => { const t = S.label.toUpperCase().slice(0, 18); return `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${f || 'url(#gch)'}" ${DF} ${t.length > 4 ? `textLength="${Math.min(w, t.length * s * 0.86)}" lengthAdjust="spacingAndGlyphs"` : ''} stroke="#0b0f3a" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke">${esc(t)}</text>`; };

const HQS = [
  // ---------- 0 : la chambre ----------
  () => {
    const C1 = crowdHq([[318, 236, 0.36], [262, 252, 0.33]]);
    return R4(0, 0, 400, 270, '#2a37d6') + P4('M0 0H400V26L0 78Z', '#1b2499') + P4('M0 78L400 26V34L0 86Z', '#4a59ff') + P4('M0 206H400V270H0Z', '#131a72') + P4('M0 206H400V212H0Z', '#4654f0') +
      skyS(262, 66, 98, 76, 'cw0') + `<path d="M260 64h102v80H260zM311 64v80M260 104h102" fill="none" stroke="#e8ecf4" stroke-width="5"/>` + P4('M252 58H270C268 90 262 120 254 150H248Z', '#ff5a7a') + P4('M352 58H372L378 150H366C360 120 354 90 352 58Z', '#d93a5c') + R4(244, 54, 138, 5, 'url(#gch)', 2) +
      tapG('poster', `<g transform="translate(26 2) rotate(-3 196 120)">${R4(172, 92, 44, 60, '#f0f2f7')}<g transform="translate(172 90) scale(.43)">${OBJ.eclair}</g>${TXT(175, 140, 38, 9.5, '#ff2a36', 'COMPLET')}${TXT(175, 148, 38, 5.4, '#0b0f3a', 'sauf devant', {f: AF})}</g><path d="M216 88h9v8h-9z" fill="#ffd23c" opacity=".9"/>`, 'Poster') + palmS([[150, 88, 0.8], [110, 98, 0.8], [186, 82, 0.8]]) +
      // le bureau et l'écran
      spkS(12, 136, 26, 44) + P4('M0 180H196V190H0Z', '#c98a4c') + P4('M0 190H196V196H0Z', '#8a5527') + R4(8, 196, 10, 60, '#8a5527') + R4(178, 196, 10, 60, '#8a5527') +
      fig(meP(), 82, 192, 0.44, {pose: 'desk', tap: 'me'}) + P4('M0 180H196V190H0Z', '#d99a58') + P4('M0 190H196V196H0Z', '#8a5527') + R4(18, 196, 160, 40, '#6f4320') + R4(18, 196, 160, 7, 'rgba(0,0,0,.25)') +
      tapG('ecran', `${R4(120, 122, 72, 48, 'url(#gchh)', 4)}${dawS(123, 125, 66, 42)}${P4('M150 170H162L166 181H146Z', 'url(#gch)')}`, 'L’écran') + tapG('clavier', `${R4(26, 176, 58, 9, '#f4f6fb', 2)}${[0, 1, 2, 3, 4, 5, 6, 7].map(i => R4(31 + i * 6.600, 176, 3, 5, '#0b0f3a')).join('')}`, 'Le clavier') +
      // le micro coiffé d'une chaussette
      tapG('chaussette', `<path d="M12 178L20 128 42 116" stroke="url(#gchh)" stroke-width="4" fill="none" stroke-linejoin="round"/><g transform="rotate(24 46 116)">${R4(39, 104, 14, 24, '#ff2a36', 7)}${R4(39, 109, 14, 4, '#fff')}${R4(39, 117, 14, 4, '#fff')}</g>`, 'Le micro à chaussette') +
      // le lit
      R4(214, 208, 186, 34, '#e8ecf4', 6) + P4('M236 200C290 192 360 194 400 200V236H232Z', '#7d8cff') + P4('M236 200C290 192 360 194 400 200V210C350 204 290 204 234 212Z', '#a9b4ff') + R4(368, 184, 42, 22, '#fff', 8) + R4(208, 236, 200, 10, '#c98a4c') + C1.slice().reverse().join('') +
      tapG('pizza', `<g transform="rotate(-6 214 256)">${R4(196, 250, 40, 8, '#d99a58')}${R4(196, 247, 40, 4, '#f0c48a')}</g>`, 'La pizza') + linkObjs(36, 262);
  },
  // ---------- 1 : la cave ----------
  () => {
    const C1 = crowdHq([[252, 214, 0.38], [310, 214, 0.38], [364, 250, 0.4, 'stand']]); let br = '';
    for (let r = 0; r < 12; r++) for (let i = 0; i < 12; i++) { const z = hsh('br' + r + ':' + i); br += R4(i * 36 - (r % 2) * 18, r * 17.500, 34, 15.500, ['#2433c0', '#2a3bd8', '#1f2ca8', '#2b39cc'][z % 4], 1); }
    return R4(0, 0, 400, 270, '#131a72') + br + P4('M0 0V210C0 60 90 14 200 14S400 60 400 210V0Z', '#0d1257') + `<path d="M0 210C0 60 90 14 200 14S400 60 400 210" stroke="#4654f0" stroke-width="5" fill="none"/>` + P4('M0 206H400V270H0Z', '#0d1257') + P4('M0 206H400V211H0Z', '#3542d6') +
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
    const L = S.art.filter(p => p.off <= 0 && p.id !== S.self), sg = L[0] || (S.self && AP(S.self)), C1 = crowdHq([[0, 0, 0], [318, 238, 0.38], [366, 238, 0.38], [30, 258, 0.42, 'stand']]);
    return R4(0, 0, 400, 270, '#2230cc') + [...Array(14)].map((_, i) => R4(i * 30, 0, 14, 206, '#1b2499')).join('') + P4('M0 206H400V270H0Z', '#0d1257') + P4('M0 206H400V211H0Z', '#4654f0') +
      R4(84, 34, 190, 126, 'url(#gch)', 6) + R4(91, 41, 176, 112, '#ffb35c') + P4('M91 41H267V80L91 120Z', '#ffd9a0', 0.7) + [...Array(8)].map((_, i) => R4(95 + i * 22, 41, 11, 112, '#e08a34', 0, 0.35)).join('') +
      (sg ? fig(sg, 178, 214, 0.44, {pose: 'mic', tap: 'p:' + sg.id, mark: storyDue(sg), one: 1}) : micS(178, 152, 1)) + R4(84, 153, 190, 60, '#2230cc') + R4(84, 153, 190, 7, 'url(#gch)') + P4('M98 44L150 44 104 150H98Z', '#fff', 0.2) + P4('M236 44H252L206 150H190Z', '#fff', 0.13) +
      tapG('rec', `${R4(290, 40, 46, 20, '#0b0f3a', 4)}<circle class="blink" cx="301" cy="50" r="4.500" fill="#ff2a36"/>${TXT(309, 54, 22, 10, '#fff', 'REC')}`, 'Le voyant REC') + palmS([[34, 62], [34, 112], [308, 92], [352, 92], [352, 44], [308, 138, 0.8], [352, 138, 0.8]]) +
      spkS(62, 166, 26, 38) + spkS(262, 166, 26, 38) + vuS(112, 164, 40) + vuS(158, 164, 40) + vuS(204, 164, 40) + fig(meP(), 172, 238, 0.42, {pose: 'desk', tap: 'me'}) + deskS(74, 208, 206, 46) + R4(76, 254, 12, 14, '#0b0e35') + R4(266, 254, 12, 14, '#0b0e35') + couchS(292, 246, 100, '#ff2a36') + C1.slice(1).join('') + linkObjs(110, 153);
  },
  // ---------- 3 : le loft ----------
  () => {
    const C1 = crowdHq([[236, 232, 0.41], [292, 232, 0.41], [58, 258, 0.45, 'stand'], [350, 256, 0.45, 'phone', 1], [180, 262, 0.42, 'stand']]);
    return R4(0, 0, 400, 270, '#2d3bdb') + skyS(12, 20, 236, 150, 'cw3') + [12, 70, 129, 188, 247].map(x => R4(x - 2.500, 18, 5, 154, '#e8ecf4')).join('') + R4(10, 92, 240, 4, '#e8ecf4') + R4(8, 168, 244, 7, 'url(#gch)') + P4('M258 0H400V206H258Z', '#1b2499') +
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
      P4('M0 190H400V270H0Z', '#0b0f4a') + P4('M0 190H400V196H0Z', 'url(#gch)') + `<ellipse cx="200" cy="236" rx="190" ry="32" fill="#1f2ae0"/><ellipse cx="200" cy="236" rx="190" ry="32" fill="none" stroke="url(#gch)" stroke-width="3"/><ellipse cx="200" cy="236" rx="150" ry="24" fill="none" stroke="#5a6cff" stroke-width="1.200"/><ellipse cx="200" cy="236" rx="110" ry="17" fill="none" stroke="#5a6cff" stroke-width="1.200"/>` +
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
  const j = S.job, s = j ? jobScene() : HQS[S.hq]();
  return `<svg viewBox="0 0 400 270" class="scn" role="img" aria-label="${esc(j ? 'Monopole Musique' : HQ[S.hq].n)}">${s}</svg>`;
}
// ce que répondent les objets quand on les touche
const SAY = {
  poster: ['Ce concert n’a jamais eu lieu. Le poster, si.', 'Il tient avec du chewing-gum. Menthe.'], ecran: ['47 onglets ouverts, dont un qui fait de la musique.', 'Le ventilateur souffle en do dièse.', 'Projet : « FINAL_vraifinal_3b ».'], clavier: ['Il manque le fa. Tu composes sans.', 'Une miette sous le si bémol. Elle fait partie du son.'],
  chaussette: ['Une chaussette propre. Enfin, elle l’était en octobre.', 'Pointure 42. Très bonne pour les « p ».'], pizza: ['Quatre fromages, dont un que tu n’avais pas commandé.', 'Elle est là depuis mardi. Lequel, on ne sait plus.'], ampoule: ['Elle clignote sur le temps. Personne ne lui a demandé.'], vin: ['Le voisin les compte chaque dimanche.', '« Ne touche pas au Bourgogne », dit le mot. Le Bourgogne est à toi, donc.'],
  goutte: ['Ploc. 92 BPM.', 'Un ingé son l’a déjà samplée.'], rat: ['Il vient pour le boom-bap. Il part pendant la trap.', 'Tu l’as appelé Mixeur.'], rec: ['Quand c’est rouge, on se tait. Quand c’est éteint, on se tait aussi, on sait jamais.'], enseigne: ['Ton nom, en métal. Ta mère a une photo.', 'Trois lettres ont coûté plus cher que ta première voiture.'], cafe: ['4 000 €. Il a le goût de 4 000 €. Un peu brûlé.', 'Personne ne sait la nettoyer. Personne n’en parle.'],
  ascenseur: ['Il passe ton dernier tube. En version flûte de Pan.'], accueil: ['« Vous avez rendez-vous ? » C’est ton immeuble. « Vous avez rendez-vous ? »'], statue: ['Onze tonnes de platine. Enfin, d’inox. Chut.'], mono: ['Ils ont trente étages et zéro fenêtre qui s’ouvre.'], photocop: ['Bourrage papier. Depuis 2019.', 'Elle garde tout en mémoire. Intéressant.'], cafes: ['Allongé, serré, noisette, et « surprends-moi ». Celui-là est pour Édouard.'],
  ban: ['Un petit temple doré. Il est lourd, et un peu condescendant.'], ff: ['Un burger en résine. Enfin, tu espères qu’il est en résine.'], cla: ['Une chaise pliante. Personne ne s’assoit dessus. On sait à qui elle est.']
};
const sayK = k => pick(SAY[k] || ['Joli.']);
