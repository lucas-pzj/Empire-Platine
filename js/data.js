'use strict';
// ===================== LES DONNÉES DU MONDE =====================
const VERSION = 1, NSLOT = 3, START_YEAR = window.MEGA ? MEGA.y0 : 2027;
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

// ---------- Villes : taille de la scène locale et niveau des loyers ----------
const CITIES = {
  paris: {n: 'Paris', sc: 1.25, r: 1.5}, marseille: {n: 'Marseille', sc: 1.22, r: 1.05}, lyon: {n: 'Lyon', sc: 1.1, r: 1.1}, lille: {n: 'Lille', sc: 1.05, r: 0.95},
  toulouse: {n: 'Toulouse', sc: 1.05, r: 0.95}, bordeaux: {n: 'Bordeaux', sc: 1, r: 1.05}, nantes: {n: 'Nantes', sc: 1, r: 0.95}, strasbourg: {n: 'Strasbourg', sc: 0.98, r: 0.9},
  rennes: {n: 'Rennes', sc: 0.98, r: 0.9}, montpellier: {n: 'Montpellier', sc: 1, r: 0.95}, nice: {n: 'Nice', sc: 0.95, r: 1.15}, valence: {n: 'Valence', sc: 0.88, r: 0.72}, romans: {n: 'Romans-sur-Isère', sc: 0.82, r: 0.62}
};
const CKEYS = Object.keys(CITIES), aV = c => 'à ' + CITIES[c].n;

// ---------- Les styles : ce qui compte chez l'artiste, et la couleur des pochettes ----------
const STY = {
  trap: {a: 'de la trap', n: 'Trap', bpm: [136, 146], c: '#ff2a36', c2: '#5b0a18', d: 'Basse qui cogne, charleys qui mitraillent', w: {flow: 0.5, plume: 0.2, melo: 0.3}},
  drill: {a: 'de la drill', n: 'Drill', bpm: [140, 145], c: '#7d8cff', c2: '#141a4a', d: 'Basses qui glissent, ambiance glaciale', w: {flow: 0.68, plume: 0.24, melo: 0.08}},
  boom: {a: 'du boom-bap', n: 'Boom-bap', bpm: [86, 94], c: '#e0a24a', c2: '#46230c', d: 'Caisse claire sèche, piano poussiéreux, vraies rimes', w: {flow: 0.35, plume: 0.6, melo: 0.05}},
  plan: {a: 'du planant', n: 'Planant', bpm: [122, 132], c: '#58c7d6', c2: '#0f3d56', d: 'Nappes, brouillard et cœur brisé', w: {flow: 0.12, plume: 0.4, melo: 0.48}},
  afro: {a: 'de l’afro', n: 'Afro', bpm: [100, 108], c: '#ff9a2e', c2: '#7a2508', d: 'Percus qui roulent, soleil obligatoire', w: {flow: 0.25, plume: 0.12, melo: 0.63}},
  jers: {a: 'du jersey', n: 'Jersey', bpm: [136, 142], c: '#ff5fa8', c2: '#5a1046', d: 'Cinq coups de pied par mesure, jambes incluses', w: {flow: 0.45, plume: 0.1, melo: 0.45}},
  club: {a: 'du club', n: 'Club', bpm: [124, 128], c: '#b6f23c', c2: '#16421c', d: 'Quatre temps, une basse, deux heures du matin', w: {flow: 0.2, plume: 0.12, melo: 0.68}},
  rnb: {a: 'du R&B', n: 'R&B', bpm: [68, 78], c: '#d98cff', c2: '#3a1258', d: 'Lumière tamisée, voix devant, doigts qui claquent', w: {flow: 0.08, plume: 0.26, melo: 0.66}}
};
const SKEYS = Object.keys(STY);

