'use strict';
// ===================== TA PLUME : tu écris tes rimes, et le son s'en souvient =====================
// une mesure lancée, trois façons de la finir. p : la plume (qualité), r : le refrain (ça reste en tête), c : la pique (ça fait parler)
const PUN = {
  galere: [
    ['Fin du mois, j’ai compté mes pièces sur la table,', ['y avait plus de miettes que d’argent, mais j’étais stable', 'p', 3], ['la table aussi, je l’ai vendue, c’était rentable', 'r', 2], ['et la table, c’est… une table', 'p', 0]],
    ['Le frigo est tellement vide qu’il y a de l’écho,', ['je crie mon nom dedans, il me répond « solo »', 'p', 3], ['j’y ai mis un cactus, ça fait un peu Mexico', 'r', 3], ['du coup j’ai refermé le frigo', 'r', 0]],
    ['J’ai dormi dans le bus de nuit, terminus compris,', ['le chauffeur a dit « encore toi », j’ai dit « c’est mon Paris »', 'p', 3], ['mon matelas fait douze mètres, demande-moi le prix', 'c', 2], ['et la nuit, il faisait nuit', 'p', 0]],
    ['Ma mère a fait des pâtes, elle a dit « j’ai pas faim »,', ['il m’a fallu vingt ans pour voir qu’elle mentait bien', 'p', 3], ['depuis je remplis son assiette avant d’ouvrir la main', 'p', 2], ['alors j’ai repris du pain', 'r', 1]],
    ['Le banquier m’appelle, je laisse sonner le refrain,', ['c’est la seule personne qui me réclame chaque matin', 'p', 3], ['un jour c’est moi qui rappelle, et je raccroche à la fin', 'c', 3], ['il a une jolie voix, c’est certain', 'r', 0]]
  ],
  flambe: [
    ['J’ai tant de diamants sur ma montre que je vois plus l’heure,', ['j’arrive toujours en retard, mais j’arrive en couleur', 'r', 3], ['le temps, c’est de l’argent : j’ai raccourci les heures', 'p', 2], ['elle a coûté cher, quel malheur', 'p', 0]],
    ['La voiture est si basse qu’elle gratte le bitume,', ['les pigeons se recoiffent dans la peinture, c’est la coutume', 'r', 3], ['mon passé me suit en bus, je vois son phare qui s’allume', 'p', 3], ['elle consomme, et j’assume', 'c', 0]],
    ['Table du fond, le serveur connaît mon prénom,', ['l’an dernier, dans la même salle, je lavais les plafonds', 'p', 3], ['je commande tout le menu, je goûte que le glaçon', 'c', 2], ['la table est au fond, tout au fond', 'r', 0]],
    ['Ils demandent combien ça coûte, je réponds par un bruit,', ['celui du carton vide que j’avais comme lit', 'p', 3], ['cling cling, le refrain, cling cling, toute la nuit', 'r', 3], ['un bruit qui fait du bruit', 'r', 0]],
    ['J’ai loué un yacht, je connais rien à la mer,', ['j’ai vomi en costume, mais la photo est claire', 'r', 3], ['j’ai mis ma mère à la barre, c’est elle la première', 'p', 3], ['le yacht est sur la mer', 'p', 0]]
  ],
  coeur: [
    ['T’es partie un mardi, t’as laissé le chargeur,', ['mon téléphone est à cent, moi je tourne en mineur', 'p', 3], ['reviens, reviens, au moins pour le chargeur', 'r', 3], ['c’était un très bon chargeur', 'p', 0]],
    ['J’ai gardé ton côté du lit, je dors en diagonale,', ['je fais semblant d’être deux, la nuit, c’est ma spéciale', 'p', 3], ['la la la, diagonale, la la la, c’est fatal', 'r', 2], ['le lit, lui, est horizontal', 'r', 0]],
    ['J’ai écrit « ça va ? », effacé, puis réécrit,', ['t’as vu trois petits points danser toute la nuit', 'p', 3], ['j’ai envoyé « salut », c’est tout ce que j’ai dit', 'r', 2], ['et après, j’ai réécrit', 'p', 0]],
    ['On s’est croisés au marché, t’as changé de parfum,', ['j’ai pris trois kilos de citrons, j’en voulais aucun', 'p', 3], ['moi j’ai gardé le même pull, il s’en souvient très bien', 'r', 3], ['ça sentait le jasmin', 'p', 0]],
    ['Ta mère m’envoie encore un message à Noël,', ['elle signe « la famille », toi seule manques à l’appel', 'p', 3], ['je lui réponds un cœur, elle répond « appelle-la, appelle »', 'r', 3], ['elle est sympa, Joëlle', 'r', 1]]
  ],
  daronne: [
    ['Trois boulots, deux enfants, une seule paire de mains,', ['elle a porté l’immeuble et elle a dit « c’est rien »', 'p', 3], ['maman, maman, le monde, je te le rends demain', 'r', 3], ['deux mains, donc, une paire de mains', 'p', 0]],
    ['Elle disait « range ta chambre », j’ai rangé ma vie,', ['chaque chaussette à sa place, chaque dette aussi', 'p', 3], ['elle repasse derrière moi, elle dit « c’est pas fini »', 'r', 2], ['la chambre, on verra samedi', 'r', 0]],
    ['Elle a mis un manteau neuf pour mon premier concert,', ['elle a gardé l’étiquette, au cas où : c’est ma mère', 'p', 3], ['premier rang, elle a crié plus fort que le tonnerre', 'r', 3], ['le manteau était vert', 'p', 0]],
    ['J’ai promis une maison avec un grand jardin,', ['elle a dit « mange d’abord », elle a coupé le pain', 'p', 3], ['elle plante des tomates, moi je plante des refrains', 'r', 3], ['un jardin, c’est bien', 'r', 0]],
    ['Quand je rentre à cinq heures, une lampe est restée là,', ['elle dit qu’elle regardait la télé : elle marche pas', 'p', 3], ['elle fait semblant de dormir, moi, de marcher tout bas', 'p', 2], ['c’est une lampe, je crois', 'p', 0]]
  ],
  fete: [
    ['Le voisin monte se plaindre, il repart à midi,', ['il a perdu une chaussure, il a gagné dix amis', 'r', 3], ['il connaît le refrain, il l’a chanté au tapis', 'c', 1], ['le voisin s’appelle Rémi', 'r', 0]],
    ['On a mis le son si fort que la lune a bougé,', ['la police a toqué, elle voulait le couplet', 'r', 3], ['la voisine du dessous danse avec son balai', 'p', 2], ['la lune est très éloignée', 'p', 0]],
    ['Tonton a pris le micro, plus personne le reprend,', ['il a chanté trois mariages, y en avait qu’un dedans', 'p', 2], ['et tonton, et tonton, tout le monde en même temps', 'r', 3], ['tonton est très content', 'r', 0]],
    ['Fin de soirée, quelqu’un dort dans le plat de pâtes,', ['on l’a couvert de parmesan, on respecte les pirates', 'p', 2], ['lève les mains, lève les bras, lève les pattes', 'r', 3], ['c’étaient de bonnes pâtes', 'p', 0]],
    ['Personne a les clés, mais tout le monde a la mélodie,', ['on a dormi sur le palier, c’était presque un paradis', 'p', 3], ['oh oh oh, sur le palier, jusqu’à lundi', 'r', 3], ['les clés sont dans le taxi', 'r', 1]]
  ],
  rage: [
    ['Ils m’ont fermé la porte, j’ai gardé la poignée,', ['chaque fois qu’ils veulent sortir, faut me la demander', 'c', 3], ['j’ai signé la façade, mon nom prend tout l’escalier', 'p', 2], ['la porte était fermée', 'p', 0]],
    ['T’as dit que je ferais rien, j’ai encadré ta phrase,', ['elle est dans mes toilettes, entre le savon et le vase', 'c', 3], ['je la relis quand je doute, c’est elle qui m’embrase', 'p', 3], ['c’était une longue phrase', 'p', 0]],
    ['J’ai serré les dents si fort que j’en ai fait des dés,', ['je les lance sur la table, et c’est toi qui perds les clés', 'p', 3], ['je tombe toujours sur six, vous pouvez vérifier', 'c', 2], ['j’irai chez le dentiste cet été', 'r', 1]],
    ['Vous parlez dans mon dos, il est large, il est patient,', ['j’y ai écrit « servez-vous », avec le prix, en grand', 'c', 3], ['il porte déjà ma mère, mon quartier et le vent', 'p', 3], ['j’ai mal au dos, maintenant', 'r', 0]],
    ['J’ai fini sur le banc, chaque match, tout le temps,', ['aujourd’hui le banc est à moi, je choisis lentement', 'c', 3], ['j’ai appris vos défauts : j’avais la vue, j’avais le temps', 'p', 3], ['le banc était blanc', 'p', 0]]
  ],
  nostal: [
    ['On jouait avec une canette, deux sacs faisaient le but,', ['le gardien, c’était l’arbre : il a jamais fait de chute', 'p', 3], ['on criait des noms de stars entre deux petites disputes', 'r', 2], ['et on a perdu, zut', 'r', 1]],
    ['Dans la cour, mes billes valaient bien plus que des euros,', ['le casse du siècle s’est joué sous le préau', 'p', 3], ['j’avais déjà un empire, il tenait dans mon sac à dos', 'c', 3], ['les billes, c’est rigolo', 'r', 0]],
    ['Le goûter chez mamie, la radio qui grésille,', ['elle dansait en chaussons, elle disait « ça pétille »', 'r', 3], ['elle a gardé mes dents de lait dans une boîte à pastilles', 'p', 3], ['il y avait des myrtilles', 'p', 0]],
    ['J’ai retrouvé ma photo de classe au fond d’un tiroir,', ['la moitié a des gosses, l’autre moitié, des histoires', 'p', 3], ['je souris pas dessus : je gardais ça pour ce soir', 'c', 3], ['c’était un grand tiroir', 'p', 0]],
    ['Mon vélo n’avait pas de freins, la pente avait des dents,', ['j’y ai laissé un genou, j’ai ramené du vent', 'p', 3], ['roule, roule, roule, j’ai encore douze ans', 'r', 3], ['il roulait vers l’avant', 'r', 0]]
  ],
  ego: [
    ['Mon miroir m’a demandé une photo dédicacée,', ['j’ai dit « fais la queue comme tout le monde », il s’est déplacé', 'c', 3], ['j’ai signé dans la buée, elle s’est jamais effacée', 'p', 3], ['et le miroir s’est cassé', 'r', 0]],
    ['J’écris tellement vite que le stylo porte plainte,', ['le juge a lu trois lignes, il a gardé l’empreinte', 'c', 2], ['l’encre a pris un avocat, la feuille est encore étreinte', 'p', 2], ['c’est une plainte contre une plainte', 'p', 0]],
    ['Ils ont mis ma statue au milieu du rond-point,', ['les voitures font trois tours pour me revoir de loin', 'c', 3], ['les pigeons demandent la permission, avec soin', 'r', 3], ['le rond-point est rond, c’est un rond-point', 'r', 0]],
    ['Je rappe depuis le ventre, j’avais déjà du coffre,', ['à l’échographie, un label m’a fait une offre', 'c', 3], ['mon tout premier public, c’est ma mère qui me l’offre', 'p', 2], ['le coffre est dans le coffre', 'p', 0]],
    ['On m’a dit « reste humble », j’ai demandé l’adresse,', ['j’y ai envoyé un chèque et un mot de politesse', 'c', 3], ['elle habite loin de chez moi, je lui dois une caresse', 'p', 2], ['l’adresse, c’est une adresse', 'p', 0]]
  ],
  absurde: [
    ['Ma tante a épousé un rond-point à Limoges,', ['ils tournent, ils s’aiment, ils ont eu quatre horloges', 'r', 3], ['le maire a tout béni, en pyjama, depuis sa loge', 'p', 2], ['ma tante habite à Limoges', 'p', 0]],
    ['J’ai commandé une pizza, on m’a livré un notaire,', ['il a tamponné mes olives, j’ai hérité du gruyère', 'r', 3], ['la dernière part est en indivision avec mon frère', 'p', 3], ['le notaire était notaire', 'p', 0]],
    ['Le pigeon du quartier a passé son permis,', ['il klaxonne en roucoulant, il se gare sur les taxis', 'r', 3], ['les sens interdits, c’est lui qui les a mis', 'p', 3], ['c’est un oiseau, pardi', 'r', 1]],
    ['Raclette au mois d’août, trente-huit degrés à l’ombre,', ['le fromage nous regarde fondre, on est en surnombre', 'p', 3], ['fais tourner, fais tourner, fais tourner les concombres', 'r', 3], ['il fait très chaud à l’ombre', 'p', 0]],
    ['J’ai mis un chapeau à mon chapeau, ça fait deux,', ['le troisième est jaloux, il me regarde dans les yeux', 'r', 3], ['mon crâne a porté plainte, il se sent vaniteux', 'p', 2], ['trois moins un, ça fait deux', 'r', 0]]
  ]
};
const PSAY = {
  p: ['« … Attends. Relis-la. »', '« L’ingé a retiré son casque. Pour réfléchir. »', '« Celle-là, quelqu’un va se la tatouer. »'], r: ['« Tout le studio la chante déjà. »', '« Le livreur de sushis la connaît. Il vient d’arriver. »', '« Impossible de me l’enlever de la tête. »'],
  c: ['« Ooooh. Quelqu’un va mal dormir. »', '« J’en connais un qui va appeler son avocat. »', '« On la garde. On change de numéro, et on la garde. »'], ok: ['« Ça passe. Ça passe bien. »', '« Oui. Propre. »'], non: ['« … »', '« On va dire que c’était l’échauffement. »', '« L’ingé regarde ses chaussures. »']
};
// trois mesures à finir, avant de passer en cabine
function pxOpen() {
  const s = ST, seen = S.vseen = S.vseen || {}, L = PUN[s.th].map((x, i) => i); let F = L.filter(i => !seen[s.th + i]); if (F.length < 3) { for (const i of L) delete seen[s.th + i]; F = L; }
  s.px = shuf(F).slice(0, 3).map(i => ({i, o: shuf([1, 2, 3])})); for (const q of s.px) seen[s.th + q.i] = 1; s.pi = 0; s.vx = []; s.say = '« Le micro chauffe. T’écris quoi ? »'; pxDraw();
}
const pxLine = (th, v) => { const L = PUN[th] && PUN[th][v[0]]; return L ? [me(L[0]), L[v[1]][0]] : null; };
const versHtml = (th, V) => `<div class="vers">${V.map(v => pxLine(th, v)).filter(Boolean).map(x => `<p>${esc(x[0])}<br>${esc(x[1])}</p>`).join('')}</div>`;
function pxDraw() {
  const s = ST, q = s.px[s.pi], L = PUN[s.th][q.i], el = gEl();
  el.innerHTML = `<div class="gtop"><button class="gx" data-a="stuquit" aria-label="Quitter la session">${ic('x')}</button><ol class="steps">${STP.map((n, k) => `<li class="${k < 4 ? 'ok' : k === 4 ? 'on' : ''}"></li>`).join('')}</ol><span class="gt1">${esc(s.p.b)}</span></div>${booth()}<div class="console px"><h2>Ta plume <small>${s.pi + 1} sur ${s.px.length}</small></h2><p class="pxl">« ${esc(me(L[0]))} »</p><div class="acts">${q.o.map(k => `<button class="act" data-a="px" data-v="${k}"><span><b>${esc(L[k][0])}</b></span></button>`).join('')}</div>${s.vx.length ? versHtml(s.th, s.vx) : '<p class="mut sm">Finis la rime. Une belle plume monte la qualité, une phrase qui reste en tête monte le refrain, une pique fait parler de toi.</p>'}</div>`; typo(el); const c = el.querySelector('.console'); if (c) c.scrollTop = 0;
}
function pxPick(k) {
  const s = ST; if (!s || !s.px) return; const q = s.px[s.pi], o = PUN[s.th][q.i][k]; if (!o) return; s.vx.push([q.i, k]); sfx(o[2] >= 3 ? 'ok' : 'tap'); s.say = pick(o[2] >= 3 ? PSAY[o[1]] : o[2] ? PSAY.ok : PSAY.non); s.mood = clamp(38 + o[2] * 18);
  if (++s.pi < s.px.length) { pxDraw(); return; } s.txt = pxScore(s.th, s.vx, s.p); const a = s.say; stuNext(); if (ST) ST.say = a;
}
function pxScore(th, V, p) {
  let q = 0, h = 0, c = 0; for (const v of V) { const o = PUN[th][v[0]][v[1]], n = o[2]; if (!n) { q -= 1.6; h -= 1.5; continue; } if (o[1] === 'p') { q += n; h += n * 0.4; } else if (o[1] === 'r') { h += n * 1.9; q += n * 0.4; } else { c += n; q += n * 0.6; h += n * 0.5; } }
  q += (p.ta.plume - 50) / 22; if (V.length === 3 && V.every(v => PUN[th][v[0]][v[1]][2] >= 3)) ach('plume'); return {q, h, c};
}
