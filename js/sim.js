'use strict';
// ===================== LE MOIS : sorties, Top 50, argent, humeurs =====================

// ---------- Un son ----------
function titleFor(th) { const used = new Set(S.tr.map(t => t.t).concat(S.wtr.map(t => t.t))), L = THM[th].t.filter(t => !used.has(t)); return L.length ? pick(L) : pick(THM[th].t) + ' (partie ' + ri(2, 4) + ')'; }
function mkTrack(p, o) {
  o = o || {}; const th = o.th || pick(THK), st = o.st || p.st;
  return Object.assign({id: uid(), t: '', a: p.id, an: p.b, feat: null, fn: '', st, th, seed: uid(), q: 50, hk: 50, made: S.t, rel: null, clip: 0, promo: 0, str: [], tot: 0, pk: 99, pos: 0, cert: 0, rev: 0}, o, {t: o.t || titleFor(th)});
}
const talent = (p, st) => { const w = STY[st].w; let v = 0; for (const k in w) v += w[k] * p.ta[k]; return v * (st === p.st ? 1 : st === p.st2 ? 0.95 : 0.84); };
const staffLv = k => S.staff[k] ? S.staff[k].lv : 0;
// ce que donne une session : r = {st, th, chem, takes, mix, prod, feat}
function sessionQ(p, r) {
  const ing = staffLv('ing'), mixS = clamp(r.mix * (0.62 + (HQ[S.hq].mix + (p.self ? eqMix() : 0)) / 62) + (ing + (isSig() ? 1 + myPow() / 45 : 0)) * 3.2), beat = clamp(28 + 0.36 * (r.prod || prodLv(p)) + 0.4 * r.chem), fe = r.feat && AP(r.feat);
  let q = 0.5 * talent(p, r.st) + 0.17 * beat + 0.15 * r.takes + 0.18 * mixS + (p.tr === 'robot' ? 1 : (p.mood - 58) / 11) - Math.max(0, p.fat - 55) / 7 + (p.tr === 'perfect' ? 4 : 0) + (p.boost ? p.boost.q : 0) + (r.txt ? r.txt.q : 0);
  if (p.love && ['coeur', 'galere', 'rage'].includes(r.th)) q -= 9; if (p.love && r.th === 'fete') q += 5; if (p.sad && r.th === 'coeur') q += 8; if (THM[r.th].st.includes(r.st)) q += 2; if (fe) q += (talent(fe, r.st) - 55) / 12 + 1.5;
  let hk = 24 + 0.32 * p.ta.melo + 0.12 * p.ta.flow + 0.26 * r.chem + 0.08 * r.takes + rnd(-11, 15) + (r.th === S.tth ? 9 : 0) + (r.th === 'absurde' ? rnd(-9, 14) : 0) + (fe ? 4 : 0) + (p.k === 'pepite' ? 12 : 0) + S.sk.oreille * 0.06 + (r.txt ? r.txt.h : 0);
  return {q: Math.round(clamp(q + rnd(-3, 3), 12, 99)), hk: Math.round(clamp(hk, 8, 99))};
}
// la croissance : on double vite quand on est petit, on grappille quand le pays entier te connaît
const FMAX = 8.6e6, GROW = 0.175, sat = f => clamp(1 - Math.log10(Math.max(100, f)) / 6.95, 0, 1), satH = f => clamp(1 - f / 6.4e6, 0, 1);
const soft = x => x / (1 + x / 5.2e7);   // même un phénomène finit par avoir fait écouter tout le pays
const fameUp = x => { S.fame = clamp(S.fame + x * 0.6 * Math.max(0, 1 - S.fame / 110)); };
const relTracks = () => S.tr.filter(t => t.rel != null);
const drawer = () => S.tr.filter(t => t.rel == null);
const topTot = () => S.tr.reduce((m, t) => Math.max(m, t.tot), 0);

