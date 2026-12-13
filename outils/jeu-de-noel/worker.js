// Jeu de Noël en famille : salle de jeu partagée (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/jeu-de-noel/ ; elle se connecte ici en WebSocket.
// L'animateur se signale avec la clé HOST_KEY (secret du Worker).

const WHO = [
  "s'endormira le premier sur le canapé ?",
  "a déjà goûté le plat en cachette avant de le servir ?",
  "ferait le plus mauvais Père Noël ?",
  "ouvrira ses cadeaux le plus vite ?",
  "a le plus de chances de perdre ses clés aujourd'hui ?",
  "chante le plus faux ?",
  "survivrait le moins longtemps sur une île déserte ?",
  "passe le plus de temps sur son téléphone ?",
  "ferait le meilleur lutin du Père Noël ?",
  "arrive toujours en retard ?",
  "pourrait manger toute la bûche tout seul ?",
  "raconte les pires blagues ?",
  "offre les cadeaux les plus originaux ?",
  "emballe les cadeaux le plus mal ?",
  "deviendra célèbre un jour ?",
  "a le fou rire le plus contagieux ?",
  "ferait le meilleur président de la République ?",
  "se perdrait même avec un GPS ?",
  "danse le mieux ?",
  "danse le plus mal ?",
  "garde ses décorations de Noël jusqu'en mars ?",
  "pleure devant les films de Noël ?",
  "gagnerait au loto… et perdrait le ticket ?",
  "commencera la sieste avant le dessert ?",
  "triche le plus aux jeux de société ?",
  "est le plus mauvais perdant ?",
  "parle le plus fort à table ?",
  "se ressert le plus souvent ?",
  "ferait le meilleur espion ?",
  "a déjà offert un cadeau qu'on lui avait offert ?",
  "fuirait le premier devant une araignée ?",
  "ferait le meilleur prof ?",
  "tiendrait le moins longtemps sans chocolat ?",
  "prendra le plus de photos ce soir ?",
  "a le meilleur style vestimentaire ?",
  "serait capable de faire le tour du monde à vélo ?",
  "connaît tous les potins de la famille ?",
  "oubliera quelque chose en partant ce soir ?",
  "ferait la meilleure star de télé-réalité ?",
  "a le rire le plus reconnaissable ?",
  "lancera la première bataille de boules de neige ?",
  "croit encore un peu au Père Noël ?",
  "sera le dernier couché ce soir ?",
  "ferait brûler des pâtes ?",
  "aurait le plus de followers sur les réseaux ?",
  "garderait un secret le moins longtemps ?",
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
  ["Dans ce film, dans quelle ville part le reste de la famille ?", ["Londres", "Rome", "Paris", "New York"], 2],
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

// Blind test : l'animateur lance la chanson sur son propre téléphone (Spotify, Deezer, YouTube…).
// [titre, artiste]
const MUSIC = [
  ["All I Want for Christmas Is You", "Mariah Carey"],
  ["Last Christmas", "Wham!"],
  ["Petit Papa Noël", "Tino Rossi"],
  ["Jingle Bell Rock", "Bobby Helms"],
  ["Let It Snow!", "Dean Martin"],
  ["Feliz Navidad", "José Feliciano"],
  ["Rockin' Around the Christmas Tree", "Brenda Lee"],
  ["Santa Tell Me", "Ariana Grande"],
  ["Libérée, délivrée", "La Reine des neiges"],
  ["Hakuna Matata", "Le Roi lion"],
  ["Je te promets", "Johnny Hallyday"],
  ["Les Champs-Élysées", "Joe Dassin"],
  ["Alexandrie Alexandra", "Claude François"],
  ["La Bohème", "Charles Aznavour"],
  ["Comme d'habitude", "Claude François"],
  ["Ces soirées-là", "Yannick"],
  ["Femme like U", "K-Maro"],
  ["Tous les mêmes", "Stromae"],
  ["Alors on danse", "Stromae"],
  ["Je veux", "Zaz"],
  ["Dernière danse", "Indila"],
  ["Djadja", "Aya Nakamura"],
  ["Balance ton quoi", "Angèle"],
  ["Tout oublier", "Angèle"],
  ["Papaoutai", "Stromae"],
  ["Mistral gagnant", "Renaud"],
  ["L'Aventurier", "Indochine"],
  ["Ella, elle l'a", "France Gall"],
  ["Résiste", "France Gall"],
  ["Les Démons de minuit", "Images"],
  ["Joe le taxi", "Vanessa Paradis"],
  ["Billie Jean", "Michael Jackson"],
  ["Dancing Queen", "ABBA"],
  ["Bohemian Rhapsody", "Queen"],
  ["I Will Survive", "Gloria Gaynor"],
  ["Africa", "Toto"],
  ["Happy", "Pharrell Williams"],
  ["Shape of You", "Ed Sheeran"],
  ["Uptown Funk", "Mark Ronson et Bruno Mars"],
  ["Despacito", "Luis Fonsi"],
  ["Gangnam Style", "PSY"],
  ["Macarena", "Los del Río"],
  ["Laisse tomber les filles", "France Gall"],
  ["La Danse des canards", "J.J. Lionel"],
  ["Le Lion est mort ce soir", "Pow Wow"],
  ["Tomber la chemise", "Zebda"],
  ["Je l'aime à mourir", "Francis Cabrel"],
  ["Pour que tu m'aimes encore", "Céline Dion"],
  ["Flowers", "Miley Cyrus"],
  ["Blinding Lights", "The Weeknd"],
];

const DRAW = ["Sapin", "Bonhomme de neige", "Cadeau", "Étoile", "Chaussette", "Renne", "Traîneau", "Cheminée", "Bougie", "Cloche", "Ange", "Flocon", "Sucre d'orge", "Bonnet", "Écharpe", "Igloo", "Pingouin", "Ours", "Lune", "Maison", "Voiture", "Avion", "Bateau", "Vélo", "Chat", "Chien", "Poisson", "Escargot", "Papillon", "Araignée", "Soleil", "Parapluie", "Lunettes", "Guitare", "Ballon", "Glace", "Gâteau", "Pizza", "Banane", "Pomme", "Champignon", "Fleur", "Montagne", "Château", "Fusée", "Robot", "Fantôme", "Dinosaure", "Girafe", "Éléphant", "Serpent", "Couronne", "Horloge", "Téléphone", "Clé", "Livre", "Ciseaux", "Tasse", "Chapeau", "Nuage", "Arc-en-ciel", "Train", "Tortue", "Cœur", "Lapin", "Hibou", "Souris", "Bûche", "Père Noël", "Feu d'artifice"];

const PER = { who: 6, quiz: 8, music: 6, draw: 3 };
const DUR = { who: 30000, quiz: 20000, music: 30000, draw: 75000 };
const PREP = 120000; // blind test : délai max pour que l'animateur lance la chanson
const RES = { who: 12000, quiz: 8000, music: 8000, draw: 9000 };
const GAMES = ["who", "quiz", "music", "draw"];

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/œ/g, "oe")
  .replace(/^(le|la|les|l|un|une|des|du|de)\b\s*/, "").replace(/[^a-z0-9]/g, "");
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const rid = () => crypto.randomUUID().slice(0, 8);