// ---------- Les thèmes ----------
const styL = k => k === 'rnb' ? 'R&B' : STY[k].n.toLowerCase();   // le nom d'un style au milieu d'une phrase
const THM = {
  galere: {n: 'La galère', d: 'Fins de mois, frigo vide, dignité intacte', st: ['boom', 'drill', 'trap'], t: ['Le 27 du mois', 'Pâtes au beurre', 'Bus de nuit', 'Découvert autorisé', 'Chauffage coupé', 'Ticket de caisse', 'Troisième relance', 'Ascenseur en panne', 'Zéro réseau', 'Petite monnaie', 'Canapé du cousin', 'Mur porteur']},
  flambe: {n: 'La flambe', d: 'Des trucs qui brillent et qu’on n’a pas payés', st: ['trap', 'jers', 'club'], t: ['Leasing', 'Vitre teintée', 'Carte noire', 'Double cadran', 'Caution encaissée', 'Voiturier', 'Costume loué', 'Trois chaînes', 'Table du fond', 'Jantes', 'Champagne tiède', 'Compteur bloqué']},
  coeur: {n: 'Le cœur', d: 'Elle est partie, il a gardé le chargeur', st: ['plan', 'rnb', 'afro'], t: ['Vu à 3 h 12', 'Ton sweat', 'Message supprimé', 'Boîte vocale', 'Chargeur', 'Dernière connexion', 'Deux brosses à dents', 'Côté gauche du lit', 'Ton parfum dans le métro', 'Ex avec toi', 'Pluie de juin', 'Bloqué, débloqué']},
  daronne: {n: 'La daronne', d: 'La seule personne qui a le droit de crier', st: ['boom', 'rnb', 'afro'], t: ['Maman dit non', 'Trois postes', 'Tupperware', 'T’as mangé ?', 'Le bon manteau', 'Vaisselle du dimanche', 'Mains gercées', 'Appelle ta mère', 'Clé sous le pot', 'Reine du quatrième', 'Pour tes cinquante ans', 'La lumière du couloir']},
  fete: {n: 'La fête', d: 'Quelqu’un a perdu ses clés, tout va bien', st: ['club', 'afro', 'jers'], t: ['Encore une', 'Fumigène', 'Karaoké interdit', 'Tonton danse', 'Bal des pompiers', 'Glaçon', 'Terrasse', 'Lundi férié', 'Le vigile sourit', 'Kiffe à cinq', 'Piscine gonflable', 'Dernier métro']},
  rage: {n: 'La rage', d: 'Tout le monde en prend pour son grade', st: ['drill', 'trap', 'jers'], t: ['Coupe-circuit', 'Pression', 'Morsure', 'Casse la porte', 'Rafale', 'Points de suture', 'Non négociable', 'Alarme', 'Dents serrées', 'Sans prévenir', 'Poing final', 'Verre pilé']},
  nostal: {n: 'La nostalgie', d: 'C’était mieux avant, sauf la connexion', st: ['boom', 'plan', 'rnb'], t: ['Cour d’école', 'Goûter', 'Vélo sans freins', 'Été 2012', 'Préau', 'Photo de classe', 'Cartouche N64', 'Mercredi après-midi', 'Genoux écorchés', 'Chewing-gum', 'Numéro fixe', 'Rue des Lilas']},
  ego: {n: 'L’égotrip', d: 'Le meilleur du monde, selon lui-même', st: ['trap', 'drill', 'boom'], t: ['Hors catégorie', 'Statue', 'Mode d’emploi de moi', 'Sans concurrence', 'Applaudis', 'Minute de silence', 'Vitrine', 'Numéro complémentaire', 'Premier degré', 'Signature', 'Grand format', 'Demande à ta sœur']},
  absurde: {n: 'N’importe quoi', d: 'Personne ne comprend, tout le monde chante', st: ['jers', 'club', 'trap'], t: ['Pigeon', 'Ma tante a dit', 'Raclette en août', 'Notaire', 'Chausson aux pommes', 'Le chien du voisin', 'Trottinette', 'Bonjour madame', 'Compote', 'Rond-point', 'Fax', 'Moustique']}
};
const THK = Object.keys(THM);

// ---------- Les locaux ----------
const HQ = [
  {n: 'La chambre', p: 0, r: 0, cap: 1, mix: 0, d: 'Un lit, un ordi, un micro coiffé d’une chaussette. La voisine tape au mur en rythme.'},
  {n: 'La cave', p: 6000, r: 320, cap: 2, mix: 6, d: 'Humide, sans fenêtre, parfaite. Le voisin y rangeait son vin, tu y ranges des rappeurs.'},
  {n: 'Le studio', p: 45000, r: 1900, cap: 4, mix: 12, d: 'Une vraie cabine, une vraie console, un vrai canapé dont personne ne se lève.'},
  {n: 'Le loft', p: 280000, r: 8500, cap: 7, mix: 16, d: 'Des baies vitrées, une machine à café à 4 000 € et ton nom en lettres de métal.'},
  {n: 'L’immeuble', p: 2400000, r: 42000, cap: 12, mix: 20, d: 'Trois studios, un accueil, et des gens qui se redressent quand tu passes.'},
  {n: 'La tour', p: 18000000, r: 170000, cap: 20, mix: 24, d: 'Le dernier étage tourne lentement, comme un vinyle. On te voit depuis l’autoroute.'}
];