// ---------- Mettre un son dehors ----------
function relCost(t, c, pr) { const n = S.tr.filter(x => x.rel === S.t).length; return Math.max(0, clipP(c, AP(t.a)) + PROMOS[pr].p - (AP(t.a) && AP(t.a).self ? budLeft() : 0)); }
function release(t, c, pr) {
  const p = AP(t.a), cost = relCost(t, c, pr); if (S.cash < cost) return false; if (cost) spend(cost, 'pro'); if (p && p.self && isSig()) S.used.bud = (S.used.bud || 0) + Math.min(budLeft(), clipP(c, p) + PROMOS[pr].p); if (S.car && p && p.self && c) { t.ck = clipK(p); const q = pal('cam'); palXp('cam', 1 + c); if (q && q.k === 'drone' && chance(0.12)) { spend(120, 'div'); note('Amende pour le drone : 120 €'); } if (q && q.k === 'nour') S.cred = clamp(S.cred + 1); } carRel(t, p); t.rel = S.t; t.clip = c; t.promo = pr; t.str = []; if (p && p.con && !p.self) p.con.left = Math.max(0, p.con.left - 1); if (p) p.last = S.t;
  stat('rel'); ach('son1'); S.hype = clamp(S.hype + 1 + c + pr); logm('« ' + t.t + ' » de ' + t.an + ' est dans la nature.');
  if (p && c >= 2) { touch(p, {mood: 6}); if (p.prom && p.prom.k === 'clip') { p.prom = null; touch(p, {rel: 12, mood: 10}, 'Le clip promis, tu l’as fait', 13); note(p.b + (p.duo ? ' ont' : ' a') + ' eu le clip promis.'); } } return true;
}
// les écoutes du mois pour un de tes sons
function myStreams(t) {
  const p = AP(t.a) || {fans: 500, hy: 0}, fe = t.feat && AP(t.feat), i = S.t - t.rel, q = t.q, tr = S.trend[t.st] || 0.4, base = p.fans + (fe ? (S.art.includes(fe) ? fe.fans * 0.45 : Math.min(fe.fans * 0.45, p.fans * 0.9 + 2500)) : 0);
  if (i === 0) {
    const kp = CLIPS[t.clip].k * PROMOS[t.promo].k * (1 + rpLv() * 0.035) * (t.ck || 1) * (t.co ? 1 : distK(p)), nm = S.tr.filter(x => x.rel === S.t && x.a === t.a).length, luck = Math.exp(gauss() * 0.26);
    const core = base * 2.9 * Math.pow(q / 62, 1.5) * (0.72 + tr * 0.55) * (0.8 + (p.hy + S.hype * 0.5) / 260) * Math.pow(0.78, nm - 1);
    const ds = (2600 + S.fame * S.fame * 95 + [0, 1500, 26000, 190000][t.promo] + [0, 900, 9000, 60000, 260000][t.clip]) * Math.pow(t.hk / 60, 2.2) * (0.7 + tr * 0.6) * Math.exp(gauss() * 0.5);
    const pv = clamp(0.01 + (t.hk - 64) / 400 + (t.th === S.tth ? 0.012 : 0) + S.hype / 3200 + (p.self && palK('drone') && t.clip ? 0.014 + plv('cam') * 0.004 : 0), 0.004, 0.13); let v = 0; if (chance(pv)) { v = Math.min(ds * rnd(7, 34) * (0.6 + t.hk / 120), 2e7 * rnd(0.5, 1)); t.vir = 1; }
    t.ds = Math.round(ds + v * 0.22); t.ret = clamp(0.4 + q / 190 + t.hk / 900 + rnd(-0.05, 0.05), 0.42, 0.9); return Math.round(soft((core * (1 + (kp - 1) * 0.45) + ds * (1 + (kp - 1) * 0.6)) * luck) + v);
  }
  let s = (t.str[t.str.length - 1] || 0) * (t.ret + rnd(-0.04, 0.04)) * (1 + (tr - 0.45) * 0.1);
  if (i < 5 && !t.vir && chance(clamp((t.hk - 76) / 900 + S.hype / 9000, 0, 0.03))) { s += Math.min((S.fame * 900 + 26000 + p.fans * 1.2) * rnd(2, 12), 1.8e7 * rnd(0.5, 1)); t.vir = 1; t.late = 1; }
  return Math.max(0, Math.round(s));
}
const certOf = tot => { let c = 0; for (let i = 1; i < CERT.length; i++) if (tot >= CERT[i].s) c = i; return c; };

