'use strict';
// ===================== CŒUR : OUTILS, ÉTAT, ARGENT, SAUVEGARDES =====================
let S = null;          // la partie en cours
let SLOT = 1;          // emplacement de sauvegarde actif
let Q = [];            // file des fenêtres (événements, menus)
let NOTES = [];        // messages courts à afficher
let VIEW = 'start';    // écran affiché : start ou game

const rnd = (a, b) => a + Math.random() * (b - a);
const ri = (a, b) => Math.floor(rnd(a, b + 1));
const chance = p => Math.random() < p;
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const avg = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const sum = (a, f) => a.reduce((s, x) => s + (f ? f(x) : x), 0);
const uid = () => Math.random().toString(36).slice(2, 9);
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])); }
function hsh(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return h; }
// hasard rejouable : la même graine donne toujours le même son, le même visage, la même pochette
function rng(seed) { let a = hsh(seed) || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const NF0 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 0});
const NF1 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 1});
const NF2 = new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2});
function fmt(n) {
  n = +n || 0; const a = Math.abs(n), s = n <= -0.5 ? '−' : '';
  if (a >= 1e9) return s + NF2.format(a / 1e9) + ' Md€';
  if (a >= 1e6) return s + NF2.format(a / 1e6) + ' M€';
  return s + NF0.format(Math.round(a)) + ' €';
}
const sfmt = n => (n >= 0.5 ? '+' : '') + fmt(n);
const nb = n => NF0.format(Math.round(n || 0));
// grands nombres : 12 400, 340 k, 2,4 M
function big(n) { n = +n || 0; const a = Math.abs(n); if (a >= 1e9) return NF2.format(n / 1e9) + ' Md'; if (a >= 1e6) return NF1.format(n / 1e6) + ' M'; if (a >= 1e5) return NF0.format(n / 1e3) + ' k'; return NF0.format(Math.round(n)); }
const cap1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
// « de Lyon », « d’Olympe », « du Comptable », « des Zéro », « aux Zéro »
const de = s => /^Les /.test(s) ? 'des ' + s.slice(4) : /^Le /.test(s) ? 'du ' + s.slice(3) : /^[aeiouhéèêâîïôûAEIOUHÉÈÊÂÎÏÔÛ]/.test(s) ? 'd’' + s : 'de ' + s;
const aL = s => /^Les /.test(s) ? 'aux ' + s.slice(4) : /^Le /.test(s) ? 'au ' + s.slice(3) : 'à ' + s;
const aLb = s => aL(esc(s)).replace(/^(aux|au|à) (.*)$/, '$1 <b>$2</b>'), deB = s => de(esc(s)).replace(/^(des |du |de |d’)(.*)$/, '$1<b>$2</b>');
const plur = (n, a, b) => n + ' ' + (n > 1 ? b || a + 's' : a);
// accords : {il|elle} selon la personne, {il|elle|ils} pour un duo
const DUO1 = {Il: 'L’un des deux', il: 'l’un des deux', lui: 'eux', Lui: 'Eux', le: 'les', son: 'leur', sa: 'leur', ses: 'leurs', Son: 'Leur', Sa: 'Leur', Ses: 'Leurs'};
const gx = (p, s) => String(s).replace(/\{([^{}|]*)\|([^{}|]*)(?:\|([^{}|]*))?\}/g, (m, a, b, c) => p && p.duo ? (c != null ? c : DUO1[a] || a) : p && p.g === 'f' ? b : a);
const me = s => gx({g: S ? S.g : 'h'}, s);

function dateStr() { return cap1(MOIS[S.m]) + ' ' + S.y; }
function note(t) { if (t) NOTES.push(t); }
function logm(t) { S.log.unshift({d: dateStr(), t}); if (S.log.length > 140) S.log.pop(); }
function ach(k) { if (!S || S.ach[k]) return; const a = ACH.find(x => x[0] === k); if (!a) return; S.ach[k] = S.t + 1; note('Succès : ' + a[1]); logm('Succès : ' + a[1]); }
function pushModal(m) { if (m) Q.push(m); }
const stat = (k, n) => { S.stat[k] = (S.stat[k] || 0) + (n == null ? 1 : n); return S.stat[k]; };
const since = k => S.t - (S.seen[k] == null ? -99 : S.seen[k]);

// ---------- L'argent ----------
const poor = a => S.cash >= a ? false : 'Il te manque ' + fmt(a - S.cash);
function pay(a) { S.cash -= Math.round(a); }
function earn(a, k) { a = Math.round(a); S.cash += a; if (k) S.mon[k] = (S.mon[k] || 0) + a; return a; }
function spend(a, k) { a = Math.round(a); S.cash -= a; if (k) S.mon[k] = (S.mon[k] || 0) - a; return a; }

