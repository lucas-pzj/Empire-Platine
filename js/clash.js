'use strict';
// ===================== EN DIRECT, 3 : LE CLASH =====================
// l'attaque, et la seule réplique qui retourne son image contre elle
const PUNCH = [
  ['Ton label tient dans une chambre, y a même pas la place pour ton ego.', 'C’est petit, chez moi, c’est vrai. Chez toi c’est vide : on entend l’écho.'],
  ['T’as trois fans : ta mère, ton chat, et le robot que t’as payé.', 'Ma mère remplit plus de salles que toi. Et le chat, lui, sait miauler.'],
  ['Ton flow, c’est une vieille voiture : ça fume et ça cale au feu.', 'Elle cale parce que t’es devant. Avance un peu, mon vieux.'],
  ['J’ai écouté ton son une fois, j’ai dû m’excuser auprès de mes oreilles.', 'Elles dormaient depuis tes débuts. Fallait bien que je les réveille.'],
  ['Ton clip a coûté cent balles, et ça se voit depuis la Lune.', 'Le tien, cent mille. J’ai compté les idées : y en a aucune.'],
  ['T’es une imitation : du chrome posé sur du plastique.', 'Le chrome te renvoie ta tête. Je comprends que ça te pique.'],
  ['Quand tu montes sur scène, même les vigiles regardent l’heure.', 'Ils attendent le rappel. Les tiens comptent tes erreurs.'],
  ['Ton artiste chante si faux que les chiens changent de trottoir.', 'Ils traversent pour le suivre. Toi, même eux t’ont dit au revoir.'],
  ['Moi j’ai des disques d’or. Toi, t’as des sous-verres.', 'Justement, je pose mon café dessus. Merci pour ta carrière.'],
  ['Tu parles de la rue, mais t’as grandi avec un piano dans le salon.', 'Et toi avec un miroir par pièce. On sait d’où vient la chanson.'],
  ['Ton label, c’est un radeau, j’entends déjà l’eau qui rentre.', 'C’est ton dernier album que t’entends. Il coule par le centre.'],
  ['Je t’ai vu dans le métro, tu distribuais des flyers.', 'T’en as pris un en souriant. T’avais pas souri depuis l’année dernière.'],
  ['Ta musique, c’est comme le lundi : personne l’a demandée.', 'Le lundi fait lever tout le monde. Toi, t’es une sieste ratée.'],
  ['T’as signé des inconnus, ton équipe c’est un hall de gare.', 'Une gare, ça bouge, ça part. Toi, t’es un train en retard.'],
  ['Moi je pèse des millions. Toi, tu pèses que tes mots.', 'Attention à la balance : un seul des miens vaut ton magot.'],
  ['T’as pas de style. T’as une veste et des excuses.', 'La veste, tu viens de la prendre. Les excuses, c’est toi qui les uses.'],
  ['Ton nom rime avec rien, même le dico s’ennuie.', 'Le tien rime avec hier. Et hier, c’est fini.'],
  ['Ton studio, c’est une cave, tes sons prennent la moisissure.', 'Dans une cave, on garde le bon. Toi, t’as passé la date, c’est sûr.'],
  ['J’ai plus de vues que t’as de cheveux.', 'Un accident aussi, ça fait des vues. Personne a dit que c’était merveilleux.'],
  ['T’es venu avec ta maman ?', 'Oui, elle collectionne les antiquités. Elle t’a trouvé charmant.'],
  ['Ton rap, c’est du carton : ça tient pas sous la pluie.', 'Avec du carton, j’ai bâti ma maison. La tienne a pris l’eau cette nuit.'],
  ['Arrête la musique, t’as une tête à remplir des formulaires.', 'Justement, j’ai le tien. Case douze : « ancien populaire ».'],
  ['Même ton GPS te dit de faire demi-tour.', 'Il a vu que t’étais devant. Il voulait sauver mon parcours.'],
  ['T’es une étoile filante : on te voit deux secondes et t’es loin.', 'Fais un vœu, alors, vite. Vu ta carrière, t’en as besoin.'],
  ['Le public t’applaudit pour se réchauffer les mains.', 'Le tien les garde dans ses poches. Il cherche la monnaie pour le train.'],
  ['T’as une plume de pigeon et un cahier sans carreaux.', 'Le pigeon vole au-dessus de toi. Surveille ton beau chapeau.']
];
const GENP = ['Ouais ben… toi aussi.', 'C’est celui qui dit qui l’est.', 'Attends, j’en ai une bonne. Je l’ai notée quelque part.', 'Même pas mal.', 'Répète, le micro était éteint.', 'Tu… voilà. Tu vois ce que je veux dire.'];
const ATKP = {
  flow: ['Son flow', ['T’es tellement en retard sur le temps que même ton métronome a demandé sa mutation.', 'Ton débit, c’est un robinet de camping : trois gouttes et du calcaire.', 'T’articules comme un répondeur sous une couette.']],
  look: ['Son look', ['Ta veste a plus de personnalité que toi. Et elle est encore sur le cintre.', 'Tes lunettes de soleil, c’est pour pas voir ta carrière en face ?', 'Tu brilles tellement que les pies te suivent. Ton public, moins.']],
  passe: ['Son passé', ['T’as eu ton heure de gloire. C’était pendant le changement d’heure.', 'Tu vis sur ton premier disque comme on vit sur un canapé-lit : plié en deux.', 'Ton meilleur souvenir a l’âge de voter.']],
  ventes: ['Ses ventes', ['T’as fait disque d’or, bravo. En nombre de retours.', 'Même tes soldes sont en promotion.', 'Ton dernier album s’est vendu tout seul. Il est parti sans payer.']],
  vrai: ['Sa sincérité', ['Tu souris comme un formulaire : y a des cases, mais personne dedans.', 'Même tes larmes ont un sponsor.', 'T’es si faux que ton ombre a demandé un autre propriétaire.']]
};
const HINT = {mono: 'On murmure qu’Édouard a eu un groupe, dans les années 80. Avec des franges. Il fait détruire les photos.', kass: 'Toni a renvoyé trois stylistes cette année. Il dit que c’est eux, le problème.', velo: 'Victoire répète ses sourires devant une glace. Une assistante chronomètre.', pixe: 'Zoé monte ses voix syllabe par syllabe. Sans ordinateur, elle bégaie en rythme.', daro: 'Martine connaît tous ses chiffres par cœur. Sauf un, qu’elle ne dit jamais.', mass: 'Franck coupe la parole dès qu’on lui demande ce qu’il a fait après 2004.'};
let CL = null;
const rivP = k => ({id: 'b' + k, b: RIV[k].b, g: RIV[k].g, age: RIV[k].age, mood: 50, lk: Object.assign({bg: RIV[k].c}, RIV[k].lk)});
function openClash(k) {
  const L = S.art.filter(p => avail(p) && p.k !== 'lisa'), me1 = S.self && AP(S.self) && avail(AP(S.self)) ? AP(S.self) : L.slice().sort((a, b) => (b.ta.flow + b.ta.plume) - (a.ta.flow + a.ta.plume))[0]; S.used.clash = 1;
  const seen = S.punch, P = shuf(PUNCH.map((x, i) => i)).sort((a, b) => (seen[a] || 0) - (seen[b] || 0) + (Math.random() - 0.5)).slice(0, 4);
  CL = {k, r: rivP(k), p: me1, v: clamp(50 + (S.cred - S.riv[k].pow * 0.55) * 0.12 + (me1.ta.flow - 65) * 0.08, 36, 60), i: 0, P, tops: shuf(Object.keys(ATKP)), log: [], ph: 'in', perf: 0, t: null, mm: 55, rm: 62}; if (!CL.tops.slice(0, 3).includes(RIV[k].weak)) CL.tops = shuf([RIV[k].weak].concat(CL.tops.filter(x => x !== RIV[k].weak).slice(0, 2)));
  GM = {stop: () => { clearTimeout(CL && CL.t); cancelAnimationFrame(CL && CL.raf); CL = null; }}; auGo(true);
  const B = {id: 'cl', seed: 'cl' + uid(), st: chance(0.5) ? 'boom' : 'drill', a: me1.id}; labOpen(beatOf(B)); labSet('drums', beatOf(B), null, 0.62); labSet('bass', beatOf(B), null, 0.6); gameOpen('g-cla', ''); clDraw(`<p class="pn">${esc(HINT[k])}</p>${(S.stat.clash || 0) < 2 ? `<p class="mut">${RIV[k].g === 'f' ? 'Elle' : 'Il'} attaque : trouve la réplique qui retourne son image contre ${RIV[k].g === 'f' ? 'elle' : 'lui'}. Ensuite, à toi de viser juste.</p>` : ''}`, `<button class="next" data-a="clgo">Monter sur le ring</button>`);
}
// quatre manches : il attaque, tu réponds, puis à toi d'attaquer
function clDraw(mid, foot, bub1) {
  const c = CL; if (!c) return; gEl().innerHTML = `<div class="ring"><div class="cf l ${c.sh === 'l' ? 'shk' : ''}">${portrait(c.p, {mood: c.mm})}<b>${esc(c.p.b)}</b></div><div class="cf r ${c.sh === 'r' ? 'shk' : ''}">${portrait(c.r, {mood: c.rm})}<b>${esc(c.r.b.split(' ')[0])}</b></div><span class="vs">VS</span></div><div class="vote"><i style="width:${c.v}%"></i><b>${Math.round(c.v)} %</b><b>${100 - Math.round(c.v)} %</b></div><div class="clm">${mid}</div><div class="gfoot col">${foot || ''}</div>`; typo(gEl()); c.sh = null;
}
function clNext() {
  const c = CL; if (!c) return; if (c.i >= 7) { clEnd(); return; } const r = c.i % 2; if (c.i === 0 || !r) { const n = c.P[Math.floor(c.i / 2)]; if (n == null) { clEnd(); return; } clDefend(n); } else clAttack(); c.i++;
}
function clDefend(n) {
  const c = CL, [a, good] = PUNCH[n], oth = shuf(PUNCH.map((x, i) => i).filter(i => i !== n)).slice(0, 2).map(i => PUNCH[i][1]), O = shuf([{x: good, g: 2}, {x: oth[0], g: 0}, {x: oth[1], g: 0}, {x: pick(GENP), g: 1}]), DUR = clamp(13.5 + S.sk.tchatche / 22 - S.riv[c.k].pow / 26 + (S.punch[n] ? 0 : 1.2), 8, 17); c.rm = 80; c.mm = 40; c.O = O; c.n = n; c.lock = 0;
  clDraw(`<p class="pn him">« ${esc(a)} »</p><div class="tbar"><i id="clb"></i></div><div class="reps">${O.map((o, i) => `<button data-a="clr" data-i="${i}">${esc(o.x)}</button>`).join('')}</div>`, ''); sfx('hit'); const t0 = performance.now(); c.t0 = t0; c.dur = DUR; const lp = () => { if (!CL || c.lock || c !== CL) return; const t = (performance.now() - t0) / 1000, e = document.getElementById('clb'); if (e) e.style.width = clamp(100 - t / DUR * 100) + '%'; if (t > DUR) { clReply(-1); return; } c.raf = requestAnimationFrame(lp); }; c.raf = requestAnimationFrame(lp);
}
function clReply(i) {
  const c = CL; if (!c || c.lock) return; c.lock = 1; const o = i < 0 ? {g: -1} : c.O[i], fast = clamp(1 - (performance.now() - c.t0) / 1000 / c.dur, 0, 1), pw = 0.9 + (c.p.ta.flow + c.p.ta.plume) / 700; let d, say; S.punch[c.n] = (S.punch[c.n] || 0) + (o.g === 2 ? 1 : 0);
  if (o.g === 2) { d = (11 + fast * 7) * pw; c.perf++; S.stat.punch = Object.values(S.punch).filter(x => x > 0).length; if (S.stat.punch >= 15) ach('punch'); say = pick(['OOOOOH !', 'La salle se lève.', 'Quelqu’un a lâché sa boisson.', 'Même ses amis ont ri.']); c.rm = 16; c.mm = 88; c.sh = 'r'; sfx('cheer'); } else if (o.g === 1) { d = -5; say = pick(['Un petit rire. De gêne.', 'Quelqu’un tousse.']); c.mm = 34; sfx('tap'); } else if (o.g === 0) { d = -10; say = pick(['Belle phrase. Mauvaise question.', 'Le public cherche le rapport. Longtemps.', 'Hors sujet, 4 sur 20.']); c.rm = 84; c.mm = 24; c.sh = 'l'; sfx('scr'); } else { d = -13; say = 'Silence. Le micro grésille. Il sourit.'.replace('Il sourit', c.r.g === 'f' ? 'Elle sourit' : 'Il sourit'); c.rm = 88; c.mm = 18; c.sh = 'l'; sfx('boo'); }
  c.v = clamp(c.v + d, 4, 96); clDraw(`${o.x ? `<p class="pn you">« ${esc(o.x)} »</p>` : ''}<p class="say1 ${o.g === 2 ? 'good' : 'bad'}">${say}</p>${o.g !== 2 && o.g !== undefined ? `<p class="mut sm">Il fallait : « ${esc(PUNCH[c.n][1])} »</p>` : ''}`, '<button class="next" data-a="clgo">Suite</button>');
}
function clAttack() { const c = CL; c.rm = 46; c.mm = 70; clDraw(`<p class="pn">À toi. Tu tapes où ?</p><div class="reps big">${c.tops.slice(0, 3).filter(k => !c.log.includes(k)).map(k => `<button data-a="cla" data-k="${k}"><b>${ATKP[k][0]}</b></button>`).join('')}</div>`, ''); }
function clHit(k) {
  const c = CL; if (!c) return; c.log.push(k); const w = RIV[c.k].weak === k, l = pick(ATKP[k][1]), pw = 0.85 + (c.p.ta.flow + c.p.ta.plume) / 600; let d = (w ? 14 : rnd(-2, 7)) * pw; c.v = clamp(c.v + d, 4, 96); c.rm = w ? 10 : d > 2 ? 36 : 74; c.mm = d > 2 ? 86 : 44; c.sh = d > 2 ? 'r' : null; sfx(w ? 'cheer' : d > 2 ? 'hit' : 'scr');
  clDraw(`<p class="pn you">« ${esc(l)} »</p><p class="say1 ${d > 2 ? 'good' : 'bad'}">${w ? pick(['En plein dans le mille. Le sourire tombe.', 'Touché. On a entendu quelque chose se fissurer.']) : d > 2 ? 'Ça rit. Ça passe.' : pick(['« On m’en a fait des mieux. »', 'Ça glisse comme sur du chrome.'])}</p>`, '<button class="next" data-a="clgo">Suite</button>');
}
function clEnd() {
  const c = CL; if (!c) return; const w = c.v >= 50, k = c.k, r = S.riv[k], mg = Math.abs(c.v - 50) / 50, big1 = S.riv[k].pow / 70; stat('clash'); let x; if (w) { stat('clashw'); ach('clash1'); if (S.stat.clashw >= 5) ach('clash5'); r.pow = clamp(r.pow - 2 - mg * 3, 30, 99); }
  r.rel = clamp(r.rel + (w ? -6 : 3)); r.beef = w ? 0 : 3; S.seen['bf' + k] = S.t; x = ok('', w ? {hype: 7 + mg * 9 * big1, cred: 4 + mg * 6, fame: 1.5 * big1, tchatche: 3} : {hype: 4, cred: -4 - mg * 3, tchatche: 2}) + touch(c.p, w ? {mood: 14, rel: 5, hy: 16, fans: 300 + Math.min(c.p.fans, 5e5) * (0.02 + mg * 0.035)} : {mood: -11, hy: 5}); logm((w ? 'Clash gagné contre ' : 'Clash perdu contre ') + RIV[k].b + ', ' + Math.round(c.v) + ' à ' + (100 - Math.round(c.v)) + '.');
  const R = c.r; gameClose({who2: R, cat: w ? 'gala' : 'bad', title: w ? 'Victoire, ' + Math.round(c.v) + ' à ' + (100 - Math.round(c.v)) : 'Défaite, ' + Math.round(c.v) + ' à ' + (100 - Math.round(c.v)), text: `<p>${esc(w ? pick([R.b + ' a demandé l’addition. Le bar était gratuit.', 'La vidéo tourne déjà. Quelqu’un a ajouté des violons.', R.b + ' te serre la main. Un peu trop longtemps.']) : pick(['Dans la voiture, tu trouves enfin la bonne réplique. Quarante minutes trop tard.', R.b + ' est reparti sur les épaules de quelqu’un. Tu as reconnu ton ingé son.'.replace('reparti', R.g === 'f' ? 'repartie' : 'reparti')]))}</p><p class="mut">${plur(c.perf, 'réplique parfaite', 'répliques parfaites')} sur ${c.P.length}. Chaque attaque que tu connais déjà, tu sauras y répondre la prochaine fois.</p><p class="fxs">${chipT(x)}</p>`, choices: [{l: w ? 'Garder le micro' : 'Rentrer'}]}); sfx(w ? 'fan' : 'boo');
}
