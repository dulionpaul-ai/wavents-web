// Jeu de Noël en famille : salle de jeu partagée (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/jeu-de-noel/ ; elle se connecte ici en WebSocket.
// L'animateur se signale avec la clé HOST_KEY (secret du Worker).

// « Qui de nous… ? » : on vote pour quelqu'un.
const WHO = [
  "a déjà fait semblant d'aimer un cadeau ?",
  "a déjà fouillé dans le téléphone de quelqu'un ?",
  "a la recherche Google la plus honteuse ?",
  "a le plus de photos gênantes dans son téléphone ?",
  "a déjà envoyé un message à la mauvaise personne ?",
  "a déjà fait semblant d'être malade pour éviter un repas de famille ?",
  "a déjà stalké son ex sur les réseaux ?",
  "a déjà menti sur son âge ?",
  "a déjà fait pipi dans la piscine ?",
  "a déjà mangé un truc tombé par terre… devant tout le monde ?",
  "ronfle le plus fort ?",
  "se croit le plus drôle… sans l'être ?",
  "a déjà chanté à fond sous la douche en se croyant seul ?",
  "a déjà ri à un enterrement ?",
  "garde ses chaussettes pour dormir ?",
  "passe le plus de temps devant le miroir ?",
  "finira à la télé pour une raison honteuse ?",
  "a déjà été mis dehors d'une soirée ?",
  "est le plus radin ?",
  "pourrait se marier à Las Vegas sur un coup de tête ?",
  "a déjà offert un cadeau qu'on lui avait offert ?",
  "triche le plus aux jeux de société ?",
  "est le plus mauvais perdant ?",
  "a déjà dit « je t'aime » beaucoup trop tôt ?",
  "a déjà pleuré devant un dessin animé ?",
  "s'endormira le premier sur le canapé ?",
  "a déjà goûté le plat en cachette avant de le servir ?",
  "danse le plus mal ?",
  "garderait un secret le moins longtemps ?",
  "a déjà oublié l'anniversaire de son amoureux ou son amoureuse ?",
  "a déjà été pris la main dans le sac en train de mentir ?",
  "fait le plus de bruit en mangeant ?",
  "a déjà fait une sieste au travail ?",
  "ferait la pire star de télé-réalité ?",
  "survivrait le moins longtemps dans un film d'horreur ?",
  "a les pires goûts musicaux ?",
  "parle le plus fort à table ?",
  "a déjà eu un fou rire à un moment très mal choisi ?",
  "a l'historique Internet qu'il vaut mieux ne jamais voir ?",
  "se fait le plus souvent recaler par ses crushs ?",
];
const WHO_OSE = [
  "a eu le plus de plans d'un soir ?",
  "a déjà embrassé quelqu'un sans connaître son prénom ?",
  "a déjà été surpris en pleine action ?",
  "a le plus d'ex ?",
  "a déjà envoyé une photo coquine ?",
  "a déjà fait l'amour dans un lieu public ?",
  "a le plus de matchs sur les applis de rencontre ?",
  "ment le plus sur son nombre de conquêtes ?",
  "s'est déjà réveillé sans savoir où il était ?",
  "a déjà vomi en soirée ?",
  "a déjà eu le rencard le plus catastrophique ?",
  "a déjà dragué quelqu'un de déjà pris ?",
  "a la vie amoureuse la plus mouvementée ?",
  "a déjà fini une soirée dans un endroit improbable ?",
];
// « Sur la sellette » : une question sur une personne ({X}), qui répond en secret ; les autres devinent.
const SEL = [
  ["Combien de fois {X} a raté son permis ?", ["Jamais", "1 fois", "2 fois", "3 fois ou plus"]],
  ["Combien de temps {X} passe sur son téléphone par jour ?", ["Moins d'1 h", "1 à 3 h", "3 à 5 h", "Plus de 5 h"]],
  ["À quel âge {X} a eu son premier bisou ?", ["Avant 12 ans", "12 à 14 ans", "15 à 17 ans", "18 ans ou plus"]],
  ["{X} a déjà menti à quelqu'un de cette table aujourd'hui ?", ["Oui", "Non"]],
  ["Combien de messages non lus {X} a dans son téléphone ?", ["Moins de 10", "10 à 100", "100 à 1 000", "Plus de 1 000"]],
  ["{X} a déjà fouillé dans le téléphone de quelqu'un ?", ["Oui", "Non"]],
  ["Combien de fois {X} a été renvoyé de cours ?", ["Jamais", "1 fois", "2 à 5 fois", "Plus de 5 fois"]],
  ["{X} a déjà pleuré devant un dessin animé ?", ["Oui", "Non"]],
  ["Combien d'amendes {X} a déjà eues ?", ["Aucune", "1", "2 à 5", "Plus de 5"]],
  ["{X} a déjà fait semblant d'aimer un cadeau reçu ce soir ?", ["Oui", "Non"]],
  ["{X} a déjà eu un crush sur un prof ?", ["Oui", "Non"]],
  ["Combien de fois {X} s'est fait larguer ?", ["Jamais", "1 fois", "2 à 3 fois", "4 fois ou plus"]],
  ["{X} a déjà stalké un ex sur les réseaux ?", ["Oui", "Non"]],
  ["À quelle heure {X} s'est couché le plus tard de sa vie ?", ["Avant 2 h", "2 h à 4 h", "4 h à 6 h", "Pas couché du tout"]],
  ["{X} a déjà fait une nuit blanche pour une série ?", ["Oui", "Non"]],
  ["{X} a déjà fait pipi ailleurs que dans des toilettes en ville ?", ["Oui", "Non"]],
];
const SEL_OSE = [
  ["Combien de plans d'un soir {X} a eu ?", ["0", "1 à 3", "4 à 10", "Plus de 10"]],
  ["Combien d'ex {X} a eu ?", ["0 ou 1", "2 à 4", "5 à 9", "10 ou plus"]],
  ["{X} a déjà envoyé une photo coquine ?", ["Oui", "Non"]],
  ["{X} a déjà utilisé une appli de rencontre ?", ["Oui", "Non"]],
  ["{X} a déjà fait l'amour dans un lieu public ?", ["Oui", "Non"]],
  ["À quel âge {X} a perdu sa virginité ?", ["Avant 16 ans", "16 à 18 ans", "19 à 21 ans", "Après 21 ans"]],
  ["{X} a déjà eu un rencard catastrophique ?", ["Oui", "Non"]],
  ["{X} a déjà embrassé quelqu'un dont il ne connaissait pas le prénom ?", ["Oui", "Non"]],
  ["Combien de personnes {X} a embrassées en une seule soirée, au maximum ?", ["1", "2", "3 à 5", "Plus de 5"]],
];

