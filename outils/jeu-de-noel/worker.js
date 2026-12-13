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

// ---- Rafale : questions éclair (niveau moyen validé par Paul le 13/12/2026) ----
const ENIG = [
  ["Qu'est-ce qui a des dents mais ne mord jamais ?", ["Un peigne", "Une scie", "Un requin", "Une fourchette"], 0],
  ["Le père de Toto a trois fils : Pif, Paf et… ?", ["Pouf", "Toto", "Pof", "Paf"], 1],
  ["Qu'est-ce qui monte et descend sans jamais bouger ?", ["Un ascenseur", "Un escalier", "Un yoyo", "La marée"], 1],
  ["Plus j'ai de gardiens, moins je suis gardé. Qui suis-je ?", ["Un trésor", "Un château", "Un secret", "Un prisonnier"], 2],
  ["Qu'est-ce qui est à toi mais que les autres utilisent plus que toi ?", ["Ta voiture", "Ton prénom", "Ton téléphone", "Ton canapé"], 1],
  ["Qu'est-ce qui se mouille en séchant ?", ["Une éponge", "Le linge", "Une serviette", "Un parapluie"], 2],
  ["Combien de mois de l'année ont 28 jours ?", ["1", "2", "6", "12"], 3],
  ["Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?", ["8", "9", "17", "0"], 1],
  ["Je suis plein de trous mais je retiens l'eau. Qui suis-je ?", ["Une passoire", "Un filet", "Une éponge", "Un gruyère"], 2],
  ["Qu'est-ce qui a des aiguilles mais ne pique jamais ?", ["Un sapin", "Une horloge", "Un hérisson", "Un cactus"], 1],
  ["Quel mot s'écrit toujours mal ?", ["Faute", "Erreur", "Mal", "Faux"], 2],
  ["Si tu prononces mon nom, je disparais. Qui suis-je ?", ["Le silence", "Un secret", "L'ombre", "Le vent"], 0],
  ["J'ai des villes sans maisons, des forêts sans arbres et de l'eau sans poissons. Qui suis-je ?", ["Un rêve", "Un tableau", "Une carte", "Un livre"], 2],
  ["Dans une course, tu doubles le deuxième. À quelle place es-tu ?", ["1re", "2e", "3e", "Dernière"], 1],
  ["Qu'est-ce qui est plus grand que la tour Eiffel mais ne pèse rien ?", ["Un nuage", "Son ombre", "Le ciel", "Un arc-en-ciel"], 1],
  ["La mère de Paul a quatre enfants : Lundi, Mardi, Mercredi et… ?", ["Jeudi", "Dimanche", "Paul", "Vendredi"], 2],
  ["Un avion s'écrase pile sur la frontière franco-espagnole. Où enterre-t-on les survivants ?", ["En France", "En Espagne", "Nulle part", "Dans leur pays"], 2],
  ["Un coq pond un œuf sur un toit pointu. De quel côté tombe l'œuf ?", ["À gauche", "À droite", "Au milieu", "Aucun : un coq ne pond pas"], 3],
  ["Combien d'animaux de chaque espèce Moïse a-t-il pris dans son arche ?", ["Aucun", "1", "2", "7"], 0],
  ["Je commence la nuit et je finis le matin. Qui suis-je ?", ["La lune", "Le rêve", "La lettre N", "Le hibou"], 2],
];
const CULT = [
  ["Combien de joueurs dans une équipe de rugby à XV ?", ["11", "13", "15", "18"], 2],
  ["Quelle est la capitale du Portugal ?", ["Porto", "Lisbonne", "Madrid", "Faro"], 1],
  ["Quel est le plus grand pays du monde ?", ["Canada", "Chine", "Russie", "États-Unis"], 2],
  ["Quelle planète surnomme-t-on la planète rouge ?", ["Vénus", "Mars", "Jupiter", "Saturne"], 1],
  ["Qui a écrit « Le Petit Prince » ?", ["Jules Verne", "Saint-Exupéry", "Victor Hugo", "Marcel Pagnol"], 1],
  ["En quelle année a eu lieu la prise de la Bastille ?", ["1715", "1789", "1815", "1848"], 1],
  ["Quelle est la monnaie du Royaume-Uni ?", ["L'euro", "Le dollar", "La livre sterling", "Le franc"], 2],
  ["Combien de jours compte une année bissextile ?", ["364", "365", "366", "367"], 2],
  ["Quelle est la capitale de la Belgique ?", ["Anvers", "Liège", "Bruxelles", "Bruges"], 2],
  ["Quel peintre s'est coupé une partie de l'oreille ?", ["Monet", "Picasso", "Van Gogh", "Dalí"], 2],
  ["Combien de cordes a une guitare classique ?", ["4", "5", "6", "7"], 2],
  ["Quel est le plus grand mammifère du monde ?", ["L'éléphant", "La baleine bleue", "La girafe", "Le cachalot"], 1],
  ["Quelle langue parle-t-on au Mexique ?", ["Portugais", "Espagnol", "Mexicain", "Anglais"], 1],
  ["Combien de secondes dans une heure ?", ["600", "1 200", "3 600", "6 000"], 2],
  ["Dans quelle ville se trouve la statue de la Liberté ?", ["Washington", "New York", "Boston", "Chicago"], 1],
  ["Combien de pattes a un insecte ?", ["4", "6", "8", "10"], 1],
  ["Quel fleuve traverse Paris ?", ["La Loire", "La Seine", "Le Rhône", "La Marne"], 1],
  ["Quel est le plus haut sommet du monde ?", ["Le K2", "Le mont Blanc", "L'Everest", "Le Kilimandjaro"], 2],
  ["Combien de cartes compte un jeu de tarot ?", ["52", "64", "78", "90"], 2],
  ["Quelle est la capitale de l'Allemagne ?", ["Munich", "Berlin", "Francfort", "Hambourg"], 1],
  ["De quelle couleur est le maillot du leader du Tour de France ?", ["Vert", "Jaune", "À pois", "Blanc"], 1],
  ["Combien de temps dure un match de foot, hors prolongations ?", ["80 min", "90 min", "100 min", "120 min"], 1],
  ["Qui a peint « La Joconde » ?", ["Raphaël", "Michel-Ange", "Léonard de Vinci", "Botticelli"], 2],
  ["Quel océan borde la côte ouest de la France ?", ["Pacifique", "Atlantique", "Indien", "Arctique"], 1],
  ["Combien de côtés a un pentagone ?", ["4", "5", "6", "8"], 1],
];
const VF = [
  ["La tomate est un fruit.", 0], ["Le Soleil est une étoile.", 0], ["Les chauves-souris sont aveugles.", 1],
  ["La Grande Muraille de Chine se voit à l'œil nu depuis la Lune.", 1], ["Le dauphin est un poisson.", 1],
  ["Les poissons rouges n'ont que 3 secondes de mémoire.", 1], ["L'Australie est plus grande que l'Europe.", 1],
  ["Le cœur humain a quatre cavités.", 0], ["À volume égal, l'or est plus lourd que le plomb.", 0],
  ["Le pôle Nord est un continent.", 1], ["Les pingouins vivent en Antarctique.", 1], ["La pieuvre a trois cœurs.", 0],
  ["L'eau bout à 100 °C au sommet de l'Everest.", 1], ["Le koala est un ours.", 1], ["Le bananier est un arbre.", 1],
  ["Le lion vit dans la jungle.", 1], ["Un bébé a plus d'os qu'un adulte.", 0], ["Un éléphant ne peut pas sauter.", 0],
];
// [question, réponse, unité]
const PROCHE = [
  ["Combien mesure la tour Eiffel, antennes comprises ?", 330, "m"],
  ["En quelle année a été inventé le téléphone ?", 1876, ""],
  ["Combien de pays compte l'Union européenne ?", 27, "pays"],
  ["En quelle année est sorti le premier iPhone ?", 2007, ""],
  ["Combien de kilomètres fait le tour de la Terre à l'équateur ?", 40075, "km"],
  ["En quelle année l'euro est-il arrivé dans les porte-monnaie ?", 2002, ""],
  ["Combien de pays sont membres de l'ONU ?", 193, "pays"],
  ["Quelle est la hauteur du mont Blanc ?", 4806, "m"],
  ["En quelle année la tour Eiffel a-t-elle été inaugurée ?", 1889, ""],
  ["Combien de litres de sang a un adulte, environ ?", 5, "L"],
  ["Quelle est la température à la surface du Soleil, environ ?", 5500, "°C"],
  ["En quelle année l'homme a-t-il marché sur la Lune ?", 1969, ""],
  ["Combien de touches a un piano ?", 88, "touches"],
  ["Combien de départements compte la France, outre-mer compris ?", 101, ""],
];
const RT = { calc: 6000, vf: 5000, cult: 7000, enig: 10000, proche: 10000, fam: 9000, multi: 13000 };