// ---------- Les autres ----------
function rivalMonth(init) {
  for (const p of S.rar) {
    if (!p.fans) p.fans = 1000; const R = S.riv[p.own] || {pow: 60}; p.fans = clamp(p.fans * (1 + gauss() * 0.02 + (R.pow - 66) / 2600), 3000, 8.2e6); p.hy = clamp((p.hy || 30) * 0.86 + rnd(0, 9));
    if (init || (S.t - (p.last || 0) >= 1 && chance(0.4))) {
      const n = init ? ri(2, 4) : 1; for (let i = 0; i < n; i++) {
        const st = chance(0.66) ? p.st : chance(0.6) ? p.st2 : pick(SKEYS), q = clamp(talent(p, st) * 0.82 + gauss() * 8 + 12, 30, 97), age = init ? ri(0, 9) : 0, ret = clamp(0.44 + q / 215 + rnd(-0.06, 0.06), 0.45, 0.88); let s = p.fans * 3.4 * Math.pow(q / 66, 1.6) * (0.72 + S.trend[st] * 0.55) * Math.exp(gauss() * 0.34); if (chance(0.05)) s *= rnd(1.5, 2.6); s = soft(s); let tot = s; for (let k = 0; k < age; k++) { s *= ret; tot += s; }
        S.wtr.push({id: uid(), t: chance(0.5) ? pick(THM[pick(THK)].t) : pick(TW1) + (chance(0.5) ? ' ' + pick(TW2) : ''), a: p.id, an: p.b, st, th: pick(THK), seed: uid(), q: Math.round(q), hk: ri(40, 90), s: Math.round(s), tot: Math.round(tot), rel: S.t - age, ret, own: p.own, fresh: !init});
      } p.last = S.t;
    }
  }
  if (!init) for (const t of S.wtr) { if (t.fresh) { t.fresh = 0; continue; } t.s = Math.round(t.s * (t.ret + rnd(-0.05, 0.05))); t.tot += t.s; }
  S.wtr.sort((a, b) => b.s - a.s); if (S.wtr.length > 88) S.wtr.length = 88;
  if (!init) for (const k of RIVK) { const r = S.riv[k]; r.pow = clamp(r.pow + rnd(-1.2, 1.2), 30, 99); r.rel += (50 - r.rel) * 0.03; if (r.beef > 0) r.beef--; }
}
function buildChart() {
  const L = relTracks().filter(t => t.str.length && t.str[t.str.length - 1] > 0).map(t => ({id: t.id, s: t.str[t.str.length - 1], me: 1})).concat(S.wtr.map(t => ({id: t.id, s: t.s}))).sort((a, b) => b.s - a.s);
  S.chart = L.slice(0, 50); S.cut = S.chart.length >= 50 ? S.chart[49].s : 0; for (const t of S.tr) { const i = S.chart.findIndex(c => c.id === t.id); t.pos = i < 0 ? 0 : i + 1; if (t.pos) t.pk = Math.min(t.pk, t.pos); }
}
const trackById = id => S.tr.find(t => t.id === id) || S.wtr.find(t => t.id === id) || null;

// ---------- L'argent du mois ----------
const rent = () => Math.round((S.car ? LIEU[S.lieu || 0].r : HQ[S.hq].r) * CITIES[S.city].r * (S.flags.compta ? 0.93 : 1));
const staffPay = () => sum(Object.values(S.staff), x => x.pay);
const fixes = () => sum(S.art, p => p.fixe || 0);
const catalog = () => sum(relTracks(), t => (t.str[t.str.length - 1] || 0)) * EURS;
const labelValue = () => Math.round(catalog() * 26 + sum(S.art, p => p.self ? 0 : p.fans * 0.16) + HQ[S.hq].p * 0.7 + S.fame * 900);
const netWorth = () => S.cash + labelValue() - (S.debt ? S.debt.a : 0);
function artistPart(p, a) { if (!p || p.self || !p.con) return 0; const g = a * Math.max(5, p.con.pct - (p.con.dr ? 7 : 0)) / 100; if (p.owe > 0) { const k = Math.min(p.owe, g); p.owe -= k; return Math.round(g - k); } return Math.round(g); }