// ---------- Les salles ----------
const VEN = [
  {k: 'bar', n: 'Le bar du coin', cap: 80, p: 8, c: 120, w: 1, d: 'La scène fait deux mètres, le baby-foot continue de tourner'},
  {k: 'cafe', n: 'Un café-concert', cap: 280, p: 13, c: 1100, w: 1, d: 'Un vrai retour son, enfin presque'},
  {k: 'salle', n: 'Une salle de 800', cap: 800, p: 20, c: 5200, w: 1, d: 'Barrières, vestiaire, premier rang en larmes'},
  {k: 'olympia', n: 'L’Olympia', cap: 2800, p: 36, c: 46000, w: 1, d: 'Les lettres rouges sur la façade. Ta mère prendra une photo'},
  {k: 'zenith', n: 'Le Zénith de Paris', cap: 6800, p: 40, c: 128000, w: 1, d: 'Là où on arrête de compter les briquets'},
  {k: 'arena', n: 'L’Accor Arena', cap: 20000, p: 56, c: 560000, w: 1, d: 'Vingt mille voix. Une seule est en retard, c’est la sienne'},
  {k: 'stade', n: 'Le Stade de France', cap: 78000, p: 69, c: 2900000, w: 2, d: 'On voit la scène depuis l’espace, et le parking depuis nulle part'}
];
const VI = k => VEN.findIndex(v => v.k === k);

// ---------- Les gens que tu embauches ----------
const STAFF = {
  da: {n: 'Directeur artistique', f: 'Directrice artistique', ic: 'ear', sal: 2500, d: 'Te ramène un talent par mois, sans te prendre de semaine'},
  ing: {n: 'Ingé son', f: 'Ingé son', ic: 'fader', sal: 2300, d: 'Rattrape tes mix, même ceux de 4 h du matin'},
  rp: {n: 'Attaché de presse', f: 'Attachée de presse', ic: 'mega', sal: 2200, d: 'Chaque sortie et chaque promo portent plus loin'},
  tour: {n: 'Tourneur', f: 'Tourneuse', ic: 'stage', sal: 2400, d: 'Des salles plus pleines et des frais plus bas'},
  cm: {n: 'Community manager', f: 'Community manager', ic: 'phone', sal: 1900, d: 'Garde la hype au chaud entre deux sorties'},
  jur: {n: 'Avocat', f: 'Avocate', ic: 'shield', sal: 3400, d: 'Artistes plus durs à te piquer, contrôles plus doux'}
};
const RKEYS = Object.keys(STAFF);

// ---------- Sortir un son ----------
const CLIPS = [
  {n: 'Pas de clip', p: 0, k: 0.8, d: 'La pochette, fixe, pendant trois minutes'},
  {n: 'Clip à l’iPhone', p: 250, k: 1, d: 'Un parking, un cousin, zéro autorisation'},
  {n: 'Vrai clip', p: 7500, k: 1.28, d: 'Une équipe, un drone, un traiteur'},
  {n: 'Gros clip', p: 62000, k: 1.62, d: 'Trois décors, douze danseurs, un léopard en règle'},
  {n: 'Clip de cinéma', p: 330000, k: 2, d: 'Une cascade, un hélico et un acteur qui pleure'}
];
const PROMOS = [
  {n: 'Au feeling', p: 0, k: 1, d: 'Une story, et on regarde'},
  {n: 'Réseaux', p: 400, k: 1.18, d: 'Des extraits, un défi, trois comptes de cousins'},
  {n: 'Radio et affiches', p: 9500, k: 1.42, d: 'Ton visage sur un abribus qui fuit'},
  {n: 'Campagne nationale', p: 90000, k: 1.8, d: 'Même ta banquière va t’en parler'}
];
const CERT = [{n: '', s: 0}, {n: 'or', N: 'Single d’or', s: 15e6, k: 'gold'}, {n: 'platine', N: 'Single de platine', s: 30e6, k: 'plat'}, {n: 'diamant', N: 'Single de diamant', s: 50e6, k: 'diam'}];
const ACERT = [{n: '', s: 0}, {n: 'or', N: 'Album d’or', s: 50e3, k: 'gold'}, {n: 'platine', N: 'Album de platine', s: 100e3, k: 'plat'}, {n: 'double platine', N: 'Album double platine', s: 200e3, k: 'plat'}, {n: 'triple platine', N: 'Album triple platine', s: 300e3, k: 'plat'}, {n: 'diamant', N: 'Album de diamant', s: 500e3, k: 'diam'}];
const EURS = 0.0052;   // ce que rapporte une écoute, avant partage