function calc() {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  let q, a;
  switch (R(0, 5)) {
    case 0: { const x = R(23, 79), y = R(14, 68); q = `${x} + ${y}`; a = x + y; break; }
    case 1: { const x = R(6, 12), y = R(4, 9); q = `${x} × ${y}`; a = x * y; break; }
    case 2: { const x = R(55, 99), y = R(16, 48); q = `${x} − ${y}`; a = x - y; break; }
    case 3: { const x = R(51, 99) * 2; q = `La moitié de ${x}`; a = x / 2; break; }
    case 4: { const x = R(13, 49); q = `Le double de ${x}`; a = x * 2; break; }
    default: { const x = R(3, 9) * 4 * R(1, 3); q = `Le quart de ${x}`; a = x / 4; }
  }
  const opts = new Set([a]);
  for (const d of [1, -1, 10, -10, 2, -2, 11, 9]) { if (opts.size >= 4) break; if (Math.random() < 0.7 && a + d > 0) opts.add(a + d); }
  while (opts.size < 4) opts.add(a + R(3, 12));
  const ch = shuffle([...opts]);
  return { k: "calc", q: q + " ?", choices: ch.map(String), ok: ch.indexOf(a) };
}

// ---- Réflexe : l'écran passe au vert ; feintes possibles avant ----
const FEINTS = ["jaune", "bleu", "texte", "touche"];
function reflexItem() {
  const go = 2200 + Math.floor(Math.random() * 4300);
  const n = Math.random() < 0.25 ? 0 : Math.random() < 0.6 ? 1 : 2;
  const feints = [];
  for (let i = 0; i < n; i++) feints.push({ at: 700 + Math.floor(Math.random() * Math.max(300, go - 1500)), k: FEINTS[Math.floor(Math.random() * FEINTS.length)] });
  return { k: "reflex", go, feints: feints.sort((a, b) => a.at - b.at) };
}