// ---------- Tourner la page ----------
function nextMonth() {
  if (!S || Q.length || S.over) return null;
  const R = {t: S.t, d: dateStr(), str: 0, rev: 0, news: [], cert: [], rel: [], in50: []}, cash0 = S.cashStart != null ? S.cashStart : S.cash;
  if (S.job) return jobMonth(R);
  // les écoutes
  for (const t of relTracks()) {
    const s = Math.round(myStreams(t) * (!t.co && distOff() ? 0.5 : 1)); t.str.push(s); if (t.str.length > 30) t.str.shift(); t.tot += s; R.str += s; const p = AP(t.a), g = s * EURS * 0.86, part = artistPart(p, g * (t.feat ? 0.86 : 1)); const kp = labKeep(t, g), rc = kp ? recoup(t, g - kp) : 0; const dk = p && p.self ? g * distCut(t) : 0; t.rev += g; R.rev += g; earn(g - part - kp - rc, 'str'); if (dk) spend(dk, 'distr'); if (p) p.won = (p.won || 0) + part;
    if (p) {
      const i = S.t - t.rel, w = [1, 0.5, 0.26, 0.12][i] || 0, tr = S.trend[t.st] || 0.4, nm = S.tr.filter(x => x.rel === t.rel && x.a === t.a).length; let up = p.fans * GROW * Math.pow(t.q / 62, 2.2) * (0.75 + tr * 0.5) * (0.8 + S.hype / 260) * w * Math.pow(0.6, nm - 1) * sat(p.fans);
      if (i === 0 || t.late) { up += Math.min(t.ds || 0, 4e6) * 0.052 * satH(p.fans); if (t.late) up += Math.min(s, 2e7) * 0.014 * satH(p.fans); } p.fans = Math.round(Math.min(FMAX, p.fans + up)); if (i === 0) { p.hy = clamp(p.hy + 6 + (t.vir ? 30 : 0) + (t.q - 50) / 5); fameUp(clamp(Math.log10(1 + s) - 4.2, 0, 4) * 0.55); }
      if (t.late) t.late = 0;
    }
    const c = certOf(t.tot); if (c > t.cert) { for (let k = t.cert + 1; k <= c; k++) { R.cert.push({t, c: k}); stat(CERT[k].n); ach(CERT[k].n); if (k === 1 && !S.stat.cheat) ach('prop'); if (k === 1 && S.car && !S.stat.csign) ach('indor'); } t.cert = c; }
    if (t.rel === S.t) R.rel.push({id: t.id, s, vir: t.vir}); else if (t.vir && !t.virn) { t.virn = 1; R.news.push('« ' + t.t + ' » décolle d’un coup, sans prévenir.'); }
  }
  for (const t of S.tr) if (t.vir) t.virn = 1;
  if (distOff() && relTracks().some(t => !t.co)) R.news.push('Découvert : Distribulle a éteint la moitié de tes sons.');
  albumMonth(R); rivalMonth(); buildChart();
  for (const t of relTracks()) { if (!t.pos) continue; const was = S.prev[t.id]; if (!was && !t.in50) { t.in50 = 1; R.in50.push(t.id); stat('top50'); ach('top50'); fameUp(2.5); S.cred = clamp(S.cred + 1); } if (t.pos < S.best) S.best = t.pos; if (t.pos <= 10) ach('top10'); if (t.pos === 1) { ach('top1'); stat('n1'); if (S.car && !S.stat.csign) ach('ind1'); } }
  // concerts, produits dérivés, deals
  const merch = S.hq >= 2 ? sum(S.art, p => p.fans * 0.011) : 0; if (merch > 40) earn(merch, 'merch');
  if (S.flags.bouti) earn(700 + S.fame * 30, 'merch'); dealsMonth(R);
  // charges
  const L1 = (window.MEGA ? 0 : 140) + S.hq * 90; spend(L1, 'vie'); if (rent()) spend(rent(), 'loyer'); if (staffPay()) spend(staffPay(), 'equipe'); if (fixes()) spend(fixes(), 'equipe');
  if (S.debt) { const d = S.debt, it = d.a * d.r / 12, pp = Math.min(d.a + it, d.pay); spend(pp, 'pret'); d.a = Math.max(0, d.a + it - pp); if (d.a < 1) { S.debt = null; note('Prêt remboursé jusqu’au dernier centime.'); } }
  selfMonth(R); peopleMonth(R); trendMonth(R);
  // toi
  S.hype = clamp(S.hype * (0.84 + staffLv('cm') * 0.018)); S.fame = clamp(S.fame * 0.99); S.cred = clamp(S.cred + (22 - S.cred) * 0.006); S.stress = clamp(S.stress + (S.hq * 1.2 + S.art.length * 0.9 + (S.cash < 0 ? 9 : 0) - 9)); S.happy = clamp(S.happy + (58 - S.happy) * 0.08 - Math.max(0, S.stress - 70) * 0.12); S.health = clamp(S.health + (S.stress > 75 ? -3 : 1.2)); S.fisc = clamp(S.fisc - 1.6 - staffLv('jur') * 0.4);
  S.sk.reseau = clamp(S.sk.reseau + 0.25 + S.hq * 0.1);
  // clôture
  R.dc = Math.round(S.cash - cash0); R.mon = Object.assign({}, S.mon); R.tot = R.str; S.last = {str: R.str, rev: Math.round(R.rev), dc: R.dc, mon: R.mon, d: R.d}; S.mon = {}; S.hist.cash.push(Math.round(S.cash)); S.hist.str.push(R.str); for (const k of ['cash', 'str']) if (S.hist[k].length > 60) S.hist[k].shift();
  if (S.cash >= 1e6) ach('million'); S.neg = S.cash < 0 ? (S.neg || 0) + 1 : 0;
  const pv = {}; S.chart.forEach((c, i) => { pv[c.id] = i + 1; }); R.prev = S.prev; const old = S.prev; S.prev = pv; S.mv = {}; S.chart.forEach((c, i) => { S.mv[c.id] = old[c.id] ? old[c.id] - (i + 1) : 'N'; });
  tick(); S.news = {d: dateStr(), t: NEWSM[S.m] && chance(0.8) ? NEWSM[S.m] : R.news.length && chance(0.5) ? R.news[0] : pick(NEWS)}; if (chance(0.62)) newSms();
  pushMonth(R); return R;
}
// le vieux catalogue part aux archives : la sauvegarde reste légère, les totaux restent justes
function archive() {
  const A = S.tr.filter(t => t.rel != null && S.t - t.rel > 14); for (const t of A) if (t.str.length > 12) t.str = t.str.slice(-12); if (S.tr.length <= 170) return;
  const keep = new Set(S.tr.slice().sort((a, b) => b.tot - a.tot).slice(0, 60).map(t => t.id)); for (const p of S.art) { const b = S.tr.filter(t => t.a === p.id && t.rel != null).sort((x, y) => y.tot - x.tot)[0]; if (b) keep.add(b.id); }
  const out = new Set(A.filter(t => !keep.has(t.id) && !t.pos).sort((a, b) => a.rel - b.rel).slice(0, S.tr.length - 150).map(t => t.id)); S.tr = S.tr.filter(t => { if (!out.has(t.id)) return true; stat('oldN'); stat('oldS', t.tot); return false; });
}
function tick() { archive(); S.t++; S.m++; if (S.m > 11) { S.m = 0; S.y++; } if (S.t % 12 === 0) { S.age++; for (const p of S.art.concat(S.rar)) if (p.tr !== 'robot') p.age++; } S.used = {}; S.wk = S.job ? 2 : 4; S.cashStart = S.cash; S.pros = S.pros.filter(p => !p.exp || p.exp > S.t); checkGoal(); }
function checkGoal() { for (let i = 0; i < 3; i++) { const gd = S.car && S.car.gd; while (gd && CGOALS[S.car.goal] && gd[CGOALS[S.car.goal].k]) S.car.goal++; const g = goalsL()[goalI()]; if (!g) return; const [v, m] = g.v(); if (v < m) return; const r = Object.assign({}, g.r); if (S.car) S.car.goal = goalI() + 1; else S.goal++; note('Objectif atteint : ' + g.t + fx(r)); sfx('ok'); logm('Objectif atteint : ' + g.t + '.'); } }