// ---------- Effets : applique et renvoie un petit résumé lisible ----------
const FXN = {hype: 'hype', cred: 'respect', fame: 'renom', happy: 'moral', stress: 'stress', health: 'santé', oreille: 'oreille', tchatche: 'tchatche', prod: 'prod', reseau: 'réseau'};
function fx(o) {
  const c = []; if (!o) return '';
  if (o.cash) { S.cash += Math.round(o.cash); S.mon.div = (S.mon.div || 0) + Math.round(o.cash); c.push(sfmt(o.cash)); }
  for (const k in FXN) if (o[k]) {
    const T = ['oreille', 'tchatche', 'prod', 'reseau'].includes(k) ? S.sk : S, b = T[k]; T[k] = clamp(T[k] + (k === 'fame' && o[k] > 0 ? o[k] * 0.75 * Math.max(0, 1 - b / 110) : o[k])); const d = Math.round(T[k] - b);
    if (d) c.push(FXN[k] + ' ' + (d > 0 ? '+' : '−') + Math.abs(d));
  }
  if (o.fisc) S.fisc = clamp(S.fisc + o.fisc);
  return c.length ? ' (' + c.map(x => x.replace(/ /g, '\u00a0')).join(', ') + ')' : '';
}
const ok = (t, o) => me(t) + fx(o);
const chipT = x => String(x || '').replace(/^\s*\(|\)\s*$/g, '').replace(/\)\s*\(/g, ' · ');
// ce qui arrive à un artiste, et ce qu'il en retient
function touch(p, o, mem, v) {
  if (!p) return ''; const c = [];
  for (const k of ['rel', 'mood', 'fat', 'ego', 'hy']) if (o && o[k]) { let d = o[k]; if (k === 'rel' && d < 0 && p.tr === 'susceptible') d *= 1.5; const b = p[k]; p[k] = clamp(p[k] + d); const r = Math.round(p[k] - b); if (r && k !== 'ego') c.push({rel: 'lien', mood: 'humeur', fat: 'fatigue', hy: 'buzz'}[k] + ' ' + (r > 0 ? '+' : '−') + Math.abs(r)); }
  if (o && o.fans) { const f = Math.round(o.fans); p.fans = clamp(p.fans + f, 50, 9e6); c.push((f > 0 ? '+' : '−') + big(Math.abs(f)) + ' fans'); }
  if (mem) recall(p, mem, v || 0);
  return c.length ? ' (' + esc(p.b).replace(/ /g, '\u00a0') + ' : ' + c.map(x => x.replace(/ /g, '\u00a0')).join(', ') + ')' : '';
}
function recall(p, x, v) { if (!p.mem) p.mem = []; if (p.tr === 'susceptible' && v < 0) v *= 1.5; p.mem.unshift({t: S.t, x, v: Math.round(v)}); if (p.mem.length > 9) { let i = p.mem.length - 1, w = i; for (; i > 0; i--) if (Math.abs(p.mem[i].v) < Math.abs(p.mem[w].v)) w = i; p.mem.splice(w, 1); } }
const memSum = p => sum(p.mem || [], m => m.v * Math.max(0.25, 1 - (S.t - m.t) / 40));