// ---- La famille en questions : fabriquée avec les dates de naissance (g.births) ----
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const SIGNES = [["Capricorne", 1, 19], ["Verseau", 2, 18], ["Poissons", 3, 20], ["Bélier", 4, 19], ["Taureau", 5, 20], ["Gémeaux", 6, 20], ["Cancer", 7, 22], ["Lion", 8, 22], ["Vierge", 9, 22], ["Balance", 10, 22], ["Scorpion", 11, 21], ["Sagittaire", 12, 21], ["Capricorne", 12, 31]];
const signe = (d, m) => SIGNES.find(([, mm, dd]) => m < mm || (m == mm && d <= dd))[0];
const ageAt = (b) => { const ref = { d: 24, m: 12, y: 2026 }; return ref.y - b.y - (b.m > ref.m || (b.m == ref.m && b.d > ref.d) ? 1 : 0); };
function parseBirth(txt) {
  const m = String(txt).match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*(\d{4}))?/); if (!m) return null;
  const d = +m[1], mo = +m[2], y = m[3] ? +m[3] : null; if (d < 1 || d > 31 || mo < 1 || mo > 12) return null;
  return { d, m: mo, y };
}
function famItems(births, n) {
  const P = Object.entries(births).map(([name, b]) => ({ name, ...b, sg: signe(b.d, b.m) }));
  if (P.length < 4) return [];
  const Y = P.filter((p) => p.y);
  const pick4 = (good, pool) => { const others = shuffle(pool.filter((x) => x != good)).slice(0, 3); const ch = shuffle([good, ...others]); return { choices: ch, ok: ch.indexOf(good) }; };
  const uniqueMax = (cnt) => { const e = Object.entries(cnt).sort((a, b) => b[1] - a[1]); return e.length && (e.length == 1 || e[0][1] > e[1][1]) ? e[0][0] : null; };
  const out = [];
  // Qui est né le … ? (date que personne d'autre n'a)
  for (const p of shuffle(P).slice(0, 3)) {
    if (P.some((o) => o != p && o.d == p.d && o.m == p.m)) continue;
    const c = pick4(p.name, P.map((x) => x.name)); out.push({ k: "fam", q: `Qui est né le ${p.d == 1 ? "1er" : p.d} ${MOIS[p.m - 1]} ?`, ...c });
  }
  // De quel signe est … ?
  for (const p of shuffle(P).slice(0, 2)) { const c = pick4(p.sg, [...new Set(SIGNES.map((x) => x[0]))]); out.push({ k: "fam", q: `De quel signe astrologique est ${p.name} ?`, ...c }); }
  // Signe le plus représenté
  const cs = {}; P.forEach((p) => (cs[p.sg] = (cs[p.sg] || 0) + 1));
  const top = uniqueMax(cs);
  if (top) { const c = pick4(top, [...new Set(SIGNES.map((x) => x[0]))]); out.push({ k: "fam", q: "Quel est le signe le plus représenté dans la famille ?", ...c }); }
  // Combien de … ?
  const sgx = shuffle(Object.keys(cs))[0]; out.push({ k: "proche", q: `Combien de ${sgx} y a-t-il dans la famille ?`, ans: cs[sgx], unit: "" });
  // Mois le plus fêté
  const cm = {}; P.forEach((p) => (cm[MOIS[p.m - 1]] = (cm[MOIS[p.m - 1]] || 0) + 1));
  const tm = uniqueMax(cm); if (tm) { const c = pick4(tm, MOIS); out.push({ k: "fam", q: "Quel mois compte le plus d'anniversaires dans la famille ?", ...c }); }
  // Anniversaire le plus près de Noël
  const dist = (p) => { const a = Date.UTC(2026, p.m - 1, p.d), x = Date.UTC(2026, 11, 25); const dd = Math.abs(a - x) / 864e5; return Math.min(dd, 365 - dd); };
  const near = P.slice().sort((a, b) => dist(a) - dist(b));
  if (dist(near[0]) < dist(near[1])) { const c = pick4(near[0].name, P.map((x) => x.name)); out.push({ k: "fam", q: "Qui a son anniversaire le plus près de Noël ?", ...c }); }
  if (Y.length >= 2) {
    // Le plus âgé entre deux personnes (écart d'au moins un an)
    for (let t = 0; t < 2; t++) {
      const [a, b] = shuffle(Y); if (!a || !b || Math.abs(ageAt(a) - ageAt(b)) < 1) continue;
      const ch = shuffle([a.name, b.name]); const old = ageAt(a) > ageAt(b) ? a.name : b.name;
      out.push({ k: "fam", q: `Qui est le plus âgé : ${ch[0]} ou ${ch[1]} ?`, choices: ch, ok: ch.indexOf(old) });
    }
    const p = shuffle(Y)[0]; out.push({ k: "proche", q: `Quel âge aura ${p.name} le soir de Noël ?`, ans: ageAt(p), unit: "ans" });
    const q = shuffle(Y)[0]; out.push({ k: "proche", q: `En quelle année est né ${q.name} ?`, ans: q.y, unit: "" });
    const days = (b) => Math.round((Date.UTC(2026, 11, 24) - Date.UTC(b.y, b.m - 1, b.d)) / 864e5);
    for (const z of shuffle(Y).slice(0, 2)) out.push({ k: "proche", q: `Combien de jours aura vécu ${z.name} le soir de Noël ?`, ans: days(z), unit: "jours" });
  }
  if (Y.length >= 4) {
    const yg = Y.slice().sort((a, b) => ageAt(a) - ageAt(b) || (b.y * 400 + b.m * 31 + b.d) - (a.y * 400 + a.m * 31 + a.d));
    const c = pick4(yg[0].name, Y.map((x) => x.name)); out.push({ k: "fam", q: "Qui est le plus jeune parmi ces personnes ?", ...c });
  }
  // Coïncidences : « Qui est né le 10 mars ? » (plusieurs réponses à cocher) et année la plus fréquente
  const co = [];
  const grp = {}; P.forEach((p) => ((grp[p.d + "/" + p.m] = grp[p.d + "/" + p.m] || []).push(p)));
  for (const g of shuffle(Object.values(grp).filter((g) => g.length >= 2))) {
    const oth = shuffle(P.filter((o) => !g.includes(o)).map((x) => x.name)).slice(0, Math.max(2, 6 - g.length));
    const ch = shuffle([...g.map((x) => x.name), ...oth]); const p = g[0];
    co.push({ k: "multi", q: `Qui est né le ${p.d == 1 ? "1er" : p.d} ${MOIS[p.m - 1]} ?`, choices: ch, oks: g.map((x) => ch.indexOf(x.name)).sort() });
    break;
  }
  const cy = {}; Y.forEach((p) => (cy[p.y] = (cy[p.y] || 0) + 1));
  const tyy = uniqueMax(cy);
  if (tyy && cy[tyy] >= 2) { const c = pick4(tyy, [tyy, ...shuffle(Object.keys(cy).filter((y) => y != tyy))]); co.push({ k: "fam", q: "Quelle année de naissance revient le plus souvent dans la famille ?", ...c }); }
  return shuffle([...co, ...shuffle(out).slice(0, Math.max(0, n - co.length))]);
}