// ---------- Les labels rivaux ----------
const RIV = {
  mono: {n: 'Monopole Musique', b: 'Édouard de Saint-Flair', g: 'h', age: 58, pow: 92, c: '#c9a24b', weak: 'passe', d: 'Le géant. Trente étages, une odeur de cuir, et il achète ce qu’il ne comprend pas.', lk: {sk: 0, fa: 3, hr: 'cote', hc: 'gris', br: 'non', gl: 'fine', top: 'costard', tc: '#1f2430', ch: 'non'}, hi: ['« Ah, l’artisanat. J’adore. J’en ai racheté deux fois. »', '« Mon chauffeur écoute vos morceaux. Il est très tolérant. »', '« Vous avez du cran. Le cran, ça se rachète aussi. »']},
  kass: {n: 'Kassdal Records', b: 'Toni Kassdal', g: 'h', age: 41, pow: 70, c: '#ff5a2a', weak: 'look', d: 'Label de rue, mémoire longue, téléphone toujours déchargé.', lk: {sk: 0, fa: 1, hr: 'ras', hc: 'chatain', br: 'bouc', gl: 'soleil', top: 'survet', tc: '#d23a1e', ch: 'maille'}, hi: ['« Dis à ton artiste que je l’écoute. Dis-lui que c’est pas un compliment. »', '« On se croise au studio. Enfin, au mien. »', '« J’ai rien contre toi. J’ai juste rien pour. »']},
  velo: {n: 'Velours', b: 'Victoire Velours', g: 'f', age: 36, pow: 76, c: '#d64f8f', weak: 'vrai', d: 'Pop, R&B et sourires. Elle pique les artistes des autres en leur tenant la porte.', lk: {sk: 4, fa: 0, hr: 'carre', hc: 'noir', br: 'non', gl: 'non', er: 2, top: 'blazer', tc: '#8e1f57', ch: 'perles'}, hi: ['« On devrait déjeuner. J’adore déjeuner avant de prendre quelque chose. »', '« Ton petit nouveau est ravissant. Il est sous contrat jusqu’à quand ? »', '« Je ne vole personne. J’ouvre des portes. »']},
  pixe: {n: 'Pixel Mort', b: 'Zoé Lag', g: 'f', age: 24, pow: 58, c: '#54e0c4', weak: 'flow', d: 'Label né sur un serveur Discord. Ils n’ont pas de bureaux, ils ont un salon vocal.', lk: {sk: 2, fa: 2, hr: 'macarons', hc: 'bleu', br: 'non', gl: 'chrome', top: 'hoodie', tc: '#141a3a', ch: 'fine'}, hi: ['« J’ai pas lu ton mail, y avait des majuscules. »', '« On sort un album à 4 h 04. Pour la blague. Il fera huit millions. »', '« Tu imprimes encore des contrats ? Trop mignon. »']},
  daro: {n: 'La Daronne Prod', b: 'Martine Bellac', g: 'f', age: 63, pow: 54, c: '#7fb069', weak: 'ventes', d: 'Ancienne prof de maths. Cinq rappeurs, zéro retard, un gratin par session.', lk: {sk: 0, fa: 2, hr: 'mamie', hc: 'gris', br: 'non', gl: 'rondes', top: 'gilet', tc: '#4f7a4a', ch: 'perles'}, hi: ['« Tu as une petite mine. Tu manges, au moins ? »', '« Tes comptes sont justes. J’ai vérifié. Désolée, c’est nerveux. »', '« Chez moi, on rend ses textes le lundi. »']},
  mass: {n: 'Or Massif', b: 'Franck Massif', g: 'h', age: 50, pow: 66, c: '#e8b923', weak: 'passe', d: 'Deux disques de platine en 2004, et depuis il en parle.', lk: {sk: 1, fa: 1, hr: 'chauve', hc: 'noir', br: 'barbe', gl: 'soleil', top: 'cuir', tc: '#26211c', ch: 'maille'}, hi: ['« En 2004, on vendait des disques. Des vrais. En camion. »', '« Je t’aurais signé, à l’époque. Pas cher, mais je t’aurais signé. »', '« J’ai inventé le rap français. Un mardi. »']}
};
const RIVK = Object.keys(RIV);