export class Soiree {
  constructor(state, env) {
    this.state = state; this.env = env; this.socks = new Map(); this.timer = null; this.strokes = [];
    state.blockConcurrencyWhile(async () => {
      this.g = (await state.storage.get("g")) || { players: {}, round: null, podium: false, used: { who: [], quiz: [], music: [], draw: [] }, drawn: [], last: null };
    });
  }

  async fetch(req) {
    if (req.headers.get("Upgrade") != "websocket") return new Response("WebSocket attendu", { status: 426 });
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const s = { ws: server, pid: null, anim: false };
    this.socks.set(server, s);
    server.addEventListener("message", (e) => { try { this.onMsg(s, JSON.parse(e.data)); } catch (err) { } });
    const bye = () => { this.socks.delete(server); this.push(); };
    server.addEventListener("close", bye); server.addEventListener("error", bye);
    return new Response(null, { status: 101, webSocket: client });
  }

  save() { this.state.storage.put("g", this.g); }
  online() { const o = new Set(); for (const s of this.socks.values()) if (s.pid && this.g.players[s.pid]) o.add(s.pid); return o; }
  animPids() { const a = new Set(); for (const s of this.socks.values()) if (s.anim && s.pid) a.add(s.pid); return a; }
  send(s, m) { try { s.ws.send(JSON.stringify(m)); } catch (e) { } }
  pick(kind, n, pool) {
    let free = pool.filter((i) => !this.g.used[kind].includes(i));
    if (free.length < n) { this.g.used[kind] = []; free = pool; }
    const out = shuffle(free).slice(0, n); this.g.used[kind].push(...out); return out;
  }