// ---------- Nouvelle partie ----------
function baseState(o) {
  const trend = {}; for (const k of SKEYS) trend[k] = rnd(0.2, 0.75); trend[pick(SKEYS)] = 0.92;
  S = {v: VERSION, gid: Math.random().toString(36).slice(2, 10) + Date.now().toString(36), name: o.name || 'Sacha', sur: o.sur || 'Platine', g: o.g || 'h', look: o.look || 0, start: o.start, city: o.city || 'paris',
    y: START_YEAR, m: 0, t: 0, age: 22, label: o.label || 'Chrome 9', met: o.met || 'chrome', hq: 0, since: 0,
    cash: 400, debt: null, fame: 2, cred: 12, hype: 4, health: 86, happy: 64, stress: 18, fisc: 0,
    sk: {oreille: 20, tchatche: 20, prod: 12, reseau: 8}, wk: 4, used: {}, job: null,
    art: [], pros: [], out: [], self: null, tr: [], alb: [], wtr: [], chart: [], prev: {}, trend, tth: pick(THK), tth2: null,
    riv: {}, rar: [], staff: {}, links: {}, deal: {}, sms: [], log: [], ach: {}, flags: {}, seen: {}, arc: {}, stat: {}, punch: {}, mon: {}, last: null,
    hist: {cash: [], str: []}, goal: 0, news: null, forecast: null, over: false, savedAt: 0, tab: 'home', best: 99, wins: [], palm: []};
  for (const k in RIV) S.riv[k] = {rel: 50, pow: RIV[k].pow, beef: 0, seen: 0};
  return S;
}
function newGame(o) {
  baseState(o); initWorld();
  const c = CITIES[S.city].n;
  if (o.start === 'beat') {
    S.age = 20; S.cash = 420; S.sk.prod = 46; S.sk.oreille = 34; S.cred = 10;
    S.pros = [mkProspect({lvl: 0}), mkProspect({lvl: 0}), mkProspect({lvl: 1})];
    logm('Un ordi qui chauffe, un casque scotché et quarante-deux prods que personne n’a entendues. ' + S.label + ' est né ' + aV(S.city) + '.');
  } else if (o.start === 'solo') { startSolo(o);
  } else if (o.start === 'rap') {
    S.age = 23; S.cash = 900; S.sk.tchatche = 34; S.cred = 16; S.hype = 9;
    const p = mkSelf(o); S.art.push(p); S.self = p.id;
    logm(p.b + ' n’attend plus qu’on l’appelle : ' + S.label + ' est né ' + aV(S.city) + ', et sa première star, c’est ' + me('{lui|elle}') + '.');
  } else if (o.start === 'manager') {
    S.age = 24; S.cash = 1300; S.sk.tchatche = 46; S.sk.reseau = 18;
    const p = mkFriend(); signArtist(p, {pct: 50, adv: 0, n: 99}, 1); S.flags.pote = p.id;
    logm('Tu connais ' + p.b + ' depuis la maternelle. ' + gx(p, '{Il|Elle}') + ' a le talent, toi t’as la tchatche.');
  } else {
    S.age = 21; S.cash = 650; S.sk.reseau = 22; S.sk.oreille = 28; S.label = o.label || 'Chrome 9';
    S.job = {rank: 0, m: 0, perf: 40, rel: 46, carnet: 0, warn: 0};
    logm('Premier jour chez Monopole Musique. Badge « VISITEUR », et déjà onze cafés à servir.');
  }
  rivalMonth(true); buildChart(); S.prev = {}; S.chart.forEach((c1, i) => { S.prev[c1.id] = i + 1; });
  S.news = {d: dateStr(), t: pick(NEWS0)}; S.hist.cash.push(Math.round(S.cash)); S.hist.str.push(0); firstSms(); return S;
}

// ---------- Compatibilité des sauvegardes ----------
function ensure(o) {
  if (!o || typeof o !== 'object' || !o.name || !o.trend || !o.riv || !Array.isArray(o.art)) return null;
  const d = {sk: {oreille: 20, tchatche: 20, prod: 12, reseau: 8}, staff: {}, links: {}, deal: {}, sms: [], log: [], ach: {}, flags: {}, seen: {}, arc: {}, stat: {}, punch: {}, mon: {}, used: {}, hist: {cash: [], str: []}, tr: [], alb: [], wtr: [], chart: [], prev: {}, pros: [], out: [], rar: [], wins: [], palm: []};
  for (const k in d) { if (o[k] == null) o[k] = d[k]; else if (typeof d[k] === 'object' && !Array.isArray(d[k])) o[k] = Object.assign({}, d[k], o[k]); }
  for (const k of SKEYS) if (o.trend[k] == null) o.trend[k] = 0.4;
  for (const k in RIV) if (!o.riv[k]) o.riv[k] = {rel: 50, pow: RIV[k].pow, beef: 0, seen: 0};
  if (o.fisc == null) o.fisc = 0; if (o.wk == null) o.wk = 4; if (!o.gid) o.gid = 'p' + hsh(o.name + o.sur + o.label + o.start);
  return o;
}

