"use strict";

// Le serveur décide de la fenêtre et du score. Aucun timestamp client n'est cru.
// Une correction fixe de 2 s suit chaque fenêtre de 6 s.
const ANSWER_MS = 6000, ROUND_MS = 8000, ROUNDS = 6;
const TYPES = ["QCM", "Vrai ou faux", "Indices mystère", "Chronologie / ordre", "Intrus", "Associations"];
const THEMES = ["Musique & rap", "Cinéma", "Arts", "Histoire", "Monde", "Sciences", "Sport", "Nature", "Jeux vidéo"];

// 9 thèmes × 4 formats spécialisés. Chaque ligne : question | juste | distracteurs.
// Les questions QCM et V/F réutilisent la banque historique, dont le rap underground.
const SPECIAL = [
  [
    ["Deux indices : IAM · Marseille. Quel membre du groupe ?|Akhenaton|Booba|Orelsan|Nekfeu",
     "Deux indices : 2Fingz · Adios Bahamas. Qui ?|Népal|Lomepal|Damso|Dinos"],
    ["Lequel de ces albums de rap français est sorti le plus tôt ?|L'École du micro d'argent|Ouest Side|Dans la légende|Cyborg",
     "Lequel de ces albums américains est sorti le plus tôt ?|Illmatic|The Marshall Mathers LP|Graduation|To Pimp a Butterfly"],
    ["Trois membres du groupe IAM. Quel est l'intrus ?|Booba|Akhenaton|Shurik’n|Kheops",
     "Trois duos ou groupes de rap français. Quel est l'artiste solo ?|Alpha Wann|PNL|IAM|Suprême NTM"],
    ["Quelle association artiste — projet est exacte ?|Alpha Wann — Une main lave l'autre|Népal — Cyborg|Laylow — Ouest Side|Booba — L'École du micro d'argent",
     "Quelle association artiste — projet est exacte ?|Népal — Adios Bahamas|PNL — Lithopédion|Orelsan — Dans la légende|Lomepal — Ipséité"]
  ],
  [
    ["Deux indices : Gotham · Joker. Quel héros ?|Batman|Superman|Spider-Man|Iron Man",
     "Deux indices : toupie · rêves imbriqués. Quel film ?|Inception|Interstellar|Tenet|Dunkerque"],
    ["Quel film est sorti le plus tôt ?|Le Parrain|Pulp Fiction|Matrix|Inception",
     "Quel film est sorti le plus récemment ?|Parasite|La Haine|Amélie Poulain|Intouchables"],
    ["Trois films réalisés par Christopher Nolan. Quel est l'intrus ?|Pulp Fiction|Inception|Interstellar|Dunkerque",
     "Trois films d'animation du Studio Ghibli. Quel est l'intrus ?|Toy Story|Mon voisin Totoro|Le Voyage de Chihiro|Princesse Mononoké"],
    ["Quelle association film — réalisateur est exacte ?|La Haine — Mathieu Kassovitz|Parasite — Martin Scorsese|Inception — Quentin Tarantino|Le Parrain — Steven Spielberg",
     "Quelle association film — réalisateur est exacte ?|Pulp Fiction — Quentin Tarantino|Jaws — Christopher Nolan|Matrix — Wes Anderson|Taxi Driver — David Fincher"]
  ],
  [
    ["Deux indices : montres molles · surréalisme. Quel peintre ?|Salvador Dalí|Claude Monet|Pablo Picasso|Edgar Degas",
     "Deux indices : Nymphéas · Giverny. Quel peintre ?|Claude Monet|Vincent van Gogh|Auguste Rodin|Paul Cézanne"],
    ["Quelle œuvre est la plus ancienne ?|La Joconde|Guernica|Le Cri|Les Demoiselles d'Avignon",
     "Quel mouvement artistique apparaît le plus tard ?|Pop art|Renaissance|Baroque|Impressionnisme"],
    ["Trois peintres. Quel est l'intrus, principalement sculpteur ?|Auguste Rodin|Claude Monet|Edgar Degas|Paul Cézanne",
     "Trois instruments à cordes. Quel est l'intrus ?|Trompette|Violon|Alto|Violoncelle"],
    ["Quelle association œuvre — artiste est exacte ?|Guernica — Picasso|Le Cri — Monet|La Joconde — Dalí|Le Penseur — Munch",
     "Quelle association auteur — roman est exacte ?|Émile Zola — Germinal|Victor Hugo — L'Étranger|Albert Camus — Les Misérables|Gustave Flaubert — Le Père Goriot"]
  ],
  [
    ["Deux indices : 1789 · forteresse parisienne. Quel événement ?|Prise de la Bastille|Chute du mur de Berlin|Bataille de Waterloo|Traité de Versailles",
     "Deux indices : hiéroglyphes · pierre de Rosette. Qui ?|Champollion|Pasteur|Darwin|Gutenberg"],
    ["Quel événement est le plus ancien ?|Prise de la Bastille|Bataille de Waterloo|Premiers pas sur la Lune|Chute du mur de Berlin",
     "Quel événement est le plus récent ?|Passage à l'euro fiduciaire|Chute du mur de Berlin|Traité de Rome|Premiers pas sur la Lune"],
    ["Trois souverains français. Quel est l'intrus ?|Auguste|Louis XIV|François Ier|Henri IV",
     "Trois civilisations précolombiennes des Amériques. Quel est l'intrus ?|Romains|Aztèques|Mayas|Incas"],
    ["Quelle association événement — année est exacte ?|Chute du mur de Berlin — 1989|Prise de la Bastille — 1815|Waterloo — 1919|Apollo 11 — 1957",
     "Quelle association personnage — domaine est exacte ?|Louis Pasteur — microbiologie|Galilée — peinture|Gutenberg — cinéma|Champollion — astronautique"]
  ],
  [
    ["Deux indices : Colisée · Tibre. Quelle ville ?|Rome|Athènes|Madrid|Lisbonne",
     "Deux indices : fjords · Oslo. Quel pays ?|Norvège|Finlande|Danemark|Islande"],
    ["Laquelle de ces villes est la plus au nord ?|Stockholm|Rome|Madrid|Athènes",
     "Quel fleuve est le plus long parmi ces choix ?|Nil|Seine|Tamise|Tibre"],
    ["Trois capitales européennes. Quelle est l'intruse ?|Tokyo|Madrid|Rome|Lisbonne",
     "Trois pays sans accès à la mer. Quel est l'intrus ?|Portugal|Suisse|Autriche|Luxembourg"],
    ["Quelle association pays — capitale est exacte ?|Canada — Ottawa|Australie — Sydney|Brésil — Rio de Janeiro|Turquie — Istanbul",
     "Quelle association pays — capitale est exacte ?|Japon — Tokyo|Italie — Madrid|Allemagne — Vienne|Espagne — Lisbonne"]
  ],
  [
    ["Deux indices : Au · métal précieux. Quel élément ?|Or|Argent|Cuivre|Fer",
     "Deux indices : anneaux · sixième planète. Quel astre ?|Saturne|Mars|Neptune|Vénus"],
    ["Quelle unité compte le plus d'octets ?|Gigaoctet|Mégaoctet|Kilooctet|Octet",
     "Quelle planète est la plus proche du Soleil ?|Mercure|Vénus|Terre|Mars"],
    ["Trois éléments métalliques. Quel est l'intrus ?|Hélium|Or|Cuivre|Fer",
     "Trois planètes telluriques. Quel est l'intrus ?|Jupiter|Mars|Vénus|Mercure"],
    ["Quelle association élément — symbole est exacte ?|Fer — Fe|Argent — Au|Sodium — S|Oxygène — Ox",
     "Quelle association unité — grandeur est exacte ?|Watt — puissance|Mètre — masse|Seconde — température|Kelvin — distance"]
  ],
  [
    ["Deux indices : panier · parquet. Quel sport ?|Basket-ball|Handball|Football|Tennis",
     "Deux indices : Tour de France · maillot jaune. Quel sport ?|Cyclisme|Rugby|Natation|Escrime"],
    ["Quelle édition des JO d'été est la plus ancienne ?|Athènes 1896|Paris 1924|Barcelone 1992|Londres 2012",
     "Quelle distance est la plus longue ?|Marathon|Demi-marathon|10 000 m|1 500 m"],
    ["Trois sports de raquette. Quel est l'intrus ?|Rugby|Tennis|Badminton|Squash",
     "Trois disciplines sur glace. Quelle est l'intruse ?|Judo|Curling|Hockey sur glace|Patinage artistique"],
    ["Quelle association sport — équipement est exacte ?|Escrime — fleuret|Golf — palet|Tennis — ballon ovale|Rugby — raquette",
     "Quelle association compétition — sport est exacte ?|Roland-Garros — tennis|Tour de France — natation|Super Bowl — rugby à XV|Wimbledon — football"]
  ],
  [
    ["Deux indices : huit bras · encre. Quel animal ?|Poulpe|Orque|Lamantin|Raie",
     "Deux indices : œufs · bec. Quel mammifère ?|Ornithorynque|Loutre|Dauphin|Tigre"],
    ["Quel stade de la grenouille arrive en premier ?|Œuf|Têtard|Jeune grenouille|Grenouille adulte",
     "Quel animal compte le plus de pattes à l'âge adulte ?|Araignée|Fourmi|Chat|Autruche"],
    ["Trois mammifères. Quel est l'intrus ?|Requin|Dauphin|Orque|Baleine bleue",
     "Trois insectes adultes. Quel est l'intrus ?|Araignée|Fourmi|Abeille|Libellule"],
    ["Quelle association animal — groupe est exacte ?|Dauphin — mammifère|Requin — reptile|Grenouille — oiseau|Poulpe — poisson",
     "Quelle association arbre — fruit est exacte ?|Chêne — gland|Pommier — poire|Cerisier — noix|Olivier — pomme"]
  ]
];