// ---------- Les artistes d'en face : blaze, label, styles, fans (en milliers), flow, plume, mélodie, scène, genre ----------
const RART = [
  ['Gros Calme', 'mono', 'trap', 'plan', 5400, 84, 70, 74, 78, 'h'], ['Ultra Violette', 'velo', 'rnb', 'afro', 5000, 52, 66, 92, 84, 'f'], ['Vitre Avant', 'kass', 'drill', 'trap', 4500, 88, 62, 40, 80, 'h'],
  ['Sans Contact', 'mono', 'afro', 'club', 4200, 62, 44, 88, 82, 'h'], ['Lundi Noir', 'mass', 'boom', 'trap', 3600, 80, 90, 34, 70, 'h'], ['Reine Mère', 'velo', 'afro', 'rnb', 3900, 58, 60, 90, 88, 'f'],
  ['404 Émotions', 'pixe', 'jers', 'plan', 3500, 66, 50, 78, 60, 'f'], ['Tonton Rafale', 'kass', 'trap', 'drill', 3100, 82, 58, 48, 84, 'h'], ['Klaxon', 'mono', 'club', 'afro', 2900, 48, 30, 84, 80, 'h'],
  ['Mauvais Genre', 'pixe', 'club', 'jers', 2500, 60, 64, 80, 86, 'f'], ['Costa Brava', 'velo', 'plan', 'rnb', 2700, 46, 72, 86, 62, 'h'], ['Ticket Resto', 'daro', 'boom', 'jers', 1700, 74, 86, 36, 66, 'h'],
  ['Double Vitrage', 'daro', 'rnb', 'plan', 1500, 44, 74, 84, 58, 'f'], ['Radar Fixe', 'kass', 'drill', 'boom', 2100, 86, 66, 26, 74, 'h'], ['Feu Rouge', 'mono', 'trap', 'jers', 2400, 76, 52, 62, 72, 'f'],
  ['Cousine Germaine', 'daro', 'afro', 'boom', 1300, 60, 76, 74, 80, 'f'], ['Carte Grise', 'mass', 'trap', 'boom', 1900, 78, 68, 44, 66, 'h'], ['Pneu Neige', 'kass', 'plan', 'drill', 1400, 64, 70, 72, 50, 'h'],
  ['Jour Férié', 'pixe', 'afro', 'club', 1800, 56, 42, 82, 78, 'h'], ['Bisou Mortel', 'velo', 'plan', 'jers', 2000, 50, 78, 80, 64, 'f'], ['Kilo de Plumes', 'mass', 'rnb', 'boom', 900, 40, 80, 78, 54, 'h'],
  ['Zone Bleue', 'mono', 'drill', 'trap', 1600, 80, 54, 38, 70, 'h'], ['Allô Maman', 'pixe', 'jers', 'club', 1200, 62, 40, 76, 72, 'h'], ['Grand Écart', 'velo', 'club', 'rnb', 1100, 44, 48, 86, 90, 'f'],
  ['Béton Fleuri', 'mass', 'boom', 'plan', 800, 72, 92, 40, 60, 'f'], ['Tarif Réduit', 'kass', 'trap', 'afro', 1000, 70, 56, 60, 68, 'h'], ['Cheveu Blanc', 'mass', 'boom', 'rnb', 700, 66, 84, 50, 64, 'h'],
  ['Monsieur Merci', 'daro', 'plan', 'afro', 950, 50, 82, 76, 56, 'h'], ['Pleine Lune', 'velo', 'rnb', 'plan', 1250, 46, 70, 90, 62, 'f'], ['Panache', 'mono', 'jers', 'trap', 1500, 74, 60, 70, 76, 'f']
];

// ---------- Traits de caractère ----------
const TRAITS = {
  perfect: {n: 'Perfectionniste', d: 'Refait chaque prise douze fois. Les sons sont meilleurs, tout le monde est fatigué.'},
  dormeur: {n: 'Marmotte', d: 'Arrive en retard à ses propres anniversaires. Rate parfois une session.'},
  flambeur: {n: 'Flambeur', d: 'L’argent lui brûle les doigts. Demande des avances, régale tout le monde.'},
  parano: {n: 'Parano', d: 'Compte les voitures garées devant le studio. Lien fragile, flair redoutable.'},
  fidele: {n: 'Fidèle', d: 'Ne part pas pour trois sous de plus. Ne pardonne pas qu’on en doute.'},
  gueule: {n: 'Grande gueule', d: 'Fait du bruit, crée de la hype, déclenche des guerres.'},
  timide: {n: 'Timide', d: 'Regarde ses pieds sur scène. Écrit comme personne.'},
  fetard: {n: 'Fêtard', d: 'Dernier à partir, premier à oublier où. La scène lui fait du bien.'},
  bosseur: {n: 'Bosseur', d: 'Dort au studio par choix. Encaisse les sessions sans broncher.'},
  susceptible: {n: 'Susceptible', d: 'Se souvient de tout. Surtout du reste.'},
  drole: {n: 'Boute-en-train', d: 'Une interview, trois mèmes. Cartonne en promo.'},
  mystique: {n: 'Mystique', d: 'Lit l’avenir dans le marc de café soluble.'}
};
const TKEYS = Object.keys(TRAITS);