const VER = ["a déjà mis les pieds en Asie ?", "a déjà sauté en parachute ?", "a déjà dormi à la belle étoile ?", "a déjà perdu des points sur son permis ?", "a déjà chanté au karaoké ?", "s'est déjà cassé un os ?", "a déjà raté un avion ?", "a déjà rencontré une célébrité ?", "a déjà gagné à un jeu à gratter ?", "a déjà mangé des insectes ?", "a déjà vu une aurore boréale ?", "a déjà couru un semi-marathon ?", "a un tatouage ?", "sait skier ?", "sait jouer d'un instrument ?", "est déjà passé à la télé ?", "a déjà passé une nuit aux urgences ?", "a déjà oublié l'anniversaire de quelqu'un à cette table ?", "s'est déjà endormi au cinéma ?", "a déjà monté un meuble sans lire la notice ?", "a déjà fait du stop ?", "a déjà eu un accident de voiture ?", "a lu tous les Harry Potter ?", "a vu tous les épisodes de Friends ?", "a déjà cuisiné une dinde ?", "a déjà mangé des escargots ?", "est déjà monté en montgolfière ou en hélicoptère ?", "a déjà traversé l'Atlantique ?", "a déjà appelé sa maîtresse ou son prof « maman » ?", "a déjà vécu à l'étranger ?", "a déjà pris un bain de mer en hiver ?", "a déjà fait un tour de manège à sensation en criant ?", "a déjà été recalé à l'entrée d'une boîte de nuit ?", "a déjà dansé sur une table ?", "a déjà menti sur son âge ?", "a déjà offert un cadeau qu'on lui avait offert ?", "a déjà pleuré devant un dessin animé ?", "a déjà fait une fausse note à un mariage ?", "a déjà fait une sieste de plus de 3 heures ?", "a déjà conduit sur le circuit d'une piste de karting ?", "a déjà eu un fou rire à un enterrement ou à la messe ?", "a déjà mangé une pizza entière tout seul ?", "sait faire du vélo sans les mains ?", "a déjà dormi dans sa voiture ?", "a déjà été sur scène devant plus de 100 personnes ?"];