  onMsg(s, m) {
    const g = this.g;
    if (m.t == "hello") {
      if (m.key && this.env.HOST_KEY && m.key === this.env.HOST_KEY) s.anim = true;
      let pid = m.pid && g.players[m.pid] ? m.pid : null;
      const name = String(m.name || "").trim().replace(/\s+/g, " ").slice(0, 20);
      if (!pid && name) {
        pid = rid(); let n = name, k = 2;
        while (Object.values(g.players).some((p) => p.name.toLowerCase() == n.toLowerCase())) n = name + " " + k++;
        g.players[pid] = { name: n, score: 0 }; this.save();
      }
      s.pid = pid;
      this.ensureTimer();
      this.send(s, { t: "ink-all", strokes: this.strokes });
      return this.push();
    }
    const p = s.pid && g.players[s.pid]; if (!p) return;
    const r = g.round;
    if (m.t == "vote" && r && r.type == "who" && r.step == "q" && g.players[m.target]) { r.votes[s.pid] = m.target; this.checkDone(); return this.push(); }
    if (m.t == "ans" && r && (r.type == "quiz" || r.type == "music") && r.step == "q" && !(s.pid in r.answers) && !(r.type == "music" && s.anim)) {
      const c = +m.c; r.answers[s.pid] = { c, ms: Date.now() - r.start };
      this.checkDone(); return this.push();
    }
    if (m.t == "guess" && r && r.type == "draw" && r.step == "q" && s.pid != r.drawer && !(s.pid in r.found)) {
      const txt = String(m.txt || "").trim().slice(0, 40); if (!txt) return;
      const a = norm(txt), b = norm(r.word);
      if (a == b || (b.length >= 5 && lev(a, b) <= 1)) {
        const k = Object.keys(r.found).length, pts = Math.max(200, 600 - 100 * k);
        r.found[s.pid] = pts; p.score += pts;
        const d = g.players[r.drawer]; if (d && k < 6) { d.score += 100; r.drawerPts += 100; }
        r.feed.push({ n: p.name, ok: 1 }); this.save(); this.checkDone();
      } else {
        r.feed.push({ n: p.name, txt: (lev(a, b) <= 2 || (a.length > 3 && b.includes(a))) ? "" : txt, hot: lev(a, b) <= 2 || (a.length > 3 && b.includes(a)) ? 1 : 0 });
      }
      r.feed = r.feed.slice(-8); return this.push();
    }
    if ((m.t == "ink" || m.t == "clear") && r && r.type == "draw" && r.step == "q" && s.pid == r.drawer) {
      if (m.t == "clear") { this.strokes = []; return this.bcast({ t: "clear" }); }
      const st = m.s; if (!st || !Array.isArray(st.p) || st.p.length > 200) return;
      const seg = { id: String(st.id).slice(0, 12), c: String(st.c).slice(0, 9), w: Math.min(+st.w || 3, 40), p: st.p.map((q) => [+q[0] || 0, +q[1] || 0]) };
      let old = this.strokes.find((x) => x.id == seg.id);
      if (old) old.p.push(...seg.p); else this.strokes.push({ ...seg, p: seg.p.slice() });
      if (this.strokes.length > 600) this.strokes.shift();
      return this.bcast({ t: "ink", s: seg }, s);
    }
    if (!s.anim) return;
    if (m.t == "start" && (GAMES.includes(m.game) || m.game == "random")) {
      let game = m.game;
      if (game == "random") game = shuffle(GAMES.filter((x) => x != g.last))[0];
      return this.startRound(game);
    }
    if (m.t == "next" && r) return this.advance();
    if (m.t == "stop") { this.clear(); g.round = null; g.podium = false; this.save(); return this.push(); }
    if (m.t == "podium") { this.clear(); g.round = null; g.podium = true; this.save(); return this.push(); }
    if (m.t == "zero") { for (const q of Object.values(g.players)) q.score = 0; g.podium = false; this.save(); return this.push(); }
    if (m.t == "wipe") { this.clear(); g.players = {}; g.round = null; g.podium = false; g.drawn = []; this.save(); return this.push(); }
    if (m.t == "kick" && g.players[m.pid]) { delete g.players[m.pid]; this.save(); return this.push(); }
  }