// ---------- Sauvegardes (navigateur + compte) ----------
const SKEY = n => 'empire-platine-slot-' + n, SLOTKEY = 'empire-platine-slot';
// En ligne : une copie par emplacement, jamais écrite tant qu'on n'a pas réussi à lire ce qui s'y trouve déjà.
const CLOUD = {db: null, id: null, state: 'off', timer: null, tslot: 0, saves: {}, ok: {}, busy: {}, next: {}, last: {}, wiped: {}, s0: 0};
try { SLOT = Math.min(NSLOT, Math.max(1, +localStorage.getItem(SLOTKEY) || 1)); } catch (e) {}
function summary(o) {
  if (!o) return null;
  const q = o.car && o.self && o.art.find(p => p.id === o.self);
  return {name: q ? q.b : o.label, who: o.name + ' ' + o.sur, age: o.age, date: cap1(MOIS[o.m]) + ' ' + o.y, cash: o.cash, st: q ? 'Carrière solo' : HQ[o.hq].n + ' · ' + plur(o.art.length, 'artiste'), savedAt: o.savedAt || 0, over: !!o.over};
}
function localRead(n) { try { const t = localStorage.getItem(SKEY(n)); return t ? ensure(JSON.parse(t)) : null; } catch (e) { return null; } }
function readSlot(n) { const a = localRead(n), b = CLOUD.saves[n] || null; if (a && b) return (b.savedAt || 0) > (a.savedAt || 0) ? b : a; return a || b; }
let SAVKO = 0;   // sauvegardes refusées d'affilée : on prévient, puis on le redit de temps en temps
function save() {
  if (!S) return; S.savedAt = Date.now(); const json = JSON.stringify(S);
  try { localStorage.setItem(SKEY(SLOT), json); localStorage.setItem(SLOTKEY, String(SLOT)); SAVKO = 0; } catch (e) { if (!CLOUD.ok[SLOT] && SAVKO++ % 8 === 0) toast('Mémoire du navigateur pleine ou bloquée : va dans « Moi » et copie un code de sauvegarde'); }
  CLOUD.saves[SLOT] = null;
  if (CLOUD.ok[SLOT]) { CLOUD.wiped[SLOT] = null; clearTimeout(CLOUD.timer); const slot = CLOUD.tslot = SLOT; CLOUD.timer = setTimeout(() => { CLOUD.tslot = 0; cloudWrite(slot, json); }, 1200); }
}
const cdoc = n => CLOUD.db.doc('data/users/' + CLOUD.id + '/slot' + n);
const cdel = n => { CLOUD.last[n] = null; try { cdoc(n).delete().catch(() => {}); } catch (e) {} };
// une seule écriture à la fois par emplacement ; la dernière version demandée passe ensuite
function cloudWrite(n, json, again) {
  if (!CLOUD.db || !CLOUD.ok[n] || CLOUD.last[n] === json) return;
  if (CLOUD.busy[n]) { CLOUD.next[n] = json; return; }
  CLOUD.busy[n] = 1;
  pack(json).then(b => cdoc(n).set(b)).then(() => { CLOUD.last[n] = json; CLOUD.state = 'on'; }, e => {
    CLOUD.state = 'err'; if (!again && !CLOUD.next[n] && !(e && /invalid|quota/.test(e.code))) setTimeout(() => { if (!CLOUD.busy[n] && !CLOUD.next[n] && !CLOUD.wiped[n]) cloudWrite(n, json, 1); }, 2500 + Math.random() * 2500);
  }).then(() => { CLOUD.busy[n] = 0; const x = CLOUD.next[n]; CLOUD.next[n] = null; if (x === 'DEL') cdel(n); else if (x) cloudWrite(n, x); });
}
function wipeSlot(n) {
  const o = readSlot(n); try { localStorage.removeItem(SKEY(n)); } catch (e) {}
  CLOUD.saves[n] = null; CLOUD.next[n] = null; if (o) CLOUD.wiped[n] = o.gid; if (CLOUD.tslot === n) clearTimeout(CLOUD.timer);
  if (CLOUD.ok[n]) { if (CLOUD.busy[n]) CLOUD.next[n] = 'DEL'; else cdel(n); }
}
// compressé quand le navigateur sait faire : une longue partie passe de 220 à 70 Ko
async function pack(json) {
  const t = Date.now(); if (typeof CompressionStream === 'undefined' || typeof DecompressionStream === 'undefined') return {json, t};
  try {
    const b = new Uint8Array(await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); let x = '';
    for (let i = 0; i < b.length; i += 8192) x += String.fromCharCode.apply(null, b.subarray(i, i + 8192));
    return {z: btoa(x), t};
  } catch (e) { return {json, t}; }
}
async function unpack(d) {
  if (d.json) return ensure(JSON.parse(d.json));
  const x = atob(d.z), b = new Uint8Array(x.length); for (let i = 0; i < x.length; i++) b[i] = x.charCodeAt(i);
  return ensure(JSON.parse(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text()));
}
const enc64 = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
function dec64(c) { try { return JSON.parse(decodeURIComponent(escape(atob(String(c).replace(/\s+/g, ''))))); } catch (e) { return null; } }
const exportCode = () => enc64(S), importCode = c => ensure(dec64(c));