const PER = { who: 6, quiz: 8, music: 6, draw: 3, rafale: 10, reflexe: 5, verite: 6 };
const DUR = { who: 20000, sel: 25000, ver: 15000, quiz: 12000, music: 15000, draw: 60000 };
const RES = { who: 8000, quiz: 6000, music: 6000, draw: 6000, rafale: 3500, reflexe: 4000 };
const INTRO = 3000; // annonce de la manche
const PREP = 120000; // blind test : délai max avant que l'animateur lance l'extrait
const GAMES = ["who", "quiz", "music", "draw", "rafale", "reflexe", "verite"];
const EXTRA = ["famille"]; // manche lancée seulement à la demande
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
      this.g = Object.assign({ players: {}, round: null, podium: false, used: {}, drawn: [], last: null, ose: false, targets: [], guests: [], kids: [], births: {} }, g);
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
    if (m.t == "guests" && s.anim && Array.isArray(m.list)) {
      const seen = new Set();
      const clean = (L) => (Array.isArray(L) ? L : []).map((x) => String(x || "").trim().replace(/\s+/g, " ").slice(0, 16)).filter((x) => x && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())).slice(0, 60);
      g.guests = clean(m.list); g.kids = clean(m.kids);
      this.save(); return this.push();
    }
    if (m.t == "births" && s.anim && typeof m.txt == "string") {
      const b = {};
      for (const line of m.txt.split("\n").slice(0, 80)) { const i = line.indexOf(":"); if (i < 1) continue; const name = line.slice(0, i).trim().slice(0, 16); const d = parseBirth(line.slice(i + 1)); if (name && d) b[name] = d; }
      g.births = b; this.save(); return this.push();
    }
    const p = s.pid && g.players[s.pid]; if (!p) return;
    const r = g.round;
    if (m.t == "col") { p.col = Math.abs(parseInt(m.col)) % COLORS || 0; this.save(); return this.push(); }
    if (m.t == "vote" && r && r.type == "who" && r.step == "q") {
      const it = r.list[r.i];
      if (it.k == "who" && (g.players[m.target] || this.cands().some((c) => c.id == m.target))) r.votes[s.pid] = m.target;
      else if (it.k == "sel") {
        const c = m.joker && s.pid == it.target ? -1 : +m.c;
        if (!(c == -1 || (c >= 0 && c < SELS(it).length))) return;
        if (s.pid == it.target) r.truth = c; else r.votes[s.pid] = c;
      } else return;
      this.checkDone(); return this.push();
    }
    if (m.t == "ans" && r && (r.type == "quiz" || r.type == "music" || r.type == "rafale") && r.step == "q" && !(s.pid in r.answers) && !(r.type == "music" && s.anim && !r.audio)) {
      const v = m.v != null && isFinite(+m.v) ? +m.v : null;
      const mm = Array.isArray(m.m) ? [...new Set(m.m.map(Number))].filter((x) => x >= 0 && x < 8).sort() : null;
      r.answers[s.pid] = { c: mm ? -1 : +m.c, mm, v, ms: Date.now() - r.start };
      this.checkDone(); return this.push();
    }
    if (m.t == "tap" && r && r.type == "reflexe" && r.step == "q" && !(s.pid in r.taps)) {
      if (m.early) { r.taps[s.pid] = { early: 1 }; p.score = Math.max(0, p.score - 150); }
      else r.taps[s.pid] = { ms: Math.max(60, Math.min(5000, +m.ms || 5000)) };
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
    if (m.t == "start" && m.game == "famille") {
      const it = famItems(g.births || {}, 8); if (!it.length) return;
      this.clear(); g.podium = false; g.last = "famille";
      g.round = { type: "rafale", sub: "famille", list: it, i: 0, step: "intro", ends: Date.now() + INTRO };
      this.arm(INTRO); this.save(); return this.push();
    }
    if (m.t == "start" && (GAMES.includes(m.game) || m.game == "random")) {
      let game = m.game;
      if (game == "random") game = shuffle(GAMES.filter((x) => x != g.last && ((x != "draw" && x != "verite") || this.online().size >= 2)))[0];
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
    if (type == "verite") {
      // « Vrai ou pas ? » : question oui/non sur un joueur connecté, qui donne la vraie réponse
      if (on.length < 2) return;
      let fresh = on.filter((x) => !g.targets.includes(x)); if (fresh.length < PER.verite) { g.targets = []; fresh = on; }
      const tg = [...shuffle(fresh), ...shuffle(on), ...shuffle(on), ...shuffle(on)].slice(0, PER.verite); for (let k = 1; k < tg.length; k++) if (tg[k] == tg[k - 1]) { const j = tg.findIndex((x, i) => i > k && x != tg[k]); if (j > 0) [tg[k], tg[j]] = [tg[j], tg[k]]; }
      g.targets.push(...tg);
      list = this.pick("ver", PER.verite, VER.length).map((i, k) => ({ k: "sel", v: 1, i, target: tg[k] }));
    }
    if (type == "quiz") list = this.pick("quiz", PER.quiz, QUIZ.length);
    if (type == "rafale") {
      const one = (kind, pool) => this.pick(kind, 1, pool.length)[0];
      const it = [];
      for (let k = 0; k < 3; k++) it.push(calc());
      for (let k = 0; k < 2; k++) { const v = VF[one("vf", VF)]; it.push({ k: "vf", q: v[0], choices: ["Vrai", "Faux"], ok: v[1] }); }
      for (let k = 0; k < 2; k++) { const v = CULT[one("cult", CULT)]; it.push({ k: "cult", q: v[0], choices: v[1], ok: v[2] }); }
      for (let k = 0; k < 2; k++) { const v = ENIG[one("enig", ENIG)]; it.push({ k: "enig", q: v[0], choices: v[1], ok: v[2] }); }
      const pr = PROCHE[one("proche", PROCHE)]; it.push({ k: "proche", q: pr[0], ans: pr[1], unit: pr[2] });
      list = shuffle(it);
    }
    if (type == "reflexe") list = Array.from({ length: PER.reflexe }, reflexItem);
    if (type == "music") list = this.pick("music", PER.music, MUSIC.length);
    if (type == "draw") {
      if (on.length < 2) return;
      let fresh = on.filter((x) => !g.drawn.includes(x)); if (fresh.length < PER.draw) { g.drawn = []; fresh = on; }
      list = shuffle(fresh).slice(0, Math.min(PER.draw, fresh.length));
    }
    g.last = type;
    if (type == "verite") { g.round = { type: "who", sub: "verite", list, i: 0, step: "intro", ends: Date.now() + INTRO }; this.arm(INTRO); this.save(); return this.push(); }
    g.round = { type, list, i: 0, step: "intro", ends: Date.now() + INTRO };
    this.arm(INTRO); this.save(); this.push();
  }

  async beginItem() {
    const g = this.g, r = g.round;
    if (r.i >= r.list.length) { g.round = null; this.clear(); this.save(); return this.push(); }
    const kind = r.type == "who" ? (r.list[r.i].v ? "ver" : r.list[r.i].k) : r.type;
    const dur = r.type == "rafale" ? RT[r.list[r.i].k] : r.type == "reflexe" ? r.list[r.i].go + 2500 : DUR[kind];
    r.step = "q"; r.start = Date.now(); r.ends = r.start + dur;
    if (r.type == "rafale") r.answers = {};
    if (r.type == "reflexe") r.taps = {};
    if (r.type == "who") { r.votes = {}; r.truth = null; if (r.list[r.i].k == "sel" && (!g.players[r.list[r.i].target] || (r.list[r.i].v && !this.online().has(r.list[r.i].target)))) { r.i++; return this.beginItem(); } }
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
    this.arm(dur); this.save(); this.push();
  }

  advance() {
    const g = this.g, r = g.round; if (!r) return;
    this.clear();
    if (r.step == "intro") return this.beginItem();
    if (r.step == "prep") { r.step = "q"; r.start = Date.now(); r.ends = r.start + DUR.music; this.arm(DUR.music); this.save(); return this.push(); }
    if (r.step == "q") {
      r.step = "res"; r.ends = Date.now() + RES[r.type];
      if (r.type == "who" && r.list[r.i].v) {
        r.gains = {};
        if (r.truth != null && r.truth >= 0) for (const [pid, c] of Object.entries(r.votes)) if (c == r.truth && g.players[pid]) { r.gains[pid] = 400; g.players[pid].score += 400; }
      }
      if (r.type == "rafale" && r.list[r.i].k == "proche") {
        const it = r.list[r.i]; r.gains = {}; r.bonus = {};
        const L = Object.entries(r.answers).filter(([pid, a]) => a.v != null && g.players[pid]).sort((x, y) => Math.abs(x[1].v - it.ans) - Math.abs(y[1].v - it.ans) || x[1].ms - y[1].ms);
        const P = [800, 500, 300, 150];
        L.forEach(([pid, a], k) => { const pts = (P[k] || 0) + (a.v == it.ans ? 200 : 0); if (pts) { r.gains[pid] = pts; g.players[pid].score += pts; } });
        r.prox = L.slice(0, 5).map(([pid, a]) => ({ pid, v: a.v }));
      } else if (r.type == "reflexe") {
        r.gains = {};
        const L = Object.entries(r.taps).filter(([pid, t]) => !t.early && g.players[pid]).sort((x, y) => x[1].ms - y[1].ms);
        const P = [500, 350, 250, 150];
        L.forEach(([pid], k) => { const pts = P[k] || 100; r.gains[pid] = pts; g.players[pid].score += pts; });
      } else if (r.type == "quiz" || r.type == "music" || r.type == "rafale") {
        const ok = r.type == "rafale" ? r.list[r.i].ok : r.type == "quiz" ? QUIZ[r.list[r.i]][2] : r.choices.indexOf(r.list[r.i]);
        const D = r.type == "rafale" ? RT[r.list[r.i].k] : DUR[r.type];
        r.gains = {}; r.bonus = {};
        const on = this.online();
        for (const [pid, pl] of Object.entries(g.players)) {
          const a = r.answers[pid];
          const it0 = r.type == "rafale" ? r.list[r.i] : null;
          if (a && (it0 && it0.k == "multi" ? a.mm && a.mm.join() == it0.oks.join() : a.c == ok)) {
            pl.streak = (pl.streak || 0) + 1;
            const bonus = pl.streak >= 2 ? 100 * Math.min(pl.streak - 1, 3) : 0;
            const pts = Math.round((500 + 500 * Math.max(0, 1 - a.ms / D)) / 10) * 10 + bonus;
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
    } else if (r.type == "reflexe") ok = need.every((p) => p in r.taps);
    else if (r.type == "draw") ok = need.filter((p) => p != r.drawer).every((p) => p in r.found);
    else {
      if (r.type == "music" && !r.audio) { const an = this.animPids(); need = need.filter((p) => !an.has(p)); }
      ok = need.every((p) => p in r.answers);
    }
    if (need.length && ok) { this.clear(); this.timer = setTimeout(() => this.advance(), 700); }
  }

  // Personnes pour qui on peut voter : joueurs + famille pas (encore) connectée + enfants
  cands() {
    const g = this.g, out = Object.entries(g.players).map(([pid, p]) => ({ id: pid, name: p.name, col: p.col || 0 }));
    const have = new Set(out.map((c) => c.name.toLowerCase()));
    for (const n of [...g.guests, ...(g.kids || [])]) if (!have.has(n.toLowerCase())) { have.add(n.toLowerCase()); out.push({ id: "n:" + n, name: n, col: [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS, away: 1 }); }
    return out.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }
  animPids() { const a = new Set(); for (const s of this.socks.values()) if (s.anim && s.pid) a.add(s.pid); return a; }
  arm(ms) { this.clear(); this.timer = setTimeout(() => this.advance(), Math.max(0, ms)); }
  clear() { if (this.timer) clearTimeout(this.timer); this.timer = null; }

  bcast(m, except) { const t = JSON.stringify(m); for (const s of this.socks.values()) if (s != except) try { s.ws.send(t); } catch (e) { } }
  push() { for (const s of this.socks.values()) this.send(s, this.view(s)); }

  view(s) {
    const g = this.g, on = this.online(), now = Date.now();
    const players = Object.entries(g.players).map(([pid, p]) => ({ pid, name: p.name, score: p.score, col: p.col || 0, streak: p.streak || 0, on: on.has(pid) }));
    const taken = new Set(Object.values(g.players).map((p) => p.name.toLowerCase()));
    const v = { t: "state", me: s.pid, anim: s.anim, ose: g.ose, players, podium: g.podium, r: null, guests: g.guests.map((n) => ({ n, taken: taken.has(n.toLowerCase()) })), kids: g.kids || [] };
    if (s.anim) { v.births = Object.entries(g.births || {}).map(([n, b]) => `${n} : ${String(b.d).padStart(2, "0")}/${String(b.m).padStart(2, "0")}${b.y ? "/" + b.y : ""}`).join("\n"); v.famOk = Object.keys(g.births || {}).length >= 4; }
    const r = g.round; if (!r) return v;
    const o = { type: r.type, sub: r.sub || null, n: r.i + 1, of: r.list.length, step: r.step, left: Math.max(0, r.ends - now), total: on.size };
    if (r.step == "intro") { v.r = o; return v; }
    if (r.type == "who") {
      const it = r.list[r.i]; o.kind = it.k;
      if (it.k == "who") {
        o.q = "Qui de nous " + (it.ose ? WHO_OSE : WHO)[it.i];
        const C = this.cands(), by = Object.fromEntries(C.map((x) => [x.id, x]));
        if (r.step == "q") { o.done = Object.keys(r.votes).length; o.mine = r.votes[s.pid] || null; o.cands = C; }
        else { const c = {}; for (const t of Object.values(r.votes)) c[t] = (c[t] || 0) + 1; o.res = Object.entries(c).map(([id, n]) => ({ pid: id, name: by[id]?.name || (id.startsWith("n:") ? id.slice(2) : "?"), col: by[id]?.col || 0, n })).sort((a, b) => b.n - a.n); o.votes = Object.keys(r.votes).length; }
      } else {
        const t = g.players[it.target] || { name: "?", col: 0 }, sq = it.v ? ["Est-ce que {X} " + VER[it.i], ["Oui", "Non"]] : (it.ose ? SEL_OSE : SEL)[it.i];
        o.target = it.target; o.tname = t.name; o.tcol = t.col || 0; o.q = sq[0].replace("{X}", t.name); o.choices = sq[1]; o.v = !!it.v;
        if (it.v && r.step == "res") o.gain = (r.gains || {})[s.pid] || 0;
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
    if (r.type == "rafale") {
      const it = r.list[r.i]; o.kind = it.k; o.q = it.q; o.choices = it.choices || null; o.unit = it.unit || "";
      o.done = Object.keys(r.answers).length; const a = r.answers[s.pid]; o.mine = a ? (it.k == "proche" ? a.v : it.k == "multi" ? a.mm : a.c) : null;
      if (r.step == "res") {
        o.gain = r.gains[s.pid] || 0; o.bonus = r.bonus[s.pid] || 0;
        if (it.k == "proche") { o.ans = it.ans; o.prox = r.prox.map((x) => ({ name: g.players[x.pid]?.name || "?", col: g.players[x.pid]?.col || 0, v: x.v, pts: r.gains[x.pid] || 0 })); }
        else if (it.k == "multi") o.oks = it.oks;
        else o.ok = it.ok;
      }
    }
    if (r.type == "reflexe") {
      const it = r.list[r.i]; o.done = Object.keys(r.taps).length; o.mine = r.taps[s.pid] || null;
      if (r.step == "q") { o.go = it.go; o.feints = it.feints; }
      else { o.gain = r.gains[s.pid] || 0; o.taps = Object.entries(r.taps).map(([pid, t]) => ({ name: g.players[pid]?.name || "?", col: g.players[pid]?.col || 0, ms: t.ms || null, early: !!t.early, pts: r.gains[pid] || 0 })).sort((x, y) => (x.early - y.early) || (x.ms - y.ms)); }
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