  startRound(type) {
    const g = this.g; this.clear(); g.podium = false; g.last = type;
    let list;
    if (type == "who") list = this.pick("who", PER.who, WHO.map((_, i) => i));
    if (type == "quiz") list = this.pick("quiz", PER.quiz, QUIZ.map((_, i) => i));
    if (type == "music") list = this.pick("music", PER.music, MUSIC.map((_, i) => i));
    if (type == "draw") {
      const on = [...this.online()]; if (on.length < 2) return;
      let fresh = on.filter((p) => !g.drawn.includes(p)); if (fresh.length < PER.draw) { g.drawn = []; fresh = on; }
      list = shuffle(fresh).slice(0, Math.min(PER.draw, fresh.length));
    }
    g.round = { type, list, i: -1 };
    this.nextItem();
  }

  nextItem() {
    const g = this.g, r = g.round; r.i++;
    if (r.i >= r.list.length) { g.round = null; this.clear(); this.save(); return this.push(); }
    r.step = "q"; r.start = Date.now(); r.ends = r.start + DUR[r.type];
    if (r.type == "who") r.votes = {};
    if (r.type == "quiz" || r.type == "music") { r.answers = {}; if (r.type == "music") r.choices = shuffle([r.list[r.i], ...shuffle(MUSIC.map((_, i) => i).filter((i) => i != r.list[r.i])).slice(0, 3)]); }
    if (r.type == "draw") {
      r.drawer = r.list[r.i]; g.drawn.push(r.drawer);
      r.word = DRAW[this.pick("draw", 1, DRAW.map((_, i) => i))[0]];
      r.found = {}; r.feed = []; r.drawerPts = 0; this.strokes = []; this.bcast({ t: "clear" });
    }
    if (r.type == "music") { r.step = "prep"; r.ends = Date.now() + PREP; this.arm(PREP); }
    else this.arm(DUR[r.type]);
    this.save(); this.push();
  }

  advance() {
    const r = this.g.round; if (!r) return;
    this.clear();
    if (r.step == "prep") { r.step = "q"; r.start = Date.now(); r.ends = r.start + DUR[r.type]; this.arm(DUR[r.type]); this.save(); return this.push(); }
    if (r.step == "q") {
      r.step = "res"; r.ends = Date.now() + RES[r.type];
      if (r.type == "quiz" || r.type == "music") {
        const ok = r.type == "quiz" ? QUIZ[r.list[r.i]][2] : r.choices.indexOf(r.list[r.i]);
        r.gains = {};
        for (const [pid, a] of Object.entries(r.answers)) {
          if (a.c == ok && this.g.players[pid]) {
            const pts = Math.round((500 + 500 * Math.max(0, 1 - a.ms / DUR[r.type])) / 10) * 10;
            r.gains[pid] = pts; this.g.players[pid].score += pts;
          }
        }
      }
      this.arm(RES[r.type]); this.save(); return this.push();
    }
    this.nextItem();
  }