// [question, choix, index de la bonne réponse]
const QUIZ = [
  ["Combien de rennes tirent le traîneau du Père Noël dans le poème classique, sans compter Rudolph ?", ["6", "8", "10", "12"], 1],
  ["Qui a créé la chanson « Petit Papa Noël » en 1946 ?", ["Charles Aznavour", "Tino Rossi", "Édith Piaf", "Yves Montand"], 1],
  ["En quelle année est sorti le film « Le Père Noël est une ordure » ?", ["1975", "1982", "1990", "1996"], 1],
  ["Les treize desserts de Noël sont une tradition de quelle région ?", ["Bretagne", "Alsace", "Provence", "Normandie"], 2],
  ["Quel saint fête-t-on le 6 décembre ?", ["Saint Martin", "Saint Nicolas", "Saint Étienne", "Saint Sylvestre"], 1],
  ["Qui accompagne Saint Nicolas dans la tradition de l'Est de la France ?", ["Le Père Fouettard", "Le Marchand de sable", "Le Croque-mitaine", "Le Père Lustucru"], 0],
  ["Sous quelle plante est-on censé s'embrasser ?", ["Le houx", "Le lierre", "Le gui", "Le sapin"], 2],
  ["Vrai ou faux : Coca-Cola a inventé le costume rouge du Père Noël.", ["Vrai", "Faux"], 1],
  ["De quelle couleur est le Grinch ?", ["Bleu", "Rouge", "Vert", "Violet"], 2],
  ["Dans « La Reine des neiges », comment s'appelle le bonhomme de neige ?", ["Olaf", "Sven", "Kristoff", "Hans"], 0],
  ["Les santons sont des figurines de quelle région ?", ["Provence", "Savoie", "Corse", "Bourgogne"], 0],
  ["« Douce nuit » a été chantée pour la première fois dans quel pays ?", ["Allemagne", "Autriche", "Suisse", "Angleterre"], 1],
  ["Quel jour mange-t-on traditionnellement la galette des rois ?", ["Le 25 décembre", "Le 31 décembre", "Le 6 janvier", "Le 2 février"], 2],
  ["Lequel de ces prénoms n'est PAS celui d'un Roi mage ?", ["Gaspard", "Melchior", "Balthazar", "Barnabé"], 3],
  ["Qui a composé le ballet « Casse-Noisette » ?", ["Mozart", "Tchaïkovski", "Vivaldi", "Ravel"], 1],
  ["Dans « Maman, j'ai raté l'avion ! », comment s'appelle le garçon oublié ?", ["Kevin", "Brandon", "Tommy", "Billy"], 0],
  ["Dans « Maman, j'ai raté l'avion ! », dans quelle ville part le reste de la famille ?", ["Londres", "Rome", "Paris", "New York"], 2],
  ["Selon la tradition finlandaise, où habite le Père Noël ?", ["En Laponie", "Au Groenland", "En Alaska", "En Sibérie"], 0],
  ["Combien de cases compte un calendrier de l'Avent classique ?", ["12", "24", "25", "31"], 1],
  ["Quelle est la capitale de l'Australie ?", ["Sydney", "Melbourne", "Canberra", "Perth"], 2],
  ["Combien de pattes a une araignée ?", ["6", "8", "10", "12"], 1],
  ["Quelle est la planète la plus proche du Soleil ?", ["Vénus", "Mars", "Mercure", "Jupiter"], 2],
  ["Quel est le plus grand océan du monde ?", ["Atlantique", "Indien", "Arctique", "Pacifique"], 3],
  ["Qui a peint « La Joconde » ?", ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Picasso"], 1],
  ["Combien de côtés a un hexagone ?", ["5", "6", "7", "8"], 1],
  ["Quel est l'animal terrestre le plus rapide ?", ["Le lion", "Le guépard", "L'antilope", "Le lévrier"], 1],
  ["En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?", ["1961", "1965", "1969", "1975"], 2],
  ["Quelle langue parle-t-on au Brésil ?", ["Espagnol", "Portugais", "Brésilien", "Italien"], 1],
  ["Combien y a-t-il de minutes dans une journée ?", ["1 240", "1 440", "1 600", "3 600"], 1],
  ["Quel est le plus long fleuve de France ?", ["La Seine", "Le Rhône", "La Loire", "La Garonne"], 2],
  ["Quel est le plus haut sommet des Alpes ?", ["Le Cervin", "Le mont Blanc", "La Meije", "Le mont Rose"], 1],
  ["Combien d'étoiles y a-t-il sur le drapeau européen ?", ["10", "12", "15", "27"], 1],
  ["Qui a écrit « Les Misérables » ?", ["Émile Zola", "Victor Hugo", "Alexandre Dumas", "Balzac"], 1],
  ["Quelle est la capitale du Canada ?", ["Toronto", "Montréal", "Vancouver", "Ottawa"], 3],
  ["Combien d'os compte le squelette d'un adulte ?", ["106", "206", "306", "406"], 1],
  ["Quel instrument a 88 touches ?", ["L'orgue de barbarie", "L'accordéon", "Le piano", "Le xylophone"], 2],
  ["Dans « Le Roi lion », quel animal est Pumbaa ?", ["Un suricate", "Un phacochère", "Un hippopotame", "Un babouin"], 1],
  ["Dans quel pays se trouve Venise ?", ["Espagne", "Grèce", "Italie", "Croatie"], 2],
  ["Quel est le symbole chimique de l'or ?", ["Or", "Ag", "Au", "Go"], 2],
  ["Dans quel pays se trouve le mont Fuji ?", ["Chine", "Japon", "Corée du Sud", "Népal"], 1],
  ["Combien font 7 × 8 ?", ["48", "54", "56", "64"], 2],
  ["Quelle ville est surnommée « la Ville rose » ?", ["Toulouse", "Marseille", "Bordeaux", "Nice"], 0],
  ["Combien y a-t-il de cases sur un échiquier ?", ["36", "49", "64", "100"], 2],
  ["Quel est le plus grand désert chaud du monde ?", ["Gobi", "Kalahari", "Sahara", "Atacama"], 2],
  ["Qui a chanté « La Bohème » ?", ["Jacques Brel", "Charles Aznavour", "Georges Brassens", "Johnny Hallyday"], 1],
  ["Combien de départements compte la France métropolitaine ?", ["86", "92", "96", "101"], 2],
  ["Avec quel fruit fait-on le cidre ?", ["La poire", "La pomme", "Le raisin", "La prune"], 1],
  ["Quel animal pond les plus gros œufs ?", ["L'autruche", "L'aigle", "Le crocodile", "La poule"], 0],
  ["Quelle couleur obtient-on en mélangeant du bleu et du jaune ?", ["Violet", "Orange", "Vert", "Marron"], 2],
  ["Combien de joueurs une équipe de football a-t-elle sur le terrain ?", ["9", "10", "11", "12"], 2],
  ["Quelle est la capitale de l'Espagne ?", ["Barcelone", "Madrid", "Séville", "Valence"], 1],
  ["Quel gaz les plantes absorbent-elles pour faire leur photosynthèse ?", ["L'oxygène", "L'azote", "Le dioxyde de carbone", "L'hélium"], 2],
];

// Blind test : extrait Deezer de 30 s joué sur le téléphone de l'animateur. [titre, artiste, id Deezer]
const MUSIC = [
  ["All I Want for Christmas Is You", "Mariah Carey", 62710442],
  ["Last Christmas", "Wham!", 1036586],
  ["Petit Papa Noël", "Tino Rossi", 3104809],
  ["Jingle Bell Rock", "Bobby Helms", 24136701],
  ["Let It Snow!", "Dean Martin", 4304510],
  ["Feliz Navidad", "José Feliciano", 991049],
  ["Rockin' Around the Christmas Tree", "Brenda Lee", 593706102],
  ["Santa Tell Me", "Ariana Grande", 90728983],
  ["Libérée, délivrée", "La Reine des neiges", 72427143],
  ["Hakuna Matata", "Le Roi lion", 24307621],
  ["Je te promets", "Johnny Hallyday", 2308590],
  ["Les Champs-Élysées", "Joe Dassin", 561685],
  ["Alexandrie Alexandra", "Claude François", 793796],
  ["La Bohème", "Charles Aznavour", 3413187],
  ["Comme d'habitude", "Claude François", 1090312],
  ["Les Lacs du Connemara", "Michel Sardou", 882920],
  ["Femme like U", "K-Maro", 2165492407],
  ["Tous les mêmes", "Stromae", 1910408597],
  ["Alors on danse", "Stromae", 6297555],
  ["Je veux", "Zaz", 17199784],
  ["Dernière danse", "Indila", 74427067],
  ["Djadja", "Aya Nakamura", 576851222],
  ["Balance ton quoi", "Angèle", 546875572],
  ["Tout oublier", "Angèle", 546875592],
  ["Papaoutai", "Stromae", 67234288],
  ["Mistral gagnant", "Renaud", 5151905],
  ["L'Aventurier", "Indochine", 1132150],
  ["Ella, elle l'a", "France Gall", 46251471],
  ["Résiste", "France Gall", 46307001],
  ["Les Démons de minuit", "Images", 4108057],
  ["Joe le taxi", "Vanessa Paradis", 2202840],
  ["Billie Jean", "Michael Jackson", 4603408],
  ["Dancing Queen", "ABBA", 884025],
  ["Bohemian Rhapsody", "Queen", 4091937401],
  ["I Will Survive", "Gloria Gaynor", 975366],
  ["Africa", "Toto", 1079668],
  ["Happy", "Pharrell Williams", 701326562],
  ["Shape of You", "Ed Sheeran", 139470659],
  ["Uptown Funk", "Mark Ronson et Bruno Mars", 92734438],
  ["Despacito", "Luis Fonsi", 623698142],
  ["Gangnam Style", "PSY", 60726278],
  ["Macarena", "Los del Río", 990761],
  ["Laisse tomber les filles", "France Gall", 110873534],
  ["La Danse des canards", "J.J. Lionel", 254954],
  ["Le Lion est mort ce soir", "Pow Wow", 2149986],
  ["Tomber la chemise", "Zebda", 2277531],
  ["Je l'aime à mourir", "Francis Cabrel", 72064735],
  ["Pour que tu m'aimes encore", "Céline Dion", 13163980],
  ["Flowers", "Miley Cyrus", 2105158337],
  ["Blinding Lights", "The Weeknd", 908604612],
];

const DRAW = ["Sapin", "Bonhomme de neige", "Cadeau", "Étoile", "Chaussette", "Renne", "Traîneau", "Cheminée", "Bougie", "Cloche", "Ange", "Flocon", "Sucre d'orge", "Bonnet", "Écharpe", "Igloo", "Pingouin", "Ours", "Lune", "Maison", "Voiture", "Avion", "Bateau", "Vélo", "Chat", "Chien", "Poisson", "Escargot", "Papillon", "Araignée", "Soleil", "Parapluie", "Lunettes", "Guitare", "Ballon", "Glace", "Gâteau", "Pizza", "Banane", "Pomme", "Champignon", "Fleur", "Montagne", "Château", "Fusée", "Robot", "Fantôme", "Dinosaure", "Girafe", "Éléphant", "Serpent", "Couronne", "Horloge", "Téléphone", "Clé", "Livre", "Ciseaux", "Tasse", "Chapeau", "Nuage", "Arc-en-ciel", "Train", "Tortue", "Cœur", "Lapin", "Hibou", "Souris", "Bûche", "Père Noël", "Feu d'artifice"];

const PER = { who: 6, quiz: 8, music: 6, draw: 3 };
const DUR = { who: 30000, sel: 35000, quiz: 20000, music: 30000, draw: 75000 };
const RES = { who: 12000, quiz: 8000, music: 9000, draw: 9000 };
const INTRO = 4000; // annonce de la manche
const PREP = 120000; // blind test : délai max avant que l'animateur lance l'extrait
const GAMES = ["who", "quiz", "music", "draw"];
const COLORS = 8;

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/œ/g, "oe")
  .replace(/^(le|la|les|l|un|une|des|du|de)\b\s*/, "").replace(/[^a-z0-9]/g, "");
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const rid = () => crypto.randomUUID().slice(0, 8);