// ---------- La tendance : ce que le pays a envie d'entendre ----------
function trendMonth(R) {
  for (const k of SKEYS) { S.trend[k] = clamp(S.trend[k] + (0.45 - S.trend[k]) * 0.05 + gauss() * 0.055 + (['afro', 'club'].includes(k) && [4, 5, 6].includes(S.m) ? 0.03 : 0), 0.05, 1); }
  const f = S.flags.prev; if (f && S.t + 1 >= f.t) { S.trend[f.k] = 0.95; S.flags.prev = null; R.news.push('Le pays se met au style ' + STY[f.k].n + '. K-Sandre l’avait dit.'); }
  if (chance(0.13)) { const k = pick(SKEYS); S.trend[k] = clamp(S.trend[k] + 0.36, 0, 1); R.news.push(STY[k].n + ' : d’un coup, tout le monde en veut.'); }
  for (const t of relTracks()) if (t.pos && t.pos <= 8) S.trend[t.st] = clamp(S.trend[t.st] + 0.045, 0, 1);
  if (chance(0.24)) { S.tth = pick(THK); R.news.push('Le thème du moment : ' + THM[S.tth].n.toLowerCase() + '.'); }
}
const trendW = v => v > 0.78 ? 'brûlant' : v > 0.58 ? 'chaud' : v > 0.38 ? 'tiède' : v > 0.2 ? 'froid' : 'oublié';