  checkDone() {
    const r = this.g.round; if (!r || r.step != "q") return;
    const on = this.online();
    let need = [...on], have;
    if (r.type == "who") have = r.votes;
    else if (r.type == "draw") { need = need.filter((p) => p != r.drawer); have = r.found; }
    else { have = r.answers; if (r.type == "music") { const an = this.animPids(); need = need.filter((p) => !an.has(p)); } }
    if (need.length && need.every((p) => p in have)) { this.clear(); this.timer = setTimeout(() => this.advance(), 1200); }
  }

  arm(ms) { this.clear(); this.timer = setTimeout(() => this.advance(), Math.max(0, ms)); }
  clear() { if (this.timer) clearTimeout(this.timer); this.timer = null; }
  ensureTimer() { const r = this.g.round; if (r && !this.timer) this.arm(r.ends - Date.now()); }

  bcast(m, except) { const t = JSON.stringify(m); for (const s of this.socks.values()) if (s != except) try { s.ws.send(t); } catch (e) { } }

  push() { for (const s of this.socks.values()) this.send(s, this.view(s)); }

  view(s) {
    const g = this.g, on = this.online(), now = Date.now();
    const players = Object.entries(g.players).map(([pid, p]) => ({ pid, name: p.name, score: p.score, on: on.has(pid) }));
    const v = { t: "state", me: s.pid, anim: s.anim, players, podium: g.podium, r: null };
    const r = g.round; if (!r) return v;
    const o = { type: r.type, n: r.i + 1, of: r.list.length, step: r.step, left: Math.max(0, r.ends - now), total: on.size };
    if (r.type == "who") {
      o.q = "Qui de nous " + WHO[r.list[r.i]];
      if (r.step == "q") { o.done = Object.keys(r.votes).length; o.mine = r.votes[s.pid] || null; }
      else { const c = {}; for (const t of Object.values(r.votes)) c[t] = (c[t] || 0) + 1; o.res = Object.entries(c).map(([pid, n]) => ({ name: g.players[pid]?.name || "?", n })).sort((a, b) => b.n - a.n); o.votes = Object.keys(r.votes).length; }
    }
    if (r.type == "quiz" || r.type == "music") {
      if (r.type == "quiz") { const q = QUIZ[r.list[r.i]]; o.q = q[0]; o.choices = q[1]; o.ok = r.step == "res" ? q[2] : null; }
      else { const t = MUSIC[r.list[r.i]]; o.q = "Quelle est cette chanson ?"; o.choices = r.choices.map((i) => MUSIC[i][0] + " · " + MUSIC[i][1]); o.ok = r.step == "res" || s.anim ? r.choices.indexOf(r.list[r.i]) : null; if (s.anim) o.play = t[0] + " – " + t[1]; }
      o.done = Object.keys(r.answers).length; o.mine = r.answers[s.pid] ? r.answers[s.pid].c : null;
      if (r.step == "res") o.gain = r.gains[s.pid] || 0;
    }
    if (r.type == "draw") {
      o.drawer = r.drawer; o.drawerName = g.players[r.drawer]?.name || "?";
      const see = r.step == "res" || s.pid == r.drawer || s.pid in r.found;
      o.word = see ? r.word : null;
      o.hint = r.word.split(" ").map((w) => w.replace(/[^\s'-]/g, "_")).join("   ");
      o.feed = r.feed; o.found = Object.keys(r.found).length; o.foundMe = s.pid in r.found;
      if (r.step == "res") { o.finders = Object.entries(r.found).map(([pid, pts]) => ({ name: g.players[pid]?.name || "?", pts })); o.drawerPts = r.drawerPts; }
    }
    v.r = o; return v;
  }
}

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