// ---------- Prénoms, noms, blazes ----------
const PRE_H = ['Enzo', 'Mathis', 'Ibrahim', 'Yanis', 'Hugo', 'Nolan', 'Moussa', 'Karim', 'Antoine', 'Kévin', 'Dylan', 'Sékou', 'Amine', 'Rayan', 'Thomas', 'Quentin', 'Jordan', 'Malik', 'Adrien', 'Samuel', 'Bilal', 'Théo', 'Ismaël', 'Florian', 'Tiago', 'Diego', 'Gaëtan', 'Loïc', 'Marvin', 'Steven'];
const PRE_F = ['Inès', 'Fatou', 'Léa', 'Manon', 'Sarah', 'Aminata', 'Chloé', 'Yasmine', 'Jade', 'Lina', 'Océane', 'Kenza', 'Mariam', 'Éva', 'Louane', 'Nour', 'Assia', 'Juliette', 'Maëva', 'Awa', 'Lola', 'Clara', 'Élodie', 'Solène', 'Priscilla', 'Margaux'];
const NOMS = ['Martin', 'Diallo', 'Benali', 'Moreau', 'Traoré', 'Lefèvre', 'Nguyen', 'Da Silva', 'Garcia', 'Roux', 'Konaté', 'Mercier', 'Haddad', 'Faure', 'Girard', 'Pereira', 'Camara', 'Blanchard', 'Meunier', 'Cissé', 'Lopez', 'Rey', 'Bakari', 'Kowalski', 'Rossi', 'Tran', 'Barbier', 'Sylla', 'Vidal', 'Lemoine'];
const BLZ1 = ['Kérosène', 'Verglas', 'Satin', 'Carbone', 'Quartz', 'Velcro', 'Nylon', 'Mistral', 'Granit', 'Safran', 'Titane', 'Mercure', 'Soufre', 'Fumigène', 'Ricochet', 'Dérapage', 'Sous-Sol', 'Ascenseur', 'Rond-Point', 'Zinc', 'Parpaing', 'Plexi', 'Bitume', 'Mégot', 'Cachemire', 'Pare-Chocs', 'Vertige', 'Grêlon', 'Tungstène', 'Sable', 'Court-Jus', 'Lino', 'Bakélite', 'Goudron', 'Papier Bulle', 'Tôle'];
const BLZ2 = ['Doux', 'Noir', 'Sec', 'Froid', 'Royal', 'Fêlé', 'Libre', 'Sauvage', 'Tranquille', 'Bleu', 'Rapide', 'Perdu'];
const BLZN = ['7', '13', '26', '38', '59', '69', '77', '84', '94', '3000', '2.0', 'XXL'];

// ---------- Les titres des autres ----------
const TW1 = ['Néon', 'Fumée', 'Orage', 'Chrome', 'Béton', 'Velours', 'Cobalt', 'Mirage', 'Cendre', 'Satin', 'Vertige', 'Radar', 'Parking', 'Diamant', 'Poussière', 'Sirène', 'Balcon', 'Tempête', 'Gravier', 'Miroir', 'Réseau', 'Silence', 'Comète', 'Éclipse', 'Cascade'];
const TW2 = ['froid', 'doux', 'sale', 'amer', 'bleu', 'noir', 'perdu', 'rapide', 'facile', 'brisé', 'interdit', 'étrange'];