// ---------- Les artistes au fil du mois ----------
function peopleMonth(R) {
  for (const p of S.art.slice()) {
    if (p.fans > FMAX) p.fans = FMAX; if (p.off > 0) { p.off--; if (!p.off) { note(p.b + (p.duo ? ' sont de retour.' : ' est de retour.')); p.fat = Math.min(p.fat, 20); } }
    p.fat = clamp(p.fat - 17 - (p.tr === 'bosseur' ? 7 : 0)); p.hy = clamp(p.hy * 0.82); if (p.boost && --p.boost.m <= 0) p.boost = null; if (p.love) { p.love--; if (!p.love) p.story.at = Math.min(p.story.at, S.t + 1); } if (p.sad) p.sad--;
    if (p.tr !== 'robot') p.mood = clamp(p.mood + (58 - p.mood) * 0.13 + rnd(-3, 3)); if (p.self) { p.rel = 100; p.mood = S.happy; continue; }
    p.rel = clamp(p.rel + (52 + memSum(p) * 0.4 - p.rel) * 0.045 + ({parano: -0.7, fidele: 0.7}[p.tr] || 0));
    const idle = S.t - Math.max(p.last == null ? p.t0 : p.last, p.t0); if (idle === 4 && p.tr !== 'robot') touch(p, {rel: -7, mood: -7}, 'Quatre mois sans rien sortir', -9); if (idle >= 4) p.fans = Math.round(p.fans * 0.976);
    if (p.k === 'ganache') for (const q of S.art) if (q !== p) q.mood = clamp(q.mood + 2);
    if (p.rel >= 95) ach('fam');
    // promesse tenue ou trahie
    if (p.prom && S.t >= p.prom.by) { touch(p, {rel: -24, mood: -20}, 'T’avais promis ' + ({zenith: 'le Zénith', clip: 'un vrai clip'}[p.prom.k] || 'un truc') + '. T’as pas tenu', -26); R.news.push(p.b + (p.duo ? ' n’ont' : ' n’a') + ' pas oublié ta promesse. Toi, si.'); p.prom = null; }
    // le secret finit par sortir
    if (p.fl.trahi && S.t - p.t0 > 3 && chance(0.09)) { p.fl.trahi = 0; touch(p, {rel: -40, mood: -30}, 'L’ex, c’était toi', -42); R.news.push(p.b + (p.duo ? ' ont' : ' a') + ' compris qui avait donné son numéro.'); }
    if (p.con && p.con.dr && chance(0.045 + (p.k === 'compta' ? 0.2 : 0))) { p.con.dr = false; touch(p, {rel: -32, mood: -20}, 'La petite ligne, en bas du contrat', -34); S.cred = clamp(S.cred - 4); R.news.push(p.b + (p.duo ? ' ont' : ' a') + ' lu la petite ligne. À voix haute.'); }
    if (p.fl.menti != null && S.t - p.fl.menti > 4 && chance(0.14)) { p.fl.menti = null; touch(p, {rel: -34, mood: -24}, 'Tu savais, pour l’argent de papa', -36); R.news.push(p.b + (p.duo ? ' ont' : ' a') + ' trouvé les relevés. Tous les relevés.'); }
  }
  if (S.art.some(p => p.k === 'dogme') && S.stat.cheat && !S.flags.dogmeC && chance(0.2)) { const p = S.art.find(x => x.k === 'dogme'); S.flags.dogmeC = 1; touch(p, {rel: -38, mood: -20}, 'Les fausses écoutes, je les ai vues', -40); R.news.push('Dogme a lu tes statistiques. Il a souligné des trucs.'); }
}