export class Soiree {
  constructor(state, env) {
    this.state = state; this.env = env; this.socks = new Map(); this.timer = null; this.strokes = [];
    state.blockConcurrencyWhile(async () => {
      const g = (await state.storage.get("g")) || {};
      this.g = Object.assign({ players: {}, round: null, podium: false, used: {}, drawn: [], last: null, ose: false, targets: [] }, g);
      this.g.round = null; // une manche interrompue (redémarrage) repart de l'accueil
    });
  }

  async fetch(req) {
    if (req.headers.get("Upgrade") != "websocket") return new Response("WebSocket attendu", { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const s = { ws: server, pid: null, anim: false };
    this.socks.set(server, s);
    server.addEventListener("message", (e) => { try { this.onMsg(s, JSON.parse(e.data)); } catch (err) { } });
    const bye = () => { this.socks.delete(server); this.checkDone(); this.push(); };
    server.addEventListener("close", bye); server.addEventListener("error", bye);
    return new Response(null, { status: 101, webSocket: client });
  }

  save() { this.state.storage.put("g", this.g); }
  online() { const o = new Set(); for (const s of this.socks.values()) if (s.pid && this.g.players[s.pid]) o.add(s.pid); return o; }
  send(s, m) { try { s.ws.send(JSON.stringify(m)); } catch (e) { } }
  pick(kind, n, len) {
    const used = this.g.used[kind] || (this.g.used[kind] = []);
    let free = [...Array(len).keys()].filter((i) => !used.includes(i));
    if (free.length < n) { this.g.used[kind] = []; free = [...Array(len).keys()]; }
    const out = shuffle(free).slice(0, n); this.g.used[kind].push(...out); return out;
  }

  onMsg(s, m) {
    const g = this.g;
    if (m.t == "hello") {
      if (m.key && this.env.HOST_KEY && m.key === this.env.HOST_KEY) s.anim = true;
      let pid = m.pid && g.players[m.pid] ? m.pid : null;
      const name = String(m.name || "").trim().replace(/\s+/g, " ").slice(0, 16);
      const col = Math.abs(parseInt(m.col)) % COLORS || 0;
      if (!pid && name) {
        pid = rid(); let n = name, k = 2;
        while (Object.values(g.players).some((p) => p.name.toLowerCase() == n.toLowerCase())) n = name + " " + k++;
        g.players[pid] = { name: n, score: 0, col, streak: 0 }; this.save();
      }
      s.pid = pid;
      this.send(s, { t: "ink-all", strokes: this.strokes });
      return this.push();
    }
    const p = s.pid && g.players[s.pid]; if (!p) return;
    const r = g.round;
    if (m.t == "col") { p.col = Math.abs(parseInt(m.col)) % COLORS || 0; this.save(); return this.push(); }
    if (m.t == "vote" && r && r.type == "who" && r.step == "q") {
      const it = r.list[r.i];
      if (it.k == "who" && g.players[m.target]) r.votes[s.pid] = m.target;
      else if (it.k == "sel") {
        const c = m.joker && s.pid == it.target ? -1 : +m.c;
        if (!(c == -1 || (c >= 0 && c < SELS(it).length))) return;
        if (s.pid == it.target) r.truth = c; else r.votes[s.pid] = c;
      } else return;
      this.checkDone(); return this.push();
    }
    if (m.t == "ans" && r && (r.type == "quiz" || r.type == "music") && r.step == "q" && !(s.pid in r.answers) && !(r.type == "music" && s.anim && !r.audio)) {
      r.answers[s.pid] = { c: +m.c, ms: Date.now() - r.start };
      this.checkDone(); return this.push();
    }
    if (m.t == "guess" && r && r.type == "draw" && r.step == "q" && s.pid != r.drawer && !(s.pid in r.found)) {
      const txt = String(m.txt || "").trim().slice(0, 40); if (!txt) return;
      const a = norm(txt), b = norm(r.word);
      if (a == b || (b.length >= 5 && lev(a, b) <= 1)) {
        const k = Object.keys(r.found).length, pts = Math.max(200, 600 - 100 * k);
        r.found[s.pid] = pts; p.score += pts;
        const d = g.players[r.drawer]; if (d && k < 6) { d.score += 100; r.drawerPts += 100; }
        r.feed.push({ n: p.name, ok: 1, pts }); this.save(); this.checkDone();
      } else {
        const hot = lev(a, b) <= 2 || (a.length > 3 && b.includes(a));
        r.feed.push({ n: p.name, txt: hot ? "" : txt, hot: hot ? 1 : 0 });
      }
      r.feed = r.feed.slice(-8); return this.push();
    }
    if ((m.t == "ink" || m.t == "clear") && r && r.type == "draw" && r.step == "q" && s.pid == r.drawer) {
      if (m.t == "clear") { this.strokes = []; return this.bcast({ t: "clear" }); }
      const st = m.s; if (!st || !Array.isArray(st.p) || st.p.length > 200) return;
      const seg = { id: String(st.id).slice(0, 12), c: String(st.c).slice(0, 9), w: Math.min(+st.w || 3, 40), p: st.p.map((q) => [+q[0] || 0, +q[1] || 0]) };
      const old = this.strokes.find((x) => x.id == seg.id);
      if (old) old.p.push(...seg.p); else this.strokes.push({ ...seg, p: seg.p.slice() });
      if (this.strokes.length > 600) this.strokes.shift();
      return this.bcast({ t: "ink", s: seg }, s);
    }
    if (!s.anim) return;
    if (m.t == "start" && (GAMES.includes(m.game) || m.game == "random")) {
      let game = m.game;
      if (game == "random") game = shuffle(GAMES.filter((x) => x != g.last && (x != "draw" || this.online().size >= 2)))[0];
      return this.startRound(game);
    }
    if (m.t == "next" && r) return this.advance();
    if (m.t == "ose") { g.ose = !!m.on; this.save(); return this.push(); }
    if (m.t == "stop") { this.clear(); g.round = null; g.podium = false; this.save(); return this.push(); }
    if (m.t == "podium") { this.clear(); g.round = null; g.podium = true; this.save(); return this.push(); }
    if (m.t == "zero") { for (const q of Object.values(g.players)) { q.score = 0; q.streak = 0; } g.podium = false; this.save(); return this.push(); }
    if (m.t == "wipe") { this.clear(); g.players = {}; g.round = null; g.podium = false; g.drawn = []; g.targets = []; this.save(); return this.push(); }
    if (m.t == "kick" && g.players[m.pid]) { delete g.players[m.pid]; this.save(); return this.push(); }
  }

  startRound(type) {
    const g = this.g; this.clear(); g.podium = false;
    const on = [...this.online()];
    let list;
    if (type == "who") {
      // 6 questions : 4 « Qui de nous » et 2 « Sur la sellette » (s'il y a au moins 3 joueurs)
      const nSel = on.length >= 3 ? 2 : 0, nWho = PER.who - nSel;
      const pool = (base, ose, kind) => {
        const n = (k) => this.pick(kind + (ose ? "-ose" : ""), k, (ose ? (kind == "who" ? WHO_OSE : SEL_OSE) : (kind == "who" ? WHO : SEL)).length).map((i) => ({ k: kind, i, ose }));
        if (!g.ose) return n(base);
        const half = Math.ceil(base / 2); return [...(ose = false, n(base - half)), ...(ose = true, n(half))];
      };
      const whos = pool(nWho, false, "who"), sels = pool(nSel, false, "sel");
      let fresh = on.filter((x) => !g.targets.includes(x)); if (fresh.length < nSel) { g.targets = []; fresh = on; }
      const tg = shuffle(fresh).slice(0, nSel); g.targets.push(...tg);
      sels.forEach((x, k) => (x.target = tg[k]));
      const w = shuffle(whos), s2 = shuffle(sels);
      list = nSel ? [w[0], w[1], s2[0], w[2], w[3], s2[1]] : w;
    }
    if (type == "quiz") list = this.pick("quiz", PER.quiz, QUIZ.length);
    if (type == "music") list = this.pick("music", PER.music, MUSIC.length);
    if (type == "draw") {
      if (on.length < 2) return;
      let fresh = on.filter((x) => !g.drawn.includes(x)); if (fresh.length < PER.draw) { g.drawn = []; fresh = on; }
      list = shuffle(fresh).slice(0, Math.min(PER.draw, fresh.length));
    }
    g.last = type;
    g.round = { type, list, i: 0, step: "intro", ends: Date.now() + INTRO };
    this.arm(INTRO); this.save(); this.push();
  }

  async beginItem() {
    const g = this.g, r = g.round;
    if (r.i >= r.list.length) { g.round = null; this.clear(); this.save(); return this.push(); }
    const kind = r.type == "who" ? r.list[r.i].k : r.type;
    r.step = "q"; r.start = Date.now(); r.ends = r.start + DUR[kind];
    if (r.type == "who") { r.votes = {}; r.truth = null; if (kind == "sel" && !g.players[r.list[r.i].target]) { r.i++; return this.beginItem(); } }
    if (r.type == "quiz") r.answers = {};
    if (r.type == "music") {
      r.answers = {}; r.audio = null;
      r.choices = shuffle([r.list[r.i], ...shuffle([...Array(MUSIC.length).keys()].filter((i) => i != r.list[r.i])).slice(0, 3)]);
      r.step = "prep"; r.ends = Date.now() + PREP; this.arm(PREP); this.save(); this.push();
      const at = r.i;
      try {
        const d = await (await fetch("https://api.deezer.com/track/" + MUSIC[r.list[r.i]][2])).json();
        if (g.round === r && r.i == at && d && d.preview) { r.audio = d.preview; this.push(); }
      } catch (e) { }
      return;
    }
    if (r.type == "draw") {
      r.drawer = r.list[r.i]; g.drawn.push(r.drawer);
      r.word = DRAW[this.pick("draw", 1, DRAW.length)[0]];
      r.found = {}; r.feed = []; r.drawerPts = 0; this.strokes = []; this.bcast({ t: "clear" });
    }
    this.arm(DUR[kind]); this.save(); this.push();
  }

  advance() {
    const g = this.g, r = g.round; if (!r) return;
    this.clear();
    if (r.step == "intro") return this.beginItem();
    if (r.step == "prep") { r.step = "q"; r.start = Date.now(); r.ends = r.start + DUR.music; this.arm(DUR.music); this.save(); return this.push(); }
    if (r.step == "q") {
      r.step = "res"; r.ends = Date.now() + RES[r.type];
      if (r.type == "quiz" || r.type == "music") {
        const ok = r.type == "quiz" ? QUIZ[r.list[r.i]][2] : r.choices.indexOf(r.list[r.i]);
        r.gains = {}; r.bonus = {};
        const on = this.online();
        for (const [pid, pl] of Object.entries(g.players)) {
          const a = r.answers[pid];
          if (a && a.c == ok) {
            pl.streak = (pl.streak || 0) + 1;
            const bonus = pl.streak >= 2 ? 100 * Math.min(pl.streak - 1, 3) : 0;
            const pts = Math.round((500 + 500 * Math.max(0, 1 - a.ms / DUR[r.type])) / 10) * 10 + bonus;
            r.gains[pid] = pts; r.bonus[pid] = bonus; pl.score += pts;
          } else if (a || on.has(pid)) pl.streak = 0;
        }
      }
      this.arm(RES[r.type]); this.save(); return this.push();
    }
    r.i++; r.step = "intro2"; return this.beginItem();
  }

  checkDone() {
    const r = this.g.round; if (!r || r.step != "q") return;
    const on = this.online();
    let need = [...on], ok;
    if (r.type == "who") {
      const it = r.list[r.i];
      if (it.k == "sel") ok = (on.has(it.target) ? r.truth != null : true) && need.filter((p) => p != it.target).every((p) => p in r.votes);
      else ok = need.every((p) => p in r.votes);
    } else if (r.type == "draw") ok = need.filter((p) => p != r.drawer).every((p) => p in r.found);
    else {
      if (r.type == "music" && !r.audio) { const an = this.animPids(); need = need.filter((p) => !an.has(p)); }
      ok = need.every((p) => p in r.answers);
    }
    if (need.length && ok) { this.clear(); this.timer = setTimeout(() => this.advance(), 1200); }
  }

  animPids() { const a = new Set(); for (const s of this.socks.values()) if (s.anim && s.pid) a.add(s.pid); return a; }
  arm(ms) { this.clear(); this.timer = setTimeout(() => this.advance(), Math.max(0, ms)); }
  clear() { if (this.timer) clearTimeout(this.timer); this.timer = null; }

  bcast(m, except) { const t = JSON.stringify(m); for (const s of this.socks.values()) if (s != except) try { s.ws.send(t); } catch (e) { } }
  push() { for (const s of this.socks.values()) this.send(s, this.view(s)); }

  view(s) {
    const g = this.g, on = this.online(), now = Date.now();
    const players = Object.entries(g.players).map(([pid, p]) => ({ pid, name: p.name, score: p.score, col: p.col || 0, streak: p.streak || 0, on: on.has(pid) }));
    const v = { t: "state", me: s.pid, anim: s.anim, ose: g.ose, players, podium: g.podium, r: null };
    const r = g.round; if (!r) return v;
    const o = { type: r.type, n: r.i + 1, of: r.list.length, step: r.step, left: Math.max(0, r.ends - now), total: on.size, round: r.round };
    if (r.step == "intro") { v.r = o; return v; }
    if (r.type == "who") {
      const it = r.list[r.i]; o.kind = it.k;
      if (it.k == "who") {
        o.q = "Qui de nous " + (it.ose ? WHO_OSE : WHO)[it.i];
        if (r.step == "q") { o.done = Object.keys(r.votes).length; o.mine = r.votes[s.pid] || null; }
        else { const c = {}; for (const t of Object.values(r.votes)) c[t] = (c[t] || 0) + 1; o.res = Object.entries(c).map(([pid, n]) => ({ pid, name: g.players[pid]?.name || "?", col: g.players[pid]?.col || 0, n })).sort((a, b) => b.n - a.n); o.votes = Object.keys(r.votes).length; }
      } else {
        const t = g.players[it.target] || { name: "?", col: 0 }, sq = (it.ose ? SEL_OSE : SEL)[it.i];
        o.target = it.target; o.tname = t.name; o.tcol = t.col || 0; o.q = sq[0].replace("{X}", t.name); o.choices = sq[1];
        o.isTarget = s.pid == it.target;
        if (r.step == "q") { o.done = Object.keys(r.votes).length + (r.truth != null ? 1 : 0); o.mine = o.isTarget ? r.truth : (r.votes[s.pid] ?? null); }
        else {
          o.truth = r.truth; o.counts = sq[1].map((_, k) => Object.values(r.votes).filter((x) => x == k).length);
          o.right = r.truth != null && r.truth >= 0 ? Object.entries(r.votes).filter(([, c]) => c == r.truth).map(([pid]) => g.players[pid]?.name).filter(Boolean) : [];
        }
      }
    }
    if (r.type == "quiz" || r.type == "music") {
      if (r.type == "quiz") { const q = QUIZ[r.list[r.i]]; o.q = q[0]; o.choices = q[1]; o.ok = r.step == "res" ? q[2] : null; }
      else {
        const t = MUSIC[r.list[r.i]]; o.q = "Quelle est cette chanson ?"; o.choices = r.choices.map((i) => [MUSIC[i][0], MUSIC[i][1]]);
        o.ok = r.step == "res" ? r.choices.indexOf(r.list[r.i]) : null;
        o.hasAudio = !!r.audio;
        if (s.anim) { o.audio = r.audio; if (!r.audio) { o.play = t[0] + " – " + t[1]; o.ok = r.choices.indexOf(r.list[r.i]); } }
      }
      if (r.answers) { o.done = Object.keys(r.answers).length; o.mine = r.answers[s.pid] ? r.answers[s.pid].c : null; }
      if (r.step == "res") { o.gain = r.gains[s.pid] || 0; o.bonus = r.bonus[s.pid] || 0; }
    }
    if (r.type == "draw") {
      o.drawer = r.drawer; o.drawerName = g.players[r.drawer]?.name || "?"; o.drawerCol = g.players[r.drawer]?.col || 0;
      const see = r.step == "res" || s.pid == r.drawer || s.pid in r.found;
      o.word = see ? r.word : null;
      o.hint = r.word.split(" ").map((w) => w.replace(/[^\s'-]/g, "_")).join("   ");
      o.feed = r.feed; o.found = Object.keys(r.found).length; o.foundMe = s.pid in r.found;
      if (r.step == "res") { o.finders = Object.entries(r.found).map(([pid, pts]) => ({ name: g.players[pid]?.name || "?", col: g.players[pid]?.col || 0, pts })); o.drawerPts = r.drawerPts; }
    }
    v.r = o; return v;
  }
}
const SELS = (it) => (it.ose ? SEL_OSE : SEL)[it.i][1];

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname == "/ws") {
      const salle = (u.searchParams.get("salle") || "noel").replace(/[^a-z0-9-]/gi, "").slice(0, 30) || "noel";
      return env.SOIREE.get(env.SOIREE.idFromName(salle)).fetch(req);
    }
    return Response.redirect("https://wavents.fr/jeu-de-noel/", 302);
  },
};