// ---------- Objectifs ----------
const GOALS = [
  {t: 'Sortir ton premier son', d: 'Un passage au studio, puis tu le mets dehors depuis l’onglet Sons.', v: () => [S.stat.rel || 0, 1], r: {cash: 300, hype: 3}},
  {t: '10 000 écoutes sur un son', d: 'Ta mère compte pour une. Il en manque quelques-unes.', v: () => [topTot(), 10000], r: {cash: 500, happy: 4}},
  {t: 'Monter sur scène', d: 'Le bar du coin suffit. Le baby-foot aussi, à la rigueur.', v: () => [S.stat.gig || 0, 1], r: {cash: 400, cred: 3}},
  {t: 'Signer quelqu’un', d: 'Déniche une voix, puis négocie son contrat.', v: () => [S.stat.sign || 0, 1], r: {hype: 4, tchatche: 3}},
  {t: 'Quitter la chambre', d: 'La cave t’attend dans l’onglet Business.', v: () => [S.hq, 1], r: {happy: 8, cash: 800}},
  {t: '100 000 écoutes en un mois', d: 'Tous tes sons réunis.', v: () => [(S.last && S.last.str) || 0, 1e5], r: {cash: 1500, fame: 3}},
  {t: 'Remplir une salle de 800', d: 'Pas à moitié. Remplir.', v: () => [S.stat.full800 || 0, 1], r: {cash: 3000, cred: 4}},
  {t: 'Un vrai studio', d: 'Avec une vitre, une vraie, et quelqu’un derrière.', v: () => [S.hq, 2], r: {cash: 5000, happy: 6}},
  {t: 'Entrer dans le Top 50', d: 'N’importe quelle place. Même la dernière se capture en photo.', v: () => [S.stat.top50 || 0, 1], r: {cash: 8000, hype: 8}},
  {t: 'Un single d’or', d: 'Quinze millions d’écoutes sur le même son.', v: () => [S.stat.or || 0, 1], r: {cash: 15000, cred: 6}},
  {t: 'Trois artistes au label', d: 'Une vraie maison, avec des vraies engueulades.', v: () => [S.art.length, 3], r: {cash: 10000, reseau: 4}},
  {t: 'Jouer à l’Olympia', d: 'Boulevard des Capucines, lettres rouges.', v: () => [S.stat.g_olympia || 0, 1], r: {cash: 20000, fame: 5}},
  {t: 'Entrer dans le Top 10', d: 'Là où les gens commencent à te rappeler.', v: () => [S.best <= 10 ? 1 : 0, 1], r: {cash: 40000, hype: 10}},
  {t: 'Un single de platine', d: 'Trente millions. Le métal blanc.', v: () => [S.stat.platine || 0, 1], r: {cash: 60000, cred: 6}},
  {t: 'Gagner une Platine', d: 'La cérémonie a lieu chaque année en février.', v: () => [S.wins.length, 1], r: {cash: 80000, fame: 6}},
  {t: 'Numéro 1', d: 'Tout en haut. Il y a du vent.', v: () => [S.best <= 1 ? 1 : 0, 1], r: {cash: 150000, hype: 15}},
  {t: 'Acheter l’immeuble', d: 'Avec un accueil et une plante plus grande que toi.', v: () => [S.hq, 4], r: {cash: 200000, happy: 8}},
  {t: 'Un single de diamant', d: 'Cinquante millions. Prévois un clou solide.', v: () => [S.stat.diamant || 0, 1], r: {cash: 400000, cred: 10}},
  {t: 'Le Stade de France', d: 'Soixante-dix-huit mille places et un seul parking.', v: () => [S.stat.g_stade || 0, 1], r: {cash: 900000, fame: 10}},
  {t: 'La tour', d: 'Celle qu’on voit depuis l’autoroute.', v: () => [S.hq, 5], r: {cash: 1000000, happy: 15}}
];

// ---------- Succès ----------
const ACH = [
  ['son1', 'Premier jet', 'Sortir un son'], ['top50', 'Sur la photo', 'Entrer dans le Top 50'], ['top10', 'Air raréfié', 'Entrer dans le Top 10'], ['top1', 'Tout en haut', 'Être numéro 1'],
  ['or', 'Ça brille', 'Un single d’or'], ['platine', 'Métal blanc', 'Un single de platine'], ['diamant', 'Dur comme lui', 'Un single de diamant'], ['alb', 'Long format', 'Sortir un album'], ['albor', 'Rayon entier', 'Un album d’or'],
  ['olympia', 'Lettres rouges', 'Jouer à l’Olympia'], ['stade', 'Pelouse interdite', 'Jouer au Stade de France'], ['flop', 'Tomate reçue', 'Se faire lâcher par une salle'], ['parfait', 'Métronome', 'Un concert à 95 sur 100'],
  ['clash1', 'Répondant', 'Gagner un clash'], ['clash5', 'Langue aiguisée', 'Gagner 5 clashs'], ['punch', 'Dictionnaire', 'Trouver 15 répliques parfaites'], ['nego', 'Poker', 'Réussir un bluff en négo'],
  ['bande', 'Une seule chaise', 'Réunir un beatmaker, un caméraman et un manager'], ['pal5', 'Il a appris à marcher ici', 'Amener un pote au niveau 5'], ['homest', 'Démonter l’escalier', 'Tout le meilleur matos dans ton home studio'], ['trott', 'Roi du trottoir', 'Vendre 100 CD dans la rue'], ['perce', 'Il vibre par terre', 'Percer'], ['jamais', 'Au feutre indélébile', 'Dire non à tous les labels'], ['loyal', 'Dans l’ascenseur', 'Refuser un contrat pour garder tes potes'], ['indor', 'Fait maison', 'Un single d’or sans aucun label'], ['ind1', 'Tout en haut, sans personne', 'Numéro 1 sans aucun label'], ['indst', 'La plus grande scène ouverte', 'Remplir le Stade de France en indé'], ['signe', 'Le sweat', 'Signer chez un label'], ['libre', 'Sans laisse', 'Sortir d’un contrat'], ['rapboss', 'Toutes les clés', 'Fonder ton label après une carrière de rappeur'], ['micro', 'Côté vitre', 'Passer derrière le micro en cours de route'], ['plume', 'Seize carats', 'Trois rimes parfaites dans un même son'], ['feat', 'Un nom de plus', 'Faire un feat'], ['nevers', 'Nevers', 'Boucler une tournée'], ['fest', 'De la boue', 'Jouer dans un festival'], ['nem', 'Le miroir', 'Devenir ami avec ton rival'], ['batt', 'Trois manches à rien', 'Gagner 3 duels contre ton rival'],
  ['cinq', 'Table de sept', 'Avoir 5 artistes au label'], ['fam', 'Comme à la maison', 'Un lien de 95 avec un artiste'], ['trahi', 'Coup de poignard', 'Se faire piquer un artiste'], ['voleur', 'Main baladeuse', 'Piquer un artiste à un rival'],
  ['win', 'Discours de merci', 'Gagner une Platine'], ['win5', 'Étagère renforcée', 'Gagner 5 Platines'], ['lien1', 'Univers partagé', 'Brancher un autre Empire'], ['lien3', 'Conseil de famille', 'Brancher les trois autres Empire'],
  ['bot', 'Trente mille cousins', 'Acheter de fausses écoutes'], ['prop', 'Mains propres', 'Un single d’or sans jamais tricher'], ['loft', 'Baie vitrée', 'S’installer au loft'], ['tour', 'Vue sur l’autoroute', 'Acheter la tour'], ['million', 'Sept chiffres', 'Avoir 1 million en caisse'], ['quit', 'Rends ton badge', 'Quitter Monopole pour monter ton label']
];