// ---------- Les albums ----------
function mkAlbum(p, ids, name) {
  const T = ids.map(trackById).filter(Boolean), q = avg(T.map(t => t.q)), top = Math.max(...T.map(t => t.q)), var1 = new Set(T.map(t => t.st)).size, coh = var1 <= 2 ? 6 : var1 === 3 ? 2 : -4, Q1 = clamp(q * 0.7 + top * 0.3 + coh);
  const a = {id: uid(), t: name, a: p.id, an: p.b, tr: ids, q: Math.round(Q1), rel: S.t, v: [], tot: 0, cert: 0, st: T[0].st}; if (p.self && isSig()) a.co = {l: S.car.lab, p: S.car.pct}; for (const t of T) { t.alb = a.id; if (t.rel == null) { t.rel = S.t; t.clip = 0; t.promo = 0; t.onAlb = 1; carRel(t, p); if (p.con && !p.self) p.con.left = Math.max(0, p.con.left - 1); } }
  S.alb.unshift(a); p.last = S.t; stat('alb'); ach('alb'); S.hype = clamp(S.hype + 7); logm('« ' + name + ' », l’album ' + de(p.b) + ', est sorti.'); return a;
}
function albumMonth(R) {
  for (const a of S.alb) {
    const p = AP(a.a) || {fans: 400, hy: 0}, i = S.t - a.rel; if (i > 26) continue; const s = i === 0 ? p.fans * 0.0125 * Math.pow(a.q / 62, 1.9) * (0.8 + p.hy / 130) * Math.exp(gauss() * 0.2) + 20 : (a.v[a.v.length - 1] || 0) * (0.52 + a.q / 300);
    a.v.push(Math.round(s)); a.tot += Math.round(s); const g = s * 4.4; earn(g - artistPart(AP(a.a), g) - labKeep(a, g), 'alb'); if (i === 0 && AP(a.a)) { const u = p.fans * 0.09 * Math.pow(a.q / 62, 2); p.fans = Math.round(Math.min(FMAX, p.fans + u * satH(p.fans))); R.alb = a; S.cred = clamp(S.cred + (a.q - 55) / 6); }
    let c = 0; ACERT.forEach((x, k) => { if (a.tot >= x.s) c = k; }); if (c > a.cert) { for (let k = a.cert + 1; k <= c; k++) { R.cert.push({alb: a, c: k}); if (k === 1) { stat('albor'); ach('albor'); } } a.cert = c; }
  }
}

// ---------- Les concerts ----------
function gigCalc(p, v) {
  const V = VEN[v], loc = v < 2 ? CITIES[S.city].sc : 1, sup = sum(S.art.filter(q => q !== p && !q.self), q => q.fans * 0.0011), tour = p.self || !S.car ? tourLv() : 0, gb = S.car && S.gb ? 1 + S.gb.k : 1;
  const dem = (22 * loc + p.fans * (v < 2 ? 0.03 : v < 5 ? 0.021 : 0.0265) * (0.72 + p.hy / 150 + S.hype / 420) + sup) * (1 + tour * 0.045) * loc * gb; return {dem: Math.round(dem), cost: Math.round(V.c * (1 - tour * (palK('tata') ? 0.085 : 0.05)) * (v < 2 ? 1 : 0.7 + 0.3)), pct: clamp(dem / V.cap * 100, 0, 100)};
}
const autoGig = p => clamp(18 + p.ta.scene * 0.52 + (p.mood - 50) * 0.18 - Math.max(0, p.fat - 50) * 0.3 + tourLv() * 3 + rnd(-9, 9));
function gigDone(p, v, sc) {
  const V = VEN[v], C = gigCalc(p, v), att = Math.min(V.cap, Math.max(6, Math.round(C.dem * rnd(0.86, 1.14)))), full = att >= V.cap * 0.96, rev = att * V.p + att * 2.1 * (0.4 + sc / 100), cost = C.cost, net = rev - cost, cut = p.self ? (isSig() ? Math.max(0, net) * 0.35 : 0) : Math.max(0, net) * 0.45;
  earn(rev, 'gig'); spend(cost, 'gig'); if (cut) spend(cut, 'gig'); if (!p.self) p.won = (p.won || 0) + cut; S.wk -= V.w; S.used['gig' + p.id] = 1;
  const f = Math.round(att * (0.12 + sc / 190) * (v < 2 ? 1.5 : 1)); let x = touch(p, {mood: (sc - 48) / 4 + (p.tr === 'fetard' ? 6 : 0), fat: 15 + V.w * 5, hy: (sc - 30) / 6 + v * 2, rel: sc > 60 ? 3 : 0, fans: sc >= 35 ? f : -Math.round(p.fans * 0.02)});
  const hy = clamp((sc - 42) / 9 * (0.6 + v * 0.5), -6, 16), T = fx({hype: hy, cred: sc >= 80 ? 1 + v * 0.8 : sc < 30 ? -3 : 0, fame: full ? 0.4 + v * 0.6 : v * 0.2});
  stat('gig'); stat('g_' + V.k); if (V.k === 'olympia') ach('olympia'); if (V.k === 'stade') { ach('stade'); if (S.car && !isSig() && full) ach('indst'); }
  if (S.car && p.self) { S.gb = null; palXp('man', 2); if (S.tee > 0) { const q = Math.min(S.tee, Math.max(1, Math.round(att * rnd(0.03, 0.07)))); S.tee -= q; stat('tee', q); earn(q * 20, 'merch'); note(plur(q, 'tee-shirt') + (q > 1 ? ' vendus' : ' vendu') + ' à la sortie : ' + fmt(q * 20)); } } if (v >= 2 && full) stat('full800'); if (sc < 28) ach('flop'); if (sc >= 95) ach('parfait');
  if (p.prom && VI(p.prom.k) >= 0 && v >= VI(p.prom.k)) { x += touch(p, {rel: 26, mood: 26}, 'T’as tenu ta promesse', 30); p.prom = null; }
  p.ta.scene = clamp(p.ta.scene + (sc > 70 ? 1.6 : 0.8)); logm(p.b + (p.duo ? ' jouent : ' : ' joue : ') + V.n + ', ' + nb(att) + ' personnes' + (full ? ', complet.' : '.'));
  return {att, full, net: Math.round(net - cut), rev: Math.round(rev), cost, cut: Math.round(cut), x, T, sc};
}