SPECIAL.push([
 ["Deux indices • science orange et bleue, gâteau promis. Quel jeu ?|Portal|Doom|Quake|Halo","Deux indices • avion de combat, tonneau, pilote renard. Quelle saga ?|Star Fox|F-Zero|Metroid|Pikmin","Deux indices • une épée de légende et Hyrule. Quelle saga ?|The Legend of Zelda|Dragon Quest|Fire Emblem|Final Fantasy","Deux indices • Anneaux dorés et hérisson bleu. Quel héros ?|Sonic|Crash|Spyro|Rayman"],
 ["Quelle console est sortie la première ?|Game Boy|GameCube|Wii|Nintendo DS","Quel jeu est sorti le plus récemment ?|Elden Ring|Bloodborne|Dark Souls|Sekiro","Quel titre est apparu en premier en arcade ?|Pong|Pac-Man|Street Fighter II|Donkey Kong","Quelle console est arrivée la dernière ?|PlayStation 5|Xbox 360|PlayStation 4|Wii U"],
 ["Trois jeux de tir tactique ou compétitif. Quel intrus se joue avec des voitures ?|Rocket League|Counter-Strike|Valorant|Rainbow Six Siege","Trois évolutions d’Évoli. Quel est l’intrus ?|Rondoudou|Aquali|Voltali|Pyroli","Trois consoles de Sega. Trouve l’intrus.|GameCube|Dreamcast|Saturn|Mega Drive","Trois champions de League of Legends. Trouve l’intrus.|Tracer|Jinx|Teemo|Ahri"],
 ["Quel duo jeu et personnage est correct ?|God of War — Kratos|Uncharted — Lara Croft|Tomb Raider — Samus|Metroid — Nathan Drake","Quel jeu est associé au bon studio ?|League of Legends — Riot Games|Valorant — Valve|Half-Life — Blizzard|Overwatch — Nintendo","Quelle association jeu et lieu est correcte ?|Cyberpunk 2077 — Night City|BioShock — Los Santos|GTA V — Rapture|Elden Ring — Midgar","Quelle association est exacte ?|Sonic — Tails|Mario — Cortana|Halo — Luigi|Pokémon — Yoshi"]
]);
SPECIAL[0][0].push("Deux indices • Poker Face et Bad Romance. Quelle artiste ?|Lady Gaga|Beyoncé|Dua Lipa|Ariana Grande","Deux indices • casques et French Touch. Quel duo a sorti Discovery ?|Daft Punk|Air|Justice|Cassius");
SPECIAL[0][1].push("Quel tube est sorti le premier ?|Billie Jean|Wonderwall|Bad Romance|Blinding Lights","Quel disque est le plus récent ?|Random Access Memories|Thriller|Nevermind|Abbey Road");
SPECIAL[0][2].push("Trois membres des Beatles et un intrus. Lequel ?|Mick Jagger|John Lennon|George Harrison|Paul McCartney","Trois groupes britanniques. Quel groupe est américain ?|Nirvana|Oasis|Blur|Radiohead");
SPECIAL[0][3].push("Quel duo chanson et interprète est correct ?|La Bohème — Charles Aznavour|Résiste — Dalida|Formidable — Brel|La Grenade — Angèle","Quel groupe est associé au bon chanteur ?|Queen — Freddie Mercury|Nirvana — Bono|U2 — Kurt Cobain|Oasis — Sting");
function build(s, r, {deck, underground, mix, question12}) {
  const types = mix(TYPES.map((_, i) => i));
  const categories = mix(THEMES.map((_, i) => i));
  // Un duel thématique conserve son thème ; le mix couvre six thèmes distincts.
  // Une manche rap spécialisée utilise aussi les références de la scène FR.
  return types.map((type, i) => {
    const category = r.category >= 0 ? r.category : categories[i];
    let bank = type < 2
      ? (category === 0 && underground?.length && type===1 && r.category===0
          ? underground : deck[category])
      : SPECIAL[category][type - 2];
    // Écarte les options répétées et questions incomplètes de la banque historique.
    bank = bank.filter(line => {
      const [prompt, right, ...bad] = line.split("|");
      return prompt && right && new Set(bad.filter(v => v && v !== right)).size >= 3;
    });
    const [prompt, right, ...bad] = question12(s, bank).split("|");
    const wrong = mix([...new Set(bad.filter(v => v && v !== right))]).slice(0, 3);
    const meta = { type: TYPES[type], theme: THEMES[category] };
    if (type === 1) {
      const proposed = Math.random() < .5 ? right : wrong[0];
      return {...meta, prompt: prompt + " → " + proposed, opts: ["Vrai", "Faux"],
        right: proposed === right ? "Vrai" : "Faux", solution: right};
    }
    return {...meta, prompt, opts: mix([right, ...wrong]), right, solution: right};
  });
}
function speedBonus(ms) {
  return ms < 2000 ? 30 : ms < 4000 ? 20 : 10;
}
function submit(L, j, index, answer, elapsedMs) {
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0 || elapsedMs >= ROUND_MS * ROUNDS) return false;
  const i = Math.floor(elapsedMs / ROUND_MS), q = L.q[i], age = elapsedMs % ROUND_MS;
  if (!q || index !== i || age >= ANSWER_MS ||
      !Number.isInteger(answer) || answer < 0 || answer >= q.opts.length ||
      !L.ps[j] || L.answers[j][i] !== undefined) return false;
  const correct = q.opts[answer] === q.right;
  const bonus = correct ? speedBonus(age) : 0;
  const points = correct ? 100 + bonus : 0;
  L.answers[j][i] = { answer, bonus, points };
  L.ps[j].flag = i;
  L.ps[j].points += points;
  return true;
}
function bot(L, j, t, rate) {
  const ms = Math.round(t * 1000), i = Math.floor(ms / ROUND_MS), age = ms % ROUND_MS;
  const q = L.q[i];
  if (!q || L.answers[j][i] !== undefined || age < 4800 - 3600 * rate || age >= ANSWER_MS) return;
  const right = q.opts.indexOf(q.right);
  submit(L, j, i, Math.random() < rate ? right : (right + 1) % q.opts.length, ms);
}
function publicState(L, elapsedMs) {
  const ms = Math.max(0, elapsedMs), i = Math.min(ROUNDS - 1, Math.floor(ms / ROUND_MS));
  const q = L.q[i], age = ms - i * ROUND_MS, started = elapsedMs >= 0;
  const revealed = started && age >= ANSWER_MS;
  return {
    // Whitelist, not a shallow clone: no flags, answers, or per-player timing.
    ps: L.ps.map(({id, team, points}, j) => ({
      id, team, points: points - (!revealed ? L.answers[j][i]?.points || 0 : 0)
    })),
    quiz: {
      i, type: started ? q.type : "", theme: started ? q.theme : "",
      prompt: started ? q.prompt : "", opts: started ? q.opts : [],
      left: Math.max(0, (ANSWER_MS - age) / 1000), duration: ANSWER_MS / 1000,
      won: revealed, correct: revealed ? q.opts.indexOf(q.right) : null,
      solution: revealed ? q.solution : null,
    }
  };
}
function forSeat(data, L, seat) {
  if (!data.quiz) return data;
  const j = L.ps.findIndex(p => p.id === seat);
  const own = L.answers[j]?.[data.quiz.i];
  const revealed = data.quiz.correct !== null;
  return {...data, quiz: {...data.quiz, mine: own?.answer ?? null,
    bonus: revealed ? own?.bonus ?? 0 : null,
    earned: revealed ? own?.points ?? 0 : null}};
}
module.exports = { ANSWER_MS, ROUND_MS, ROUNDS, TYPES, THEMES, build, speedBonus, submit, bot, publicState, forSeat };