// ceux qui n'existent que dans une carrière de rappeur, et ceux qui n'existent qu'à la tête d'un label
const ACAR = ['bande', 'pal5', 'homest', 'trott', 'perce', 'jamais', 'loyal', 'indor', 'ind1', 'indst', 'signe', 'libre', 'rapboss'], ALAB = ['nego', 'micro', 'cinq', 'fam', 'trahi', 'voleur', 'tour', 'quit'];

// ---------- À la une ----------
const NEWS0 = ['Le rap reste le genre le plus écouté de France. Monopole Musique annonce vouloir « en acheter davantage ».', 'Un jeune label de plus se lance ce mois-ci. « Bonne chance », répond le secteur, sans lever les yeux.'];
const NEWS = [
  'Un rappeur annonce sa retraite pour la sixième fois. Ses fans demandent un certificat médical.', 'Pénurie de chaînes en argent à Paris : « On fait avec du papier alu », avoue un styliste.',
  'Un feat fuité avant même d’avoir été enregistré.', 'Étude : 7 Français sur 10 écoutent du rap, les 3 autres habitent au-dessus d’un studio.', 'Un clip bloque le périphérique. L’artiste s’excuse auprès « de ceux qui roulaient ».',
  'La plus longue file d’attente de l’année : 14 heures pour un tee-shirt noir.', 'Un ministre cite un morceau à l’Assemblée. Le titre perd la moitié de ses écoutes dans l’heure.', 'Le vinyle se vend toujours bien, surtout à des gens sans platine.',
  'Un algorithme recommande la même chanson à toute une ville. Le maire remercie l’algorithme.', 'Un rappeur porte plainte contre son propre refrain : « Il me suit partout. »', 'Record : un album sort avec 61 titres. « J’ai coupé », assure l’artiste.',
  'Un beatmaker retrouve sa clé USB. Le rap français avance de deux ans.', 'Un groupe de lycéens fait un tube avec une agrafeuse et une cage d’escalier.', 'La basse d’un concert déclenche 212 alarmes de voiture. La salle applaudit les voitures.',
  'Un studio d’enregistrement transformé en boulangerie. Les riverains : « Ça fait moins de bruit, mais ça commence plus tôt. »', 'Un artiste masqué dévoile enfin son visage : personne ne le reconnaît.', 'Le mot « frérot » entre dans une circulaire administrative. Par erreur.',
  'Un DJ joue le même morceau deux heures. La critique parle de « geste radical ».', 'Les fans d’un rappeur nettoient une plage. Le rappeur nettoie son historique.', 'Trois artistes revendiquent le même « ouais » en fond sonore. Procès au printemps.'
];
const NEWSM = {0: 'Les bonnes résolutions des labels : « répondre aux mails ». Rendez-vous en février.', 1: 'La Nuit des Platines approche : les smokings se louent à l’heure.', 5: 'Fête de la musique : la France chante juste pendant une soirée, faux le reste du temps.', 6: 'Festivals d’été : la boue est annoncée en tête d’affiche.', 9: 'La rentrée du rap : 40 albums en trois semaines, 40 « meilleurs albums de l’année ».', 11: 'Les bilans de fin d’année tombent : ton voisin a écouté 9 000 minutes de pluie.'};