// ---------- Chez Monopole, avant ton label ----------
const JRK = [{n: 'Stagiaire', s: 690, d: 'Cafés, photocopies, et sourire à des gens qui ne te voient pas.'}, {n: 'Assistant promo|Assistante promo', s: 1520, d: 'Tu réponds au téléphone. Parfois, au bout du fil, c’est une star. Souvent, c’est sa mère.'}, {n: 'Chef de projet junior|Cheffe de projet junior', s: 2380, d: 'Tu as un bureau, une plante, et un avis qu’on te demande une fois par mois.'}];
const jobN = r => { const a = JRK[r].n.split('|'); return S.g === 'f' ? a[1] || a[0] : a[0]; };
const promoMono = () => { const j = S.job, r = j.rank + 1; return {cat: 'job', ic: 'bank', title: 'Une promotion', text: `<p>Édouard de Saint-Flair te serre la main sans te regarder. « Continuez. » On te propose <b>${esc(jobN(r).toLowerCase())}</b>, ${fmt(JRK[r].s)} par mois. ${esc(JRK[r].d)}</p>`, choices: [{l: 'Merci, monsieur', f: () => { j.rank = r; j.perf = 48; logm('Promotion : ' + jobN(r).toLowerCase() + ' chez Monopole.'); return {cat: 'job', ic: 'bank', title: jobN(r), res: ok('Il a cherché ton prénom. Il ne l’a pas trouvé. Mais il a cherché.', {happy: 8, reseau: 4})}; }}, {l: 'Pas tout de suite'}]}; };
function jobMonth(R) {
  const j = S.job; earn(JRK[j.rank].s, 'paye'); spend(150, 'vie'); j.m++; j.perf = clamp(j.perf + (S.wk > 0 ? -2 : 1) + rnd(-3, 4)); S.sk.reseau = clamp(S.sk.reseau + 0.8 + j.rank * 0.5);
  const mq = MONTS.m.tour(); if (mq) pushModal(mq);
  S.trend[pick(SKEYS)] += 0; trendMonth(R); rivalMonth(); buildChart(); const old = S.prev, pv = {}; S.chart.forEach((c, i) => { pv[c.id] = i + 1; }); S.prev = pv; S.mv = {}; S.chart.forEach((c, i) => { S.mv[c.id] = old[c.id] ? old[c.id] - (i + 1) : 'N'; });
  R.dc = Math.round(S.cash - (S.cashStart || S.cash)); S.last = {str: 0, rev: 0, dc: R.dc, mon: Object.assign({}, S.mon), d: R.d}; S.mon = {}; S.hist.cash.push(Math.round(S.cash)); S.hist.str.push(0); S.stress = clamp(S.stress + 2); tick(); S.news = {d: dateStr(), t: NEWSM[S.m] && chance(0.8) ? NEWSM[S.m] : pick(NEWS)};
  if (j.m === 2) pushModal(EVJ.maquette()); else if (j.m === 4) pushModal(EVJ.reunion()); else if (j.m === 6) pushModal(EVJ.fichier()); else if (j.m >= 8 && j.m % 3 === 2) pushModal(EVJ.ras()); return R;
}
