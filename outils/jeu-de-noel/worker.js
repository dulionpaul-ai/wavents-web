// Jeu de Noël en famille : salle de jeu partagée (Cloudflare Worker + Durable Object).
// La page est servie par wavents.fr/jeu-de-noel/ ; elle se connecte ici en WebSocket.
// L'animateur se signale avec la clé HOST_KEY (secret du Worker).

// « Qui de nous… ? » : on vote pour quelqu'un.
const WHO = [];
const WHO_OSE = [];
// « Sur la sellette » : une question sur une personne ({X}), qui répond en secret ; les autres devinent.
const SEL = [
  ["Combien de fois {X} a raté son permis ?", ["Jamais", "1 fois", "2 fois", "3 fois ou plus"]],
  ["À quel âge {X} a eu son premier bisou avec la langue ?", ["Avant 12 ans", "12 à 14 ans", "15 à 17 ans", "18 ans ou plus"]],
  ["Combien de pays {X} a visités ?", ["Moins de 5", "5 à 10", "11 à 20", "Plus de 20"]],
  ["À quel âge {X} a eu son permis ?", ["Avant 19 ans", "19 ou 20 ans", "21 à 25 ans", "Après 25 ans ou pas de permis"]],
  ["Combien de voitures {X} a eues dans sa vie ?", ["0 ou 1", "2 ou 3", "4 ou 5", "6 ou plus"]],
  ["À quel âge {X} a pris l'avion pour la première fois ?", ["Avant 10 ans", "10 à 17 ans", "18 à 25 ans", "Après 25 ans ou jamais"]],
  ["Combien de fois {X} a déménagé ?", ["0 à 2", "3 à 5", "6 à 9", "10 ou plus"]],
  ["À quel âge {X} a quitté la maison de ses parents ?", ["Avant 18 ans", "18 à 20 ans", "21 à 25 ans", "Après 25 ans ou pas encore"]],
  ["Combien de fois {X} est monté dans un avion cette année ?", ["Jamais", "1 ou 2 fois", "3 à 5 fois", "Plus de 5 fois"]],
];
const SEL_OSE = [];

// [question, choix, index de la bonne réponse]
const QUIZ = [ // [question, choix, bonne réponse, public : a = anciens, j = jeunes, e = enfants, t = tous]
  ["Combien de rennes tirent le traîneau du Père Noël dans le poème classique, sans compter Rudolph ?",["6", "8", "12", "10"], 1,"e"],
  ["Qui a créé la chanson « Petit Papa Noël » en 1946 ?",["Charles Aznavour", "Tino Rossi", "Jul", "Édith Piaf"], 1,"a"],
  ["En quelle année est sorti le film « Le Père Noël est une ordure » ?",["1975", "1996", "1982", "1990"], 2,"a"],
  ["Les treize desserts de Noël sont une tradition de quelle région ?",["Bretagne", "Alsace", "Provence", "Normandie"], 2,"t"],
  ["Quel saint fête-t-on le 6 décembre ?",["Saint Glinglin", "Saint Martin", "Saint Nicolas", "Saint Étienne"], 2,"t"],
  ["Qui accompagne Saint Nicolas dans la tradition de l'Est de la France ?",["Le Père Fouettard", "Le Marchand de sable", "Le Croque-mitaine", "Le Père Lustucru"], 0,"t"],
  ["Sous quelle plante est-on censé s'embrasser ?",["Le houx", "Le chou-fleur", "Le lierre", "Le gui"], 3,"t"],
  ["Vrai ou faux : Coca-Cola a inventé le costume rouge du Père Noël.", ["Vrai", "Faux"], 1, "t"],
  ["Les santons sont des figurines de quelle région ?",["Provence", "Savoie", "Corse", "Bourgogne"], 0,"t"],
  ["« Douce nuit » a été chantée pour la première fois dans quel pays ?",["Angleterre", "Allemagne", "Autriche", "Suisse"], 2,"t"],
  ["Lequel de ces prénoms n'est PAS celui d'un Roi mage ?", ["Gaspard", "Melchior", "Balthazar", "Barnabé"], 3, "t"],
  ["Qui a composé le ballet « Casse-Noisette » ?",["Mozart", "Tchaïkovski", "Vivaldi", "David Guetta"], 1,"t"],
  ["Dans « Maman, j'ai raté l'avion ! », comment s'appelle le garçon oublié ?",["Kevin", "Brandon", "Kylian", "Tommy"], 0,"e"],
  ["Dans « Maman, j'ai raté l'avion ! », dans quelle ville part le reste de la famille ?",["Londres", "Paris", "Rome", "New York"], 1,"e"],
  ["Selon la tradition finlandaise, où habite le Père Noël ?",["En Laponie", "Au Groenland", "En Sibérie", "En Alaska"], 0,"t"],
  ["Combien de cases compte un calendrier de l'Avent classique ?",["12", "24", "25", "31"], 1,"t"],
  ["Quelle est la capitale de l'Australie ?",["Kangourou-City", "Sydney", "Melbourne", "Canberra"], 3,"t"],
  ["Quelle est la planète la plus proche du Soleil ?",["Vénus", "Mars", "Mercure", "La Lune"], 2,"t"],
  ["En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?",["1975", "1961", "1965", "1969"], 3,"t"],
  ["Quelle langue parle-t-on au Brésil ?",["Espagnol", "Italien", "Portugais", "Brésilien"], 2,"t"],
  ["Combien y a-t-il de minutes dans une journée ?",["1 240", "3 600", "1 440", "1 600"], 2,"t"],
  ["Quel est le plus long fleuve de France ?",["La Seine", "Le Rhône", "La Garonne", "La Loire"], 3,"t"],
  ["Quel est le plus haut sommet des Alpes ?",["Le Cervin", "Le mont Blanc", "La Meije", "La dune du Pilat"], 1,"t"],
  ["Combien d'étoiles y a-t-il sur le drapeau européen ?",["10", "12", "3 000", "15"], 1,"t"],
  ["Qui a écrit « Les Misérables » ?",["Émile Zola", "Victor Hugo", "Franck Dubosc", "Alexandre Dumas"], 1,"t"],
  ["Quelle est la capitale du Canada ?",["Toronto", "Montréal", "Céline-Dion-Ville", "Ottawa"], 3,"t"],
  ["Combien d'os compte le squelette d'un adulte ?",["106", "1 million", "206", "306"], 2,"t"],
  ["Quel instrument a 88 touches ?",["Le xylophone", "L'orgue de barbarie", "L'accordéon", "Le piano"], 3,"t"],
  ["Quel est le symbole chimique de l'or ?",["Go", "Or", "Ag", "Au"], 3,"t"],
  ["Dans quel pays se trouve le mont Fuji ?",["Chine", "Japon", "Népal", "Corée du Sud"], 1,"t"],
  ["Quelle ville est surnommée « la Ville rose » ?",["Toulouse", "Nice", "Marseille", "Bordeaux"], 0,"t"],
  ["Combien y a-t-il de cases sur un échiquier ?",["36", "49", "64", "100"], 2,"t"],
  ["Quel est le plus grand désert chaud du monde ?",["Gobi", "Atacama", "Kalahari", "Sahara"], 3,"t"],
  ["Qui a chanté « La Bohème » ?",["Jacques Brel", "Charles Aznavour", "Johnny Hallyday", "Georges Brassens"], 1,"a"],
  ["Combien de départements compte la France métropolitaine ?",["92", "96", "86", "101"], 1,"t"],
  ["Quel est le plus petit pays du monde ?",["Monaco", "Le Vatican", "Le Liechtenstein", "Saint-Marin"], 1,"t"],
  ["Dans quelle ville se trouve le Manneken-Pis ?",["Bruxelles", "Amsterdam", "À Pise", "Genève"], 0,"t"],
  ["Quel fleuve traverse Londres ?",["La Tatamise", "La Tamise", "Le Danube", "Le Rhin"], 1,"t"],
  ["Combien de temps met la lumière du Soleil pour arriver sur Terre ?",["8 secondes", "8 minutes", "8 heures", "Elle arrive instantanément"], 1,"t"],
  ["Combien de cœurs a une pieuvre ?",["1", "2", "3", "8"], 2,"e"],
  ["Quelle langue a le plus de locuteurs natifs au monde ?",["L'anglais", "L'espagnol", "Le mandarin", "L'hindi"], 2,"t"],
  ["Quel président de la République a été élu en 1981 ?",["Valéry Giscard d'Estaing", "François Mitterrand", "Patrick Sébastien", "Jacques Chirac"], 1,"a"],
  ["De quel pays vient la feta ?",["L'Italie", "La Grèce", "Nana Mouskouri", "La Turquie"], 1,"t"],
  ["Quelle ville accueille les Jeux olympiques d'été de 2028 ?",["Los Angeles", "Brisbane", "Tokyo", "Madrid"], 0,"j"],
  ["Combien de pays compte l'Union européenne ?",["25", "30", "27", "28"], 2,"t"],
  ["Quelle est la plus grande planète du système solaire ?",["Uranus", "Saturne", "Jupiter", "Neptune"], 2,"t"],
  ["Combien de dents a un adulte, dents de sagesse comprises ?",["28", "30", "36", "32"], 3,"t"],
  ["Dans quelle ville est né Mozart ?",["Vienne", "Salzbourg", "Prague", "Munich"], 1,"t"],
  ["Qui a écrit « Le Petit Prince » ?",["Antoine de Saint-Exupéry", "Albert Camus", "Franck Ribéry", "Jacques Prévert"], 0,"t"],
  ["Dans quel pays se trouve le Machu Picchu ?",["Le Mexique", "Le Pérou", "Le Chili", "La Bolivie"], 1,"t"],
  ["Combien de cordes a un violon ?",["4", "5", "7", "6"], 0,"t"],
  ["En quelle année le mur de Berlin est-il tombé ?",["1987", "1989", "1993", "1991"], 1,"t"],
  ["Quel navigateur a mené la première expédition autour du monde ?",["Christophe Colomb", "Magellan", "Vasco de Gama", "Le capitaine Haddock"], 1,"t"],
  ["Combien de points vaut un essai au rugby ?",["3", "7", "4", "5"], 3,"t"],
  ["Quelle est la capitale de la Turquie ?",["Istanbul", "Kebabylone", "Ankara", "Izmir"], 2,"t"],
  ["Quelle est la capitale de la Suisse ?",["Zurich", "Genève", "Berne", "Lausanne"], 2,"t"],
  ["De quel pays le kiwi (le fruit) est-il originaire ?",["La Nouvelle-Zélande", "L'Australie", "La Chine", "Le Brésil"], 2,"t"],
  ["De quelle couleur est la « boîte noire » d'un avion ?",["Noire", "Orange", "Grise", "Rouge"], 1,"t"],
  ["Combien de cases compte une grille de sudoku ?",["64", "100", "72", "81"], 3,"t"],
  ["Quel est le plus grand pays du monde par sa superficie ?",["Le Canada", "La Chine", "La Russie", "Westeros"], 2,"t"],
  ["Quel est le pays le plus peuplé du monde aujourd'hui ?",["La Chine", "L'Inde", "L'Indonésie", "Les États-Unis"], 1,"j"],
  ["Avec quel lait fait-on le roquefort ?",["De vache", "De bufflonne", "De chèvre", "De brebis"], 3,"t"],
  ["De quel poisson vient le caviar ?",["Le saumon", "L'esturgeon", "Le hareng", "Le thon"], 1,"t"],
  ["Combien de joueurs une équipe de volley a-t-elle sur le terrain ?",["5", "9", "6", "7"], 2,"t"],
  ["Combien de trous compte un parcours de golf classique ?",["9", "12", "18", "24"], 2,"t"],
  ["Sur le Tour de France, quel maillot porte le meilleur grimpeur ?",["Le vert", "Le blanc", "Le maillot à pois rouges", "Le marcel"], 2,"t"],
  ["Quel oiseau est capable de voler en arrière ?",["Le martinet", "La mésange", "Le colibri", "L'hirondelle"], 2,"t"],
  ["Combien de litres de sang a environ un adulte ?",["2", "12", "5", "8"], 2,"t"],
  ["Quel gaz compose la plus grande partie de l'air ?",["Le prout", "L'oxygène", "L'azote", "Le gaz carbonique"], 2,"t"],
  ["Combien de minutes dure une mi-temps de rugby ?",["30", "35", "45", "40"], 3,"t"],
  ["Qui a peint « Les Nymphéas » ?",["Mbappé", "Manet", "Monet", "Renoir"], 2,"t"],
  ["Qui a sculpté « Le Penseur » ?",["Nabilla", "Rodin", "Camille Claudel", "Maillol"], 1,"t"],
  ["Qui a créé Sherlock Holmes ?",["Agatha Christie", "Arthur Conan Doyle", "Edgar Allan Poe", "Jean-Pierre Foucault"], 1,"t"],
  ["Qui a écrit « Vingt mille lieues sous les mers » ?",["Le commandant Cousteau", "Victor Hugo", "Jules Verne", "Alexandre Dumas"], 2,"t"],
  ["Combien de mousquetaires suit-on dans « Les Trois Mousquetaires », d'Artagnan compris ?",["2", "3", "5", "4"], 3,"t"],
  ["Quel jour est la fête nationale belge ?",["Le 14 juillet", "Le 21 juillet", "Le 1er août", "Le 11 novembre"], 1,"t"],
  ["Dans quel pays mange-t-on traditionnellement du poulet frit KFC à Noël ?",["Les États-Unis", "Le Japon", "Le Canada", "La Corée du Sud"], 1,"t"],
  ["Quel pays offre chaque année à Londres le grand sapin de Trafalgar Square ?",["La Suède", "La Norvège", "Le Danemark", "La Finlande"], 1,"t"],
  ["Combien de pattes a un homard ?",["12", "6", "8", "10"], 3,"e"],
  ["Combien d'yeux a une abeille ?",["2", "4", "8", "5"], 3,"e"],
  ["Combien de temps dure la gestation d'un éléphant ?",["36 mois", "9 mois", "12 mois", "22 mois"], 3,"t"],
  ["En quelle année a eu lieu le premier Tour de France ?",["1889", "1903", "1921", "1936"], 1,"t"],
  ["Combien de temps a duré la guerre de Cent Ans ?",["99 ans", "130 ans", "100 ans", "116 ans"], 3,"a"],
  ["Quel roi de France était surnommé « le Bien-Aimé » ?",["Louis XIV", "Louis XV", "Louis la Brocante", "Louis XVI"], 1,"a"],
  ["Quel est le vrai prénom de Coluche ?",["Michel", "Gérard", "Jacques", "Bernard"], 0,"a"],
  ["Combien de films compte la série du « Gendarme » avec Louis de Funès ?",["4", "5", "6", "8"], 2,"a"],
  ["Quel pays a gagné le plus de Coupes du monde de football ?",["L'Allemagne", "Les Schtroumpfs", "L'Italie", "Le Brésil"], 3,"t"],
  ["Combien de fois la France a-t-elle gagné la Coupe du monde de football ?",["1", "4", "2", "3"], 2,"t"],
  ["Quel joueur a gagné Roland-Garros 14 fois ?",["Roger Federer", "Yannick Noah", "Novak Djokovic", "Rafael Nadal"], 3,"j"],
  ["Quelle est la distance d'un marathon ?",["40 km", "42,195 km", "45 km", "50 km"], 1,"t"],
  ["Combien de joueurs par équipe sur le terrain au handball ?",["5", "6", "11", "7"], 3,"t"],
  ["Quelle est la plus ancienne ville de France ?",["Marseille", "Lyon", "Arles", "Nice"], 0,"t"],
  ["Quel est le département le plus peuplé de France ?",["Le Rhône", "Paris", "Le Nord", "Les Bouches-du-Rhône"], 2,"t"],
  ["Combien de pays ont une frontière terrestre avec la France métropolitaine ?",["6", "9", "7", "8"], 3,"t"],
  ["Avec quel pays la France a-t-elle sa plus longue frontière ?",["L'Espagne", "La Belgique", "Le Brésil", "La Suisse"], 2,"t"],
  ["Combien de lettres compte l'alphabet grec ?",["28", "22", "24", "26"], 2,"t"],
  ["Combien de temps met la Lune pour faire le tour de la Terre ?",["Environ 1 semaine", "Environ 1 an", "Environ 1 mois", "Environ 6 mois"], 2,"t"],
  ["Quelle planète a le plus de lunes connues ?",["Jupiter", "Saturnin", "Saturne", "Uranus"], 2,"t"],
  ["Combien de temps peut vivre une tortue géante des Galápagos ?",["60 ans", "Plus de 100 ans", "Plus de 300 ans", "30 ans"], 1,"t"],
  ["Avec quel cépage fait-on le beaujolais ?",["Le pinot noir", "La syrah", "Le gamay", "Le merlot"], 2,"t"],
  ["Quel fromage est surnommé « le roi des fromages » ?",["Le camembert", "La Vache qui rit", "Le brie", "Le roquefort"], 2,"t"],
  ["Quelle est l'épice la plus chère du monde ?",["La vanille", "Le safran", "La poudre de perlimpinpin", "La cardamome"], 1,"t"],
  ["Qui a inventé le cinématographe ?",["Les frères Lumière", "Georges Méliès", "Steven Spielberg", "Thomas Edison"], 0,"a"],
  ["Qui a composé « La Marseillaise » ?",["Hector Berlioz", "Emmanuel Macron", "Rouget de Lisle", "Jean-Baptiste Lully"], 2,"a"],
  ["Dans quelle ville « La Marseillaise » a-t-elle été écrite ?",["Marseille", "Strasbourg", "Paris", "Lyon"], 1,"a"],
  ["Quel est le prénom du capitaine Haddock ?",["Archibald", "Albert", "Arthur", "Achille"], 0,"a"],
  ["Combien d'albums de Tintin Hergé a-t-il terminés ?",["19", "40", "23", "30"], 2,"a"],
  ["Quel est le vrai nom de Johnny Hallyday ?",["Jean-Marie Bigard", "Jean-Philippe Smet", "Claude Moine", "Jean-Pierre Hallier"], 1,"a"],
  ["En quelle année le tunnel sous la Manche a-t-il été inauguré ?",["2002", "1989", "1994", "1999"], 2,"t"],
  ["Quel compositeur était sourd à la fin de sa vie ?",["Mozart", "Beethoven", "Bach", "Chopin"], 1,"t"],
  ["Dans quel pays Chopin est-il né ?",["La France", "La Russie", "La Pologne", "L'Autriche"], 2,"t"],
  ["Quel pays a un drapeau qui n'est ni carré ni rectangulaire ?",["La Suisse", "Le Bhoutan", "Le Népal", "Le Vatican"], 2,"t"],
  ["Combien de touches noires compte un piano ?",["52", "32", "36", "40"], 2,"t"],
  ["Au Monopoly français, quelle est la rue la plus chère ?",["Avenue des Champs-Élysées", "Rue de la Soif", "Rue de la Paix", "Boulevard de la Villette"], 2,"t"],
  ["Combien de pions a chaque joueur au jeu de dames ?",["24", "12", "16", "20"], 3,"t"],
  ["Au Scrabble, combien de points vaut la lettre Z ?",["5", "8", "12", "10"], 3,"t"],
  ["Combien de cases compte le jeu de l'oie ?",["50", "63", "100", "64"], 1,"t"],
  ["Quel jour a été signé l'armistice de la Première Guerre mondiale ?",["Le 1er avril 1918", "Le 8 mai 1918", "Le 11 novembre 1918", "Le 11 novembre 1919"], 2,"a"],
  ["En quelle année les pièces et billets en euros sont-ils arrivés en France ?",["2004", "1999", "2000", "2002"], 3,"a"],
  ["Combien de francs valait un euro ?",["10 F tout rond", "Environ 5,57 F", "Environ 6,56 F", "7 F tout rond"], 2,"a"],
  ["Qui a été le premier président de la Ve République ?",["René Coty", "Charles de Gaulle", "Napoléon", "Georges Pompidou"], 1,"a"],
  ["Combien de temps dure la gestation d'une vache ?",["3 mois", "6 mois", "9 mois", "12 mois"], 2,"t"],
  ["Dans « Le Seigneur des anneaux », combien d'anneaux de pouvoir ont été donnés aux Nains ?",["3", "7", "1", "9"], 1,"j"],
  ["Comment s'appelle le chat d'Hermione dans Harry Potter ?",["Croûtard", "Pattenrond", "Garfield", "Miss Teigne"], 1,"j"],
  ["Comment s'appelle l'oncle de Simba dans « Le Roi lion » ?",["Mufasa", "Scar", "Rafiki", "Zazu"], 1,"e"],
  ["Comment s'appelle le royaume de « La Reine des neiges » ?",["Arendelle", "Corona", "Agrabah", "Atlantica"], 0,"e"],
  ["Combien de vies a un chat, selon l'expression française ?",["5", "7", "9", "12"], 1,"e"],
  ["Que veut dire « poser un lapin » ?",["Faire une blague", "Ne pas venir à un rendez-vous", "Partir sans payer", "Offrir un cadeau"], 1,"t"],
  ["Quel est le féminin de « canard » ?",["L'oie", "La canarde", "La cane", "La poule d'eau"], 2,"e"],
  ["Comment appelle-t-on le petit du lièvre ?",["Le marcassin", "Le lapereau", "Le levraut", "Le faon"], 2,"e"],
  ["Quel est le cri de la chouette ?",["Elle hulule", "Elle craquette", "Elle glatit", "Elle barrit"], 0,"e"],
  ["Dans quelle série des braqueurs portent-ils des masques de Dalí ?",["Narcos", "Lupin", "La casa de papel", "Squid Game"], 2,"t"],
  ["Dans quel pays se déroule la série « Squid Game » ?",["Le Japon", "La Chine", "La Thaïlande", "La Corée du Sud"], 3,"j"],
  ["Dans « Stranger Things », comment s'appelle le monde parallèle ?",["Le Monde à l'envers", "L'Autre Côté", "L'Australie", "La Zone"], 0,"j"],
  ["Qui joue le héros de la série « Lupin » ?",["Mister Bean", "Omar Sy", "Jean Dujardin", "Vincent Cassel"], 1,"j"],
  ["Dans la série « Mercredi », à quelle famille appartient l'héroïne ?",["La famille Addams", "La famille Groseille", "La famille Simpson", "La famille Munster"], 0,"j"],
  ["Dans quel jeu vidéo construit-on tout avec des blocs en forme de cube ?",["Fortnite", "Minecraft", "Tetris", "Roblox"], 1,"t"],
  ["Quelle chanteuse a fait le « Eras Tour » ?",["Beyoncé", "Mireille Mathieu", "Taylor Swift", "Adele"], 2,"j"],
  ["Qui chante « Djadja » ?",["Angèle", "Aya Nakamura", "Louane", "Jean-Jacques Goldman"], 1,"j"],
  ["Qui chante « Balance ton quoi » ?",["Angèle", "Zaz", "Clara Luciani", "Louane"], 0,"j"],
  ["Qui chante « Alors on danse » ?",["Stromae", "Maître Gims", "Orelsan", "Christophe Maé"], 0,"j"],
  ["Qui a allumé la vasque des Jeux olympiques de Paris 2024 ?",["Zinédine Zidane", "Mimie Mathy", "Teddy Riner et Marie-José Pérec", "Léon Marchand"], 2,"j"],
  ["Quel nageur français a gagné 4 médailles d'or aux JO de Paris 2024 ?",["Nemo", "Florent Manaudou", "Léon Marchand", "Yannick Agnel"], 2,"j"],
  ["Quel monument parisien a rouvert en décembre 2024 après un incendie ?",["Notre-Dame", "Le Sacré-Cœur", "La Sainte-Chapelle", "Le Panthéon"], 0,"j"],
  ["Quel chanteur était surnommé « le Fou chantant » ?",["Charles Trenet", "Bourvil", "Fernandel", "Jul"], 0,"a"],
  ["Qui chantait « Non, je ne regrette rien » ?",["Édith Piaf", "Dalida", "Juliette Gréco", "Barbara"], 0,"a"],
  ["Qui chantait « Ne me quitte pas » ?",["Jacques Brel", "Léo Ferré", "Jean-Claude Dusse", "Gilbert Bécaud"], 0,"a"],
  ["Quelle chanteuse a chanté « Bambino » et « Gigi l'amoroso » ?",["Dalida", "Sheila", "Mireille Mathieu", "Shakira"], 0,"a"],
  ["Que voulait dire « ORTF » ?",["Office de radiodiffusion-télévision française", "Organisation radio-télé de France", "Office royal des tartes flambées", "Office régional de télévision française"], 0,"a"],
  ["Dans quelle émission retrouvait-on Nounours, Nicolas et Pimprenelle ?",["Bonne nuit les petits", "Récré A2", "L'Île aux enfants", "Le Manège enchanté"], 0,"a"],
  ["Comment s'appelle le chien du « Manège enchanté » ?",["Pollux", "Azor", "Zébulon", "Pif"], 0,"a"],
  ["Quel film de 1966 avec Bourvil et Louis de Funès a été le plus grand succès du cinéma français pendant 30 ans ?",["Bienvenue chez les Ch'tis", "La Grande Vadrouille", "Le Corniaud", "Le Gendarme de Saint-Tropez"], 1,"t"],
  ["Quelle voiture Citroën était surnommée « la Deudeuche » ?",["La DS", "La 2 CV", "La Méhari", "La Batmobile"], 1,"a"],
  ["D'où le général de Gaulle a-t-il lancé l'appel du 18 juin 1940 ?",["Alger", "Londres", "Bordeaux", "Paris"], 1,"a"],
  ["Comment s'appelle le plombier moustachu de Nintendo ?",["Luigi", "Mario", "Wario", "José Bové"], 1,"e"],
  ["Dans « Pat' Patrouille », quel chiot est pompier ?",["Stella", "Chase", "Marcus", "Ruben"], 2,"e"],
  ["Dans « Le Monde de Nemo », quel poisson est Dory ?",["Un poisson-clown", "Un chirurgien bleu", "Un requin", "Un mérou"], 1,"e"],
  ["Comment s'appelle le cow-boy de « Toy Story » ?",["Buzz", "Woody", "Jessie", "Zig"], 1,"e"],
  ["Comment s'appelle la petite sirène de Disney ?",["Ariel", "Aurore", "Belle", "Marine Le Pen"], 0,"e"],
  ["Quel Pokémon est jaune avec des joues rouges ?",["Pikachu", "Salamèche", "Évoli", "Bulbizarre"], 0,"e"],
  ["Qui chantait « Les Feuilles mortes » ?",["Yves Montand", "Serge Reggiani", "Gilbert Bécaud", "Georges Brassens"], 0,"a"],
  ["Qui chantait « Les Copains d'abord » ?",["Jean Ferrat", "Georges Brassens", "Les Musclés", "Jacques Brel"], 1,"a"],
  ["Qui chantait « La Montagne » ?",["Heidi", "Charles Aznavour", "Michel Sardou", "Jean Ferrat"], 3,"a"],
  ["Qui chantait « Le Sud » ?",["Michel Fugain", "Michel Delpech", "Nino Ferrer", "Claude Nougaro"], 2,"a"],
  ["Qui chantait « Femme libérée » ?",["Cookie Dingler", "Gold", "Images", "Les Spice Girls"], 0,"a"],
  ["Avec « Poupée de cire, poupée de son », France Gall a gagné l'Eurovision 1965 pour quel pays ?",["La France", "Le Luxembourg", "La Belgique", "La Suisse"], 1,"a"],
  ["Qui présentait « Intervilles » avec Léon Zitrone ?",["Pierre Tchernia", "Cyril Hanouna", "Jacques Martin", "Guy Lux"], 3,"a"],
  ["Qui présentait l'émission littéraire « Apostrophes » ?",["Jacques Chancel", "Frédéric Mitterrand", "Michel Drucker", "Bernard Pivot"], 3,"a"],
  ["Quel présentateur a tenu le journal de 13 h de TF1 pendant 33 ans ?",["Yves Mourousi", "Dorothée", "Jean-Pierre Pernaut", "Patrick Poivre d'Arvor"], 2,"a"],
  ["Dans quel jeu télé fallait-il trouver un nombre avec 6 plaques, l'épreuve « Le compte est bon » ?",["Le Juste Prix", "Questions pour un champion", "Des chiffres et des lettres", "La Roue de la fortune"], 2,"a"],
  ["Dans quelle émission pour enfants vivait Casimir ?",["Le Club Dorothée", "L'Île aux enfants", "Récré A2", "Bonne nuit les petits"], 1,"a"],
  ["Quel robot géant de dessin animé japonais passait dans « Récré A2 » à la fin des années 70 ?",["Albator", "Capitaine Flam", "Goldorak", "Le Thermomix"], 2,"a"],
  ["Dans « Les Tontons flingueurs », qui joue Fernand Naudin ?",["Lino Ventura", "Francis Blanche", "Dany Boon", "Jean Gabin"], 0,"a"],
  ["Dans « Fantômas » (1964), qui joue le commissaire Juve ?",["Jean Marais", "Fernandel", "Bourvil", "Louis de Funès"], 3,"a"],
  ["Quel curé de cinéma, joué par Fernandel, parle avec le Christ ?",["Le frère Tuck", "Don Camillo", "Le pape François", "Le curé de Cucugnan"], 1,"a"],
  ["Qui est « le Grand Blond avec une chaussure noire » ?",["Gérard Depardieu", "Cendrillon", "Pierre Richard", "Jean-Paul Belmondo"], 2,"a"],
  ["Dans le premier film « Les Bronzés », dans quel pays part la bande ?",["Le Maroc", "La Grèce", "Le Sénégal", "La Côte d'Ivoire"], 3,"a"],
  ["Quel paquebot français a fait son dernier voyage en 1974 ?",["Le France", "Le pédalo", "Le Normandie", "Le Titanic"], 0,"a"],
  ["Quel avion supersonique a volé de 1976 à 2003 ?",["La Caravelle", "Le Concorde", "Le Mirage", "L'Airbus A380"], 1,"a"],
  ["Quelle Renault était surnommée « la motte de beurre » ?",["La Renault Président", "La 4L", "La R5", "La 4 CV"], 3,"a"],
  ["Qui a été élu président de la République en 1969 ?",["Valéry Giscard d'Estaing", "Alain Poher", "Georges Pompidou", "Bernard Tapie"], 2,"a"],
  ["Quel petit terminal relié au téléphone a précédé Internet en France ?",["Le Minitel", "Le Walkman", "Le pigeon voyageur", "Le Bi-Bop"], 0,"a"],
  ["Quelle chaîne de télé est née en 1984, avec son fameux décodeur ?",["La Cinq", "Canal+", "M6", "TF1"], 1,"a"],
  ["Quel casse-tête coloré a fait fureur au début des années 80 ?",["Le Tangram", "Le Rubik's Cube", "Le Simon", "Le Mastermind"], 1,"a"],
  ["Quel jeu vidéo russe de 1984 consiste à empiler des pièces qui tombent ?",["Space Invaders", "Pong", "Pac-Man", "Tetris"], 3,"a"],
  ["En quelle année Astérix est-il apparu pour la première fois ?",["1949", "1969", "52 avant J.-C.", "1959"], 3,"a"],
  ["Quel cycliste était surnommé « l'éternel second » ?",["Jacques Anquetil", "Raymond Domenech", "Bernard Hinault", "Raymond Poulidor"], 3,"a"],
  ["Quel Français a gagné 5 Tours de France entre 1978 et 1985 ?",["Laurent Fignon", "Bernard Hinault", "Raymond Poulidor", "Lance Armstrong"], 1,"a"],
  ["De quel instrument jouait Jimi Hendrix ?",["La batterie", "Le piano", "Le saxophone", "La guitare"], 3,"a"],
  ["Quel youtubeur organise la course de voitures « GP Explorer » ?",["Cyprien", "Michel Vaillant", "Inoxtag", "Squeezie"], 3,"j"],
  ["Quel youtubeur a gravi l'Everest dans le film « Kaizen » (2024) ?",["Tibo InShape", "Le yéti", "Squeezie", "Inoxtag"], 3,"j"],
  ["Quelle appli a pour logo un petit fantôme sur fond jaune ?",["TikTok", "WhatsApp", "Snapchat", "Instagram"], 2,"j"],
  ["Quel est le nom de l'assistant d'intelligence artificielle d'OpenAI ?",["R2-D2", "Siri", "ChatGPT", "Alexa"], 2,"j"],
  ["Qui a sorti l'album « Civilisation » en 2021 ?",["Orelsan", "Jules César", "Soprano", "Bigflo et Oli"], 0,"j"],
  ["Dans quelle série une Américaine part-elle travailler à Paris ?",["Call My Agent", "Gossip Girl", "Lupin", "Emily in Paris"], 3,"j"],
  ["Dans « Friends », comment s'appelle le café où se retrouve la bande ?",["Starbucks", "Central Perk", "Le Monk's", "MacLaren's"], 1,"j"],
  ["Dans « Game of Thrones », quelle famille a un loup pour emblème ?",["Les Baratheon", "Les Bisounours", "Les Lannister", "Les Stark"], 3,"j"],
  ["Dans Harry Potter, quelle maison a un serpent pour emblème ?",["Gryffondor", "Serpillière", "Serpentard", "Poufsouffle"], 2,"j"],
  ["Dans quel jeu vidéo 100 joueurs s'affrontent-ils sur une île en faisant des danses ?",["Mario Kart", "Fortnite", "Roblox", "Minecraft"], 1,"j"],
  ["Quel film a été le plus gros succès mondial de 2023 ?",["Barbie", "Oppenheimer", "Les Visiteurs 4", "Top Gun : Maverick"], 0,"j"],
  ["Qui a réalisé le film « Un p'tit truc en plus » (2024) ?",["Dany Boon", "Jamel Debbouze", "Artus", "Kev Adams"], 2,"j"],
  ["Quel footballeur français a rejoint le Real Madrid en 2024 ?",["Ousmane Dembélé", "Antoine Griezmann", "Kylian Mbappé", "Olivier Giroud"], 2,"j"],
  ["Qui a gagné le Ballon d'or 2025 ?",["Kylian Mbappé", "Ousmane Dembélé", "Lamine Yamal", "Vinícius Júnior"], 1,"j"],
  ["Quel club a gagné la Ligue des champions 2025 ?",["Le PSG", "Manchester City", "L'Inter Milan", "Le Real Madrid"], 0,"j"],
  ["Quel pays a gagné l'Euro 2024 de football ?",["L'Italie", "L'Angleterre", "La France", "L'Espagne"], 3,"j"],
  ["Quel pays a gagné la Coupe du monde de football 2022 ?",["Le Brésil", "Le Maroc", "L'Argentine", "La France"], 2,"j"],
  ["Quel tennisman espagnol a gagné Roland-Garros en 2024 et 2025 ?",["Rafael Nadal", "Carlos Alcaraz", "Jannik Sinner", "Henri Leconte"], 1,"j"],
  ["Quel basketteur français géant joue aux San Antonio Spurs ?",["Evan Fournier", "Victor Wembanyama", "Le Géant Vert", "Rudy Gobert"], 1,"j"],
  ["Quel pays organise la Coupe du monde 2026 avec le Canada et le Mexique ?",["Le Brésil", "Cuba", "Les États-Unis", "L'Argentine"], 2,"j"],
  ["Où auront lieu les Jeux olympiques d'hiver de 2030 ?",["Au Japon", "Dans les Alpes françaises", "En Suisse", "En Suède"], 1,"j"],
  ["Chez les ados, que veut dire « avoir le seum » ?",["Avoir sommeil", "Être amoureux", "Être dégoûté, en colère", "Avoir faim"], 2,"j"],
  ["Chez les ados, qu'est-ce qu'un « crush » ?",["Un béguin amoureux", "Un gros repas", "Un ennemi", "Un accident"], 0,"j"],
  ["Que veut dire « MDR » dans un message ?",["Mort de rire", "Mon dieu, rien", "Mamie Danse le Rock", "Merci du retour"], 0,"j"],
  ["Comment s'appelle l'ami tigre de Winnie l'ourson ?",["Porcinet", "Tony des Frosties", "Bourriquet", "Tigrou"], 3,"e"],
  ["Dans « Peppa Pig », quel animal est Peppa ?",["Un mouton", "Un chien", "Un cochon", "Un lapin"], 2,"e"],
  ["Comment s'appelle le chien de Tintin ?",["Pluto", "Idéfix", "Milou", "Rantanplan"], 2,"e"],
  ["Quelle couleur obtient-on en mélangeant le bleu et le jaune ?",["Le marron", "Le violet", "Le vert", "L'orange"], 2,"e"],
  ["Combien de pattes a une araignée ?",["6", "12", "10", "8"], 3,"e"],
  ["Quel est le plus grand animal du monde ?",["Le requin blanc", "L'éléphant", "Teddy Riner", "La baleine bleue"], 3,"e"],
  ["Quel est l'animal le plus rapide sur terre ?",["Le lion", "Le guépard", "L'autruche", "Michel Drucker"], 1,"e"],
  ["Lequel de ces animaux est un mammifère ?",["Le requin", "Le thon", "Le dauphin", "La pieuvre"], 2,"e"],
  ["Dans « Cars », comment s'appelle la voiture de course rouge ?",["Sally", "Doc Hudson", "Flash McQueen", "Martin"], 2,"e"],
  ["Dans « Shrek », quel animal est le meilleur ami de Shrek ?",["Un chat", "Un cheval", "Un âne", "Un dragon"], 2,"e"],
  ["Quelle princesse perd sa pantoufle de verre ?",["Kim Kardashian", "Blanche-Neige", "La Belle au bois dormant", "Cendrillon"], 3,"e"],
  ["Combien de nains vivent avec Blanche-Neige ?",["5", "6", "7", "8"], 2,"e"],
  ["Dans « Moi, moche et méchant », comment s'appelle le méchant qui adopte trois filles ?",["Kevin", "Nefario", "Gru", "Vector"], 2,"e"],
  ["Comment s'appelle le hérisson bleu des jeux vidéo ?",["Sonic", "Hérisson Ford", "Tails", "Yoshi"], 0,"e"],
  ["Comment s'appelle le rat cuisinier de « Ratatouille » ?",["Philippe Etchebest", "Linguini", "Rémy", "Gusteau"], 2,"e"],
  ["Dans « Encanto », quel est le don de Luisa ?",["Parler aux animaux", "Guérir avec la cuisine", "Changer d'apparence", "Une force incroyable"], 3,"e"],
  ["Dans « Vice-Versa », quelle émotion est toute bleue ?",["Tristesse", "Joie", "Peur", "Colère"], 0,"e"],
  ["Dans « Lilo et Stitch », quel numéro d'expérience porte Stitch ?",["404", "101", "626", "007"], 2,"e"],
  ["Où habite Bob l'éponge ?",["Arendelle", "Le Pays imaginaire", "L'Atlantide", "Bikini Bottom"], 3,"e"],
  ["Combien de couleurs compte un arc-en-ciel ?",["6", "9", "5", "7"], 3,"e"],
  ["Quelle planète est surnommée « la planète rouge » ?",["Jupiter", "Saturne", "Vénus", "Mars"], 3,"e"],
  ["Quel animal est le symbole de la France ?",["Le lion", "L'ours", "L'aigle", "Le coq"], 3,"e"],
  ["Que trouve-t-on caché dans la galette des rois ?",["Une fève", "Une pièce", "Une bague", "Une noisette"], 0,"e"],
  ["Que veut dire « tomber dans les pommes » ?",["S'évanouir", "Faire une chute", "Manger trop", "Avoir de la chance"], 0,"e"],
  ["Combien de branches a un flocon de neige ?",["5", "8", "6", "4"], 2,"e"],
  ["Comment dit-on « Joyeux Noël » en espagnol ?",["Frohe Weihnachten", "Bom Natal", "Feliz Navidad", "Buon Natale"], 2,"e"],
  ["Avec quel fruit fait-on le guacamole ?",["L'avocat", "Le citron vert", "La tomate", "Le notaire"], 0,"e"],
  ["Quel est le plus grand océan du monde ?",["L'océan Indien", "L'Atlantique", "Le Pacifique", "L'Arctique"], 2,"t"],
  ["Quelle est la capitale du Maroc ?",["Marrakech", "Fès", "Rabat", "Casablanca"], 2,"t"],
  ["Quelle est la capitale de la Nouvelle-Zélande ?",["Christchurch", "Wellington", "Hobbitebourg", "Auckland"], 1,"t"],
  ["Quelle est la capitale de l'Écosse ?",["Dublin", "Glasgow", "Édimbourg", "Aberdeen"], 2,"t"],
  ["Dans quel pays se trouve Tombouctou ?",["Le Niger", "Le Sénégal", "Le Mali", "Nulle part, c'est une expression"], 2,"t"],
  ["Quel pays a pour capitale Oslo ?",["La Finlande", "La Norvège", "Le Danemark", "La Suède"], 1,"t"],
  ["Quelle est la monnaie du Japon ?",["Le won", "Le yen", "Le yuan", "Le dong"], 1,"t"],
  ["Dans quelle chaîne de montagnes se trouve l'Everest ?",["L'Atlas", "Les Rocheuses", "L'Himalaya", "Les Andes"], 2,"t"],
  ["Quel fleuve rejoint la Saône à Lyon ?",["La Seine", "Le Rhône", "La Garonne", "La Loire"], 1,"t"],
  ["Quelle île est surnommée « l'île de Beauté » ?",["La Réunion", "Belle-Île", "L'Île aux enfants", "La Corse"], 3,"t"],
  ["Dans quelle ville siège le Parlement européen ?",["La Haye", "Strasbourg", "Genève", "Luxembourg"], 1,"t"],
  ["Combien de régions compte la France métropolitaine ?",["22", "18", "12", "13"], 3,"t"],
  ["Quelle ville a le plus ancien marché de Noël de France ?",["Lyon", "Lille", "Colmar", "Strasbourg"], 3,"t"],
  ["Dans quel pays le Père Noël s'appelle-t-il « Babbo Natale » ?",["La Grèce", "L'Italie", "L'Espagne", "Le Portugal"], 1,"t"],
  ["Quel jour fête-t-on traditionnellement l'Épiphanie ?",["Le 2 février", "Le 25 décembre", "Le 6 janvier", "Le 1er janvier"], 2,"t"],
  ["Quel fromage met-on dans la tartiflette ?",["Le reblochon", "Le beaufort", "La raclette", "Le comté"], 0,"t"],
  ["De quelle ville vient la bouillabaisse ?",["Sète", "Nice", "Toulon", "Marseille"], 3,"t"],
  ["Le cassoulet est une spécialité de quelle région ?",["Le Sud-Ouest", "La Bretagne", "L'Alsace", "La Normandie"], 0,"t"],
  ["Quel conifère perd ses aiguilles en hiver ?",["Le sapin", "Le pin", "Le mélèze", "L'épicéa"], 2,"t"],
  ["Qui a peint « La Nuit étoilée » ?",["Edgar Degas", "Claude Monet", "Kev Adams", "Vincent Van Gogh"], 3,"t"],
  ["Qui a peint « Guernica » ?",["Henri Matisse", "Christian Clavier", "Joan Miró", "Pablo Picasso"], 3,"t"],
  ["Qui a écrit « Germinal » ?",["Gustave Flaubert", "Émile Zola", "Victor Hugo", "Honoré de Balzac"], 1,"t"],
  ["Qui a écrit « Les Fleurs du mal » ?",["Paul Verlaine", "Arthur Rimbaud", "Interflora", "Charles Baudelaire"], 3,"t"],
  ["Qui a écrit « L'Étranger » ?",["Marcel Pagnol", "Jean-Paul Sartre", "André Gide", "Albert Camus"], 3,"t"],
  ["Qui a créé le personnage d'Arsène Lupin ?",["Jules Verne", "Omar Sy", "Maurice Leblanc", "Gaston Leroux"], 2,"t"],
  ["Qui a écrit « Le Comte de Monte-Cristo » ?",["Cristiano Ronaldo", "Victor Hugo", "Jules Verne", "Alexandre Dumas"], 3,"t"],
  ["Qui a composé « Les Quatre Saisons » ?",["Météo France", "Bach", "Vivaldi", "Mozart"], 2,"t"],
  ["Qui a composé le « Boléro » ?",["DJ Snake", "Georges Bizet", "Maurice Ravel", "Erik Satie"], 2,"t"],
  ["Combien de symphonies Beethoven a-t-il composées ?",["5", "12", "9", "41"], 2,"t"],
  ["De quel instrument jouait Miles Davis ?",["La trompette", "La contrebasse", "Le piano", "Le saxophone"], 0,"t"],
  ["Quel organe produit l'insuline ?",["L'estomac", "Les reins", "Le foie", "Le pancréas"], 3,"t"],
  ["Quel est le plus grand organe du corps humain ?",["Le foie", "La langue de belle-mère", "La peau", "L'intestin"], 2,"t"],
  ["Combien de chromosomes possède un être humain ?",["48", "64", "23", "46"], 3,"t"],
  ["Quel métal est liquide à température ambiante ?",["Le mercure", "Le plomb", "L'étain", "L'aluminium"], 0,"t"],
  ["Quel gaz les plantes absorbent-elles pour vivre ?",["L'azote", "Le gaz carbonique", "L'hélium", "L'oxygène"], 1,"t"],
  ["Quelle reine a régné 70 ans sur le Royaume-Uni ?",["Victoria", "Élisabeth II", "Anne", "La Reine des neiges"], 1,"t"],
  ["Quel roi a fait construire le château de Versailles ?",["Louis de Funès", "Louis XVI", "Louis XIV", "Louis XIII"], 2,"t"],
  ["En quelle année a eu lieu la prise de la Bastille ?",["1776", "1804", "1789", "1793"], 2,"t"],
  ["Sur quelle île Napoléon est-il mort ?",["La Corse", "Sur l'île de Koh-Lanta", "Sainte-Hélène", "L'île d'Elbe"], 2,"t"],
  ["Quelle bataille Napoléon a-t-il perdue en 1815 ?",["Trafalgar", "Waterpolo", "Waterloo", "Austerlitz"], 2,"t"],
  ["Dans quelle ville Jeanne d'Arc a-t-elle été brûlée ?", ["Rouen", "Paris", "Orléans", "Reims"], 0, "t"],
  ["Quel pharaon a un tombeau découvert presque intact en 1922 ?",["Elvis Presley", "Toutânkhamon", "Ramsès II", "Akhenaton"], 1,"t"],
  ["Quel pays a offert la statue de la Liberté aux États-Unis ?",["L'Espagne", "Le Royaume-Uni", "La France", "L'Italie"], 2,"t"],
  ["Qui a dit « Je pense, donc je suis » ?",["Voltaire", "Pascal", "Jean-Claude Van Damme", "Descartes"], 3,"t"],
  ["Combien de cartes compte un jeu de belote ?",["40", "52", "32", "54"], 2,"t"],
  ["Au tarot, combien y a-t-il d'atouts, sans compter l'Excuse ?",["20", "21", "14", "22"], 1,"t"],
  ["Que vaut le chiffre romain L ?",["100", "Taille L", "500", "50"], 3,"t"],
  ["Combien de jours compte février une année bissextile ?",["30", "31", "28", "29"], 3,"t"],
  ["Combien de joueurs une équipe de basket a-t-elle sur le terrain ?",["6", "5", "11", "7"], 1,"t"],
  ["Dans quel sport utilise-t-on un volant ?",["Le badminton", "La Formule 1", "Le tennis de table", "Le squash"], 0,"t"],
  ["En Grand Chelem, combien de sets un homme doit-il gagner pour remporter un match ?",["2", "4", "3", "5"], 2,"t"],
  ["Quel animal est le logo de la marque Lacoste ?",["Le serpent", "Le dahu", "Le lézard", "Le crocodile"], 3,"t"],
  ["Que veut dire « avoir le cafard » ?",["Avoir faim", "Être sale", "Être triste", "Avoir peur"], 2,"t"],
  ["Que veut dire « coûter les yeux de la tête » ?",["Coûter très cher", "Faire mal", "Être difficile à voir", "Être fatigant"], 0,"t"],
  ["Chez les jeunes, que veut dire « J'suis en goumin » ?",["J'ai trop mangé", "J'ai un chagrin d'amour", "Je suis en vacances", "Je suis malade"], 1,"j"],
  ["Chez les jeunes, que veut dire « C'est mon pain » ?",["Mon meilleur ami", "Mon goûter", "La personne qui me plaît", "Mon patron"], 2,"j"],
  ["Chez les jeunes, que veut dire « La boulangerie est ouverte » ?",["Il y a plein de beaux gosses ici", "Il est l'heure de manger", "La fête commence", "C'est les soldes"], 0,"j"],
  ["Chez les jeunes, qu'est-ce qu'un « pain perdu » ?",["Un ami perdu de vue", "Un téléphone cassé", "Un pari raté", "Un ex qu'on regrette"], 3,"j"],
  ["Chez les jeunes, que veut dire « Il a perdu 1000 d'aura » ?",["Il a perdu à un jeu vidéo", "Il s'est ridiculisé", "Il a perdu ses lunettes", "Il est fatigué"], 1,"j"],
  ["Chez les anciens, que voulait dire « C'est bath ! » ?",["Il fait trop chaud", "C'est l'heure du bain", "C'est chouette", "C'est trop cher"], 2,"a"],
  ["Chez les anciens, que voulait dire « Elle a fait tapisserie » au bal ?",["Elle a décoré la salle", "Personne ne l'a invitée à danser", "Elle a cousu toute la nuit", "Elle s'est endormie sur une chaise"], 1,"a"],
  ["Depuis le 17 décembre 2026, quelle est la 3e ville de France par le nombre d'habitants, après Paris et Marseille ?",["Lyon", "Toulouse", "Nice", "Bordeaux"], 1,"t"],
];

// Blind test : extrait Deezer de 30 s joué sur le téléphone de l'animateur. [titre, artiste, id Deezer]
// Année de sortie (seulement quand elle est sûre) : index dans MUSIC -> année
const MUSYEAR = {0: 1994, 1: 1984, 2: 1946, 3: 1957, 5: 1970, 6: 1958, 7: 2014, 8: 2013, 9: 1994, 10: 1986, 11: 1969, 12: 1978, 13: 1965, 14: 1967, 15: 1981, 18: 2009, 19: 2010, 20: 2013, 21: 2018, 23: 2018, 24: 2013, 25: 1985, 26: 1982, 27: 1987, 28: 1981, 29: 1986, 30: 1987, 32: 1976, 33: 1975, 34: 1978, 35: 1982, 36: 2013, 37: 2017, 38: 2014, 39: 2017, 40: 2012, 42: 1964, 43: 1980, 45: 1998, 46: 1977, 47: 1995, 48: 2023, 49: 2019, 50: 1961, 51: 1962, 52: 1964, 53: 1968, 54: 1966, 55: 1977, 56: 1978, 57: 1977, 58: 1976, 59: 1978, 60: 1979, 61: 1984, 62: 1985, 63: 1986, 64: 1986, 65: 1983, 66: 1985, 67: 1988, 68: 1996, 69: 1998, 70: 1997, 72: 1999, 73: 1998, 74: 1997, 75: 2006, 76: 2009, 77: 2001, 78: 2007, 79: 2004, 80: 2000, 81: 2015, 82: 2015, 83: 2014, 84: 2010, 85: 2020, 86: 2022, 89: 2024, 90: 2024};
const MUSIC = [ // [titre, artiste, id Deezer, époque : A ≤ 1969, B 70-80, C 90-2000, D 2010+]
  ["All I Want for Christmas Is You", "Mariah Carey", 62710442, "C"],
  ["Last Christmas", "Wham!", 1036586, "B"],
  ["Petit Papa Noël", "Tino Rossi", 3104809, "A"],
  ["Jingle Bell Rock", "Bobby Helms", 24136701, "A"],
  ["Let It Snow!", "Dean Martin", 4304510, "A"],
  ["Feliz Navidad", "José Feliciano", 991049, "B"],
  ["Rockin' Around the Christmas Tree", "Brenda Lee", 593706102, "A"],
  ["Santa Tell Me", "Ariana Grande", 90728983, "D"],
  ["Libérée, délivrée", "La Reine des neiges", 72427143, "D"],
  ["Hakuna Matata", "Le Roi lion", 24307621, "C"],
  ["Je te promets", "Johnny Hallyday", 2308590, "B"],
  ["Les Champs-Élysées", "Joe Dassin", 561685, "A"],
  ["Alexandrie Alexandra", "Claude François", 793796, "B"],
  ["La Bohème", "Charles Aznavour", 3413187, "A"],
  ["Comme d'habitude", "Claude François", 1090312, "A"],
  ["Les Lacs du Connemara", "Michel Sardou", 882920, "B"],
  ["Femme like U", "K-Maro", 2165492407, "C"],
  ["Tous les mêmes", "Stromae", 1910408597, "D"],
  ["Alors on danse", "Stromae", 6297555, "C"],
  ["Je veux", "Zaz", 17199784, "D"],
  ["Dernière danse", "Indila", 74427067, "D"],
  ["Djadja", "Aya Nakamura", 576851222, "D"],
  ["Balance ton quoi", "Angèle", 546875572, "D"],
  ["Tout oublier", "Angèle", 546875592, "D"],
  ["Papaoutai", "Stromae", 67234288, "D"],
  ["Mistral gagnant", "Renaud", 5151905, "B"],
  ["L'Aventurier", "Indochine", 1132150, "B"],
  ["Ella, elle l'a", "France Gall", 46251471, "B"],
  ["Résiste", "France Gall", 46307001, "B"],
  ["Les Démons de minuit", "Images", 4108057, "B"],
  ["Joe le taxi", "Vanessa Paradis", 2202840, "B"],
  ["Billie Jean", "Michael Jackson", 4603408, "B"],
  ["Dancing Queen", "ABBA", 884025, "B"],
  ["Bohemian Rhapsody", "Queen", 4091937401, "B"],
  ["I Will Survive", "Gloria Gaynor", 975366, "B"],
  ["Africa", "Toto", 1079668, "B"],
  ["Happy", "Pharrell Williams", 701326562, "D"],
  ["Shape of You", "Ed Sheeran", 139470659, "D"],
  ["Uptown Funk", "Mark Ronson et Bruno Mars", 92734438, "D"],
  ["Despacito", "Luis Fonsi", 623698142, "D"],
  ["Gangnam Style", "PSY", 60726278, "D"],
  ["Macarena", "Los del Río", 990761, "C"],
  ["Laisse tomber les filles", "France Gall", 110873534, "A"],
  ["La Danse des canards", "J.J. Lionel", 254954, "B"],
  ["Le Lion est mort ce soir", "Pow Wow", 2149986, "C"],
  ["Tomber la chemise", "Zebda", 2277531, "C"],
  ["Je l'aime à mourir", "Francis Cabrel", 72064735, "B"],
  ["Pour que tu m'aimes encore", "Céline Dion", 13163980, "C"],
  ["Flowers", "Miley Cyrus", 2105158337, "D"],
  ["Blinding Lights", "The Weeknd", 908604612, "D"],
  ["Retiens la nuit", "Johnny Hallyday", 2178419, "A"],
  ["Tous les garçons et les filles", "Françoise Hardy", 540002, "A"],
  ["La plus belle pour aller danser", "Sylvie Vartan", 3819673981, "A"],
  ["Hey Jude", "The Beatles", 116348632, "A"],
  ["Et moi, et moi, et moi", "Jacques Dutronc", 539703, "A"],
  ["Lettre à France", "Michel Polnareff", 1117105, "B"],
  ["En chantant", "Michel Sardou", 908789, "B"],
  ["Stayin' Alive", "Bee Gees", 139138743, "B"],
  ["Daddy Cool", "Boney M.", 364951, "B"],
  ["Y.M.C.A.", "Village People", 436646702, "B"],
  ["Born to Be Alive", "Patrick Hernandez", 4077573, "B"],
  ["Quand la musique est bonne", "Jean-Jacques Goldman", 7120489, "B"],
  ["L'Aziza", "Daniel Balavoine", 886349, "B"],
  ["Voyage, voyage", "Desireless", 4298172, "B"],
  ["The Final Countdown", "Europe", 858371, "B"],
  ["Girls Just Want to Have Fun", "Cyndi Lauper", 72194071, "B"],
  ["Capitaine abandonné", "Gold", 3785977732, "B"],
  ["Nuit de folie", "Début de Soirée", 14515358, "B"],
  ["Wannabe", "Spice Girls", 3133738, "C"],
  ["...Baby One More Time", "Britney Spears", 540175, "C"],
  ["Savoir aimer", "Florent Pagny", 984192, "C"],
  ["Lucie", "Pascal Obispo", 3471092231, "C"],
  ["Mambo No. 5", "Lou Bega", 434625962, "C"],
  ["La tribu de Dana", "Manau", 2150228, "C"],
  ["Je danse le mia", "IAM", 91045659, "C"],
  ["Hips Don't Lie", "Shakira", 3389132901, "C"],
  ["I Gotta Feeling", "The Black Eyed Peas", 7706035, "C"],
  ["Près de moi", "Lorie", 2522542371, "C"],
  ["On s'attache", "Christophe Maé", 790933, "C"],
  ["Ma philosophie", "Amel Bent", 565420, "C"],
  ["One More Time", "Daft Punk", 3135553, "C"],
  ["Est-ce que tu m'aimes ?", "Maître Gims", 106095086, "D"],
  ["Jour 1", "Louane", 91018661, "D"],
  ["Andalouse", "Kendji Girac", 98356864, "D"],
  ["Rolling in the Deep", "Adele", 1174602992, "D"],
  ["Levitating", "Dua Lipa", 1124841682, "D"],
  ["As It Was", "Harry Styles", 1703487577, "D"],
  ["Popcorn salé", "Santa", 1682630947, "D"],
  ["Mon amour", "Slimane", 2530801451, "D"],
  ["Beautiful Things", "Benson Boone", 2704682202, "D"],
  ["Die With A Smile", "Lady Gaga", 2947516331, "D"],
  ["Bouge de là", "MC Solaar", 249492, "C"],
];
// Fausses réponses choisies à la main pour chaque chanson : chanteurs du même style et de la même époque, titres qui pourraient coller
const DECOYS = {"All I Want for Christmas Is You": [["Whitney Houston", "Céline Dion", "Christina Aguilera"], ["Last Christmas", "Santa Tell Me", "Underneath the Tree"]], "Last Christmas": [["Spandau Ballet", "Duran Duran", "Tears for Fears"], ["Do They Know It's Christmas?", "Driving Home for Christmas", "All I Want for Christmas Is You"]], "Petit Papa Noël": [["Luis Mariano", "Charles Trenet", "Bourvil"], ["Vive le vent", "Mon beau sapin", "Douce nuit"]], "Jingle Bell Rock": [["Elvis Presley", "Bing Crosby", "Chuck Berry"], ["Rockin' Around the Christmas Tree", "Run Rudolph Run", "Blue Christmas"]], "Let It Snow!": [["Frank Sinatra", "Bing Crosby", "Nat King Cole"], ["White Christmas", "Winter Wonderland", "Baby, It's Cold Outside"]], "Feliz Navidad": [["Julio Iglesias", "Gipsy Kings", "Ricky Martin"], ["La Bamba", "Bamboléo", "Guantanamera"]], "Rockin' Around the Christmas Tree": [["Connie Francis", "Patsy Cline", "Wanda Jackson"], ["Jingle Bell Rock", "Run Rudolph Run", "Rudolph the Red-Nosed Reindeer"]], "Santa Tell Me": [["Sabrina Carpenter", "Selena Gomez", "Dua Lipa"], ["Mistletoe", "Underneath the Tree", "All I Want for Christmas Is You"]], "Libérée, délivrée": [["Raiponce", "La Petite Sirène", "Vaiana"], ["Je voudrais un bonhomme de neige", "Le Bleu lumière", "Ce rêve bleu"]], "Hakuna Matata": [["Le Livre de la jungle", "Aladdin", "Tarzan"], ["Il en faut peu pour être heureux", "L'Histoire de la vie", "Je voudrais déjà être roi"]], "Je te promets": [["Eddy Mitchell", "Michel Sardou", "Jean-Jacques Goldman"], ["Quelque chose de Tennessee", "Que je t'aime", "Envole-moi"]], "Les Champs-Élysées": [["Claude François", "Gilbert Bécaud", "Hugues Aufray"], ["L'Été indien", "Et si tu n'existais pas", "Salut les amoureux"]], "Alexandrie Alexandra": [["Michel Sardou", "Joe Dassin", "Mike Brant"], ["Le Lundi au soleil", "Magnolias for Ever", "Cette année-là"]], "La Bohème": [["Gilbert Bécaud", "Jacques Brel", "Charles Trenet"], ["Emmenez-moi", "Hier encore", "Les Comédiens"]], "Comme d'habitude": [["Joe Dassin", "Michel Sardou", "Hervé Vilard"], ["Belles ! Belles ! Belles !", "Le Téléphone pleure", "Si j'avais un marteau"]], "Les Lacs du Connemara": [["Johnny Hallyday", "Michel Delpech", "Julien Clerc"], ["La Maladie d'amour", "Être une femme", "Les Vieux Mariés"]], "Femme like U": [["Corneille", "Lord Kossity", "Matt Houston"], ["Crazy", "Ces soirées-là", "Laisse-les kouma"]], "Tous les mêmes": [["Maître Gims", "Orelsan", "Black M"], ["Formidable", "Ta fête", "Carmen"]], "Alors on danse": [["Bob Sinclar", "Martin Solveig", "David Guetta"], ["Papaoutai", "Formidable", "Love Generation"]], "Je veux": [["Olivia Ruiz", "Camille", "Joyce Jonathan"], ["On ira", "Éblouie par la nuit", "La Femme chocolat"]], "Dernière danse": [["Zaz", "Louane", "Tal"], ["Tourner dans le vide", "S.O.S", "Mini World"]], "Djadja": [["Wejdene", "Vitaa", "Shy'm"], ["Pookie", "Copines", "Comportement"]], "Balance ton quoi": [["Clara Luciani", "Louane", "Pomme"], ["Tout oublier", "Bruxelles je t'aime", "La Grenade"]], "Tout oublier": [["Clara Luciani", "Louane", "Pomme"], ["Balance ton quoi", "La Loi de Murphy", "Ta reine"]], "Papaoutai": [["Maître Gims", "Black M", "Soprano"], ["Formidable", "Alors on danse", "Bella"]], "Mistral gagnant": [["Alain Souchon", "Laurent Voulzy", "Francis Cabrel"], ["Morgane de toi", "Foule sentimentale", "La Corrida"]], "L'Aventurier": [["Téléphone", "Noir Désir", "Les Rita Mitsouko"], ["3e sexe", "Un autre monde", "Marcia Baila"]], "Ella, elle l'a": [["Véronique Sanson", "Sheila", "Jeanne Mas"], ["Résiste", "Évidemment", "Toute première fois"]], "Résiste": [["Véronique Sanson", "Jeanne Mas", "Mylène Farmer"], ["Ella, elle l'a", "Il jouait du piano debout", "Babacar"]], "Les Démons de minuit": [["Gold", "Début de Soirée", "Partenaire Particulier"], ["Capitaine abandonné", "Nuit de folie", "Voyage, voyage"]], "Joe le taxi": [["Lio", "Jeanne Mas", "Elsa"], ["Banana Split", "Toute première fois", "Be My Baby"]], "Billie Jean": [["Prince", "Lionel Richie", "Stevie Wonder"], ["Beat It", "Thriller", "Bad"]], "Dancing Queen": [["Boney M.", "Bee Gees", "Fleetwood Mac"], ["Mamma Mia", "Gimme! Gimme! Gimme!", "Waterloo"]], "Bohemian Rhapsody": [["David Bowie", "Elton John", "Pink Floyd"], ["We Will Rock You", "Don't Stop Me Now", "Another One Bites the Dust"]], "I Will Survive": [["Donna Summer", "Diana Ross", "Tina Turner"], ["Hot Stuff", "I'm Coming Out", "Le Freak"]], "Africa": [["Journey", "Foreigner", "Dire Straits"], ["Rosanna", "Don't Stop Believin'", "Sultans of Swing"]], "Happy": [["Bruno Mars", "Justin Timberlake", "Daft Punk"], ["Get Lucky", "Can't Stop the Feeling!", "Uptown Funk"]], "Shape of You": [["Shawn Mendes", "Lewis Capaldi", "Sam Smith"], ["Perfect", "Thinking Out Loud", "Bad Habits"]], "Uptown Funk": [["Pharrell Williams", "Justin Timberlake", "Daft Punk"], ["24K Magic", "Treasure", "Get Lucky"]], "Despacito": [["Enrique Iglesias", "J Balvin", "Daddy Yankee"], ["Bailando", "Mi Gente", "Gasolina"]], "Gangnam Style": [["BTS", "Big Bang", "LMFAO"], ["Gentleman", "Dynamite", "Call Me Maybe"]], "Macarena": [["Lou Bega", "Ricky Martin", "Gipsy Kings"], ["Aserejé", "La Lambada", "Bamboléo"]], "Laisse tomber les filles": [["Sylvie Vartan", "Françoise Hardy", "Sheila"], ["Poupée de cire, poupée de son", "Sacré Charlemagne", "L'École est finie"]], "La Danse des canards": [["Patrick Sébastien", "Henri Dès", "Carlos"], ["La Chenille", "Le Petit Bonhomme en mousse", "Big Bisou"]], "Le Lion est mort ce soir": [["Les Forbans", "Les Poppys", "Henri Salvador"], ["Le Chat", "Le Loup, la biche et le chevalier", "Bambino"]], "Tomber la chemise": [["Manu Chao", "Les Négresses Vertes", "Tryo"], ["Bonjour", "Motivés", "L'Hymne de nos campagnes"]], "Je l'aime à mourir": [["Alain Souchon", "Renaud", "Yves Duteil"], ["Petite Marie", "La Corrida", "Prendre un enfant"]], "Pour que tu m'aimes encore": [["Lara Fabian", "Patricia Kaas", "Hélène Ségara"], ["S'il suffisait d'aimer", "Je t'aime", "Il y a trop de gens qui t'aiment"]], "Flowers": [["Taylor Swift", "Selena Gomez", "Dua Lipa"], ["Wrecking Ball", "Anti-Hero", "Unholy"]], "Blinding Lights": [["Bruno Mars", "Post Malone", "Drake"], ["Save Your Tears", "Starboy", "Circles"]], "Retiens la nuit": [["Eddy Mitchell", "Richard Anthony", "Claude François"], ["Da dou ron ron", "Noir c'est noir", "Pour moi la vie va commencer"]], "Tous les garçons et les filles": [["Sylvie Vartan", "Sheila", "France Gall"], ["Le Temps de l'amour", "Comment te dire adieu", "L'École est finie"]], "La plus belle pour aller danser": [["Françoise Hardy", "Sheila", "Dalida"], ["Comme un garçon", "Le Temps de l'amour", "Bambino"]], "Hey Jude": [["The Rolling Stones", "The Beach Boys", "The Kinks"], ["Let It Be", "Yesterday", "Imagine"]], "Et moi, et moi, et moi": [["Serge Gainsbourg", "Antoine", "Eddy Mitchell"], ["Les Cactus", "Il est cinq heures, Paris s'éveille", "Le Poinçonneur des Lilas"]], "Lettre à France": [["Christophe", "Julien Clerc", "Michel Berger"], ["On ira tous au paradis", "Aline", "Ma maison c'est ta maison"]], "En chantant": [["Michel Delpech", "Joe Dassin", "Julien Clerc"], ["Pour un flirt", "Le France", "La Java de Broadway"]], "Stayin' Alive": [["Earth, Wind & Fire", "KC and the Sunshine Band", "Kool & the Gang"], ["Night Fever", "How Deep Is Your Love", "September"]], "Daddy Cool": [["ABBA", "Village People", "Gibson Brothers"], ["Rasputin", "Rivers of Babylon", "Ma Baker"]], "Y.M.C.A.": [["Boney M.", "Gibson Brothers", "Bee Gees"], ["In the Navy", "Go West", "Macho Man"]], "Born to Be Alive": [["Cerrone", "Claude François", "Gibson Brothers"], ["Supernature", "Cuba", "Ring My Bell"]], "Quand la musique est bonne": [["Daniel Balavoine", "Michel Berger", "Francis Cabrel"], ["Je te donne", "Envole-moi", "Je marche seul"]], "L'Aziza": [["Jean-Jacques Goldman", "Michel Berger", "Alain Souchon"], ["Le Chanteur", "SOS d'un terrien en détresse", "Tous les cris les S.O.S."]], "Voyage, voyage": [["Jeanne Mas", "Mylène Farmer", "Elsa"], ["Toute première fois", "Libertine", "Femme libérée"]], "The Final Countdown": [["Bon Jovi", "Survivor", "Scorpions"], ["Livin' on a Prayer", "Eye of the Tiger", "Wind of Change"]], "Girls Just Want to Have Fun": [["Madonna", "Kim Wilde", "Blondie"], ["Like a Virgin", "Time After Time", "Holiday"]], "Capitaine abandonné": [["Images", "Début de Soirée", "Indochine"], ["Plus près des étoiles", "Les Démons de minuit", "Nuit de folie"]], "Nuit de folie": [["Images", "Gold", "Partenaire Particulier"], ["La Vie la nuit", "Les Démons de minuit", "Ouragan"]], "Wannabe": [["All Saints", "Destiny's Child", "Sugababes"], ["Spice Up Your Life", "Say You'll Be There", "Everybody (Backstreet's Back)"]], "...Baby One More Time": [["Christina Aguilera", "Jessica Simpson", "Mandy Moore"], ["Oops!... I Did It Again", "Toxic", "Genie in a Bottle"]], "Savoir aimer": [["Garou", "Patrick Bruel", "Pascal Obispo"], ["Ma liberté de penser", "Caruso", "Seul"]], "Lucie": [["Florent Pagny", "Patrick Bruel", "Marc Lavoine"], ["Fan", "Tombé pour elle", "Casser la voix"]], "Mambo No. 5": [["Ricky Martin", "Enrique Iglesias", "Gipsy Kings"], ["Livin' la Vida Loca", "Aserejé", "Bailamos"]], "La tribu de Dana": [["Tryo", "Zebda", "Alan Stivell"], ["Mais qui est la belette ?", "L'Hymne de nos campagnes", "Tomber la chemise"]], "Je danse le mia": [["NTM", "MC Solaar", "Alliance Ethnik"], ["Demain c'est loin", "Petit frère", "Simple et funky"]], "Hips Don't Lie": [["Jennifer Lopez", "Beyoncé", "Rihanna"], ["Waka Waka", "Whenever, Wherever", "On the Floor"]], "I Gotta Feeling": [["David Guetta", "LMFAO", "Flo Rida"], ["Where Is the Love?", "Party Rock Anthem", "Pump It"]], "Près de moi": [["Alizée", "Priscilla", "Jenifer"], ["Moi… Lolita", "Sur un air latino", "Au soleil"]], "On s'attache": [["Calogero", "Grégoire", "Bénabar"], ["Il est où le bonheur", "Toi + moi", "Parce qu'on vient de loin"]], "Ma philosophie": [["Jenifer", "Vitaa", "Lââm"], ["Désolé", "Ne retiens pas tes larmes", "Je vole"]], "One More Time": [["Cassius", "Modjo", "Bob Sinclar"], ["Lady (Hear Me Tonight)", "Around the World", "Music Sounds Better with You"]], "Est-ce que tu m'aimes ?": [["Soprano", "Black M", "Kendji Girac"], ["Bella", "Sapés comme jamais", "Changer"]], "Jour 1": [["Indila", "Zaz", "Tal"], ["Avenir", "Tourner dans le vide", "Pas là"]], "Andalouse": [["Vianney", "Claudio Capéo", "Slimane"], ["Color Gitano", "Les Yeux de la mama", "Un homme debout"]], "Rolling in the Deep": [["Amy Winehouse", "Duffy", "Florence and the Machine"], ["Someone Like You", "Rehab", "Hello"]], "Levitating": [["Doja Cat", "Ariana Grande", "Rita Ora"], ["Don't Start Now", "Say So", "New Rules"]], "As It Was": [["Ed Sheeran", "Shawn Mendes", "Lewis Capaldi"], ["Watermelon Sugar", "Stay", "Someone You Loved"]], "Popcorn salé": [["Clara Luciani", "Juliette Armanet", "Pomme"], ["Le Dernier Jour du disco", "Respire encore", "Tout oublier"]], "Mon amour": [["Vianney", "Kendji Girac", "Claudio Capéo"], ["Ça va ça vient", "Je t'aime", "Un homme debout"]], "Beautiful Things": [["Lewis Capaldi", "Teddy Swims", "Hozier"], ["Lose Control", "Someone You Loved", "Take Me to Church"]], "Die With A Smile": [["Sia", "Katy Perry", "Rihanna"], ["Shallow", "Talking to the Moon", "Espresso"]], "Bouge de là": [["IAM", "Alliance Ethnik", "Ménélik"], ["Caroline", "Respire", "Simple et funky"]]};

const DRAW = ["Sapin", "Bonhomme de neige", "Cadeau", "Étoile", "Chaussette", "Renne", "Traîneau", "Cheminée", "Bougie", "Cloche", "Ange", "Flocon", "Sucre d'orge", "Bonnet", "Écharpe", "Igloo", "Pingouin", "Ours", "Lune", "Maison", "Voiture", "Avion", "Bateau", "Vélo", "Chat", "Chien", "Poisson", "Escargot", "Papillon", "Araignée", "Soleil", "Parapluie", "Lunettes", "Guitare", "Ballon", "Glace", "Gâteau", "Pizza", "Banane", "Pomme", "Champignon", "Fleur", "Montagne", "Château", "Fusée", "Robot", "Fantôme", "Dinosaure", "Girafe", "Éléphant", "Serpent", "Couronne", "Horloge", "Téléphone", "Clé", "Livre", "Ciseaux", "Tasse", "Chapeau", "Nuage", "Arc-en-ciel", "Train", "Tortue", "Cœur", "Lapin", "Hibou", "Souris", "Bûche", "Père Noël", "Feu d'artifice"];

// ---- Rafale : questions éclair (niveau moyen validé par Paul le 13/12/2026) ----
const ENIG = [
  ["Qu'est-ce qui a des dents mais ne mord jamais ?", ["Un peigne", "Un chien", "Un requin", "Un crocodile"], 0],
  ["Le père de Toto a trois fils : Pif, Paf et… ?", ["Pouf", "Toto", "Pof", "Paf"], 1],
  ["Qu'est-ce qui monte et descend sans jamais bouger ?", ["Un ascenseur", "Un escalier", "Un yoyo", "La marée"], 1],
  ["Combien de mois de l'année ont 28 jours ?", ["1", "2", "6", "12"], 3],
  ["Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?", ["8", "9", "17", "0"], 1],
  ["Qu'est-ce qui a des aiguilles mais ne pique jamais ?", ["Un sapin", "Une horloge", "Un hérisson", "Un cactus"], 1],
  ["Quel mot s'écrit toujours mal ?", ["Faute", "Erreur", "Mal", "Faux"], 2],
  ["Dans une course, tu doubles le deuxième. À quelle place es-tu ?", ["1re", "2e", "3e", "Dernière"], 1],
  ["Combien d'animaux de chaque espèce Moïse a-t-il pris dans son arche ?", ["Aucun", "1", "2", "7"], 0],
  ["Qu'est-ce qui fait le tour du monde en restant dans un coin ?", ["Un timbre", "Un globe", "Une boussole", "Une araignée"], 0],
  ["Un œuf cuit en 3 minutes. Combien de temps faut-il pour cuire 3 œufs ensemble ?", ["1 minute", "3 minutes", "6 minutes", "9 minutes"], 1],
  ["Un nénuphar double de taille chaque jour et couvre tout l'étang en 30 jours. Quel jour en couvre-t-il la moitié ?", ["Le 10e", "Le 15e", "Le 20e", "Le 29e"], 3],
];
// Énigmes à réponse libre (Paul, 15/12) : [question, réponse affichée, réponses acceptées]
// Petite explication montrée après chaque énigme (Paul, 16/12), dans l'ordre de ENIG2
const ENIGW = ["Un peigne a des dents pour démêler les cheveux, mais il ne mord personne.", "Plus on est nombreux à connaître un secret, moins il reste secret.", "L'escalier ne bouge pas : ce sont les gens qui montent et descendent dessus.", "Tous les mois ont au moins 28 jours. Février est juste le seul à s'arrêter là.", "« Tous meurent sauf 9 » : il en reste donc 9 vivants.", "Les aiguilles d'une horloge indiquent l'heure, elles ne piquent pas.", "Le mot « mal » s'écrit toujours m-a-l : on l'écrit donc toujours « mal ».", "Tu prends la place de celui que tu doubles : tu deviens deuxième, pas premier.", "Le piège : c'est Noé qui a construit l'arche, pas Moïse.", "Le timbre reste collé dans le coin de l'enveloppe, et voyage partout avec elle.", "L'éponge est pleine de petits trous, et c'est justement ce qui garde l'eau.", "La serviette se mouille à mesure qu'elle sèche ce qu'on essuie.", "Ton prénom est à toi, mais ce sont surtout les autres qui le disent.", "Dès qu'on dit « silence », on fait du bruit : le silence est brisé.", "Une bouteille a un goulot qu'on appelle le cou, mais pas de tête.", "On dit qu'une rivière court vers la mer, et une rumeur court de bouche en bouche.", "Un livre a des pages qu'on appelle des feuilles.", "Le trou d'une aiguille à coudre s'appelle le chas, ou l'œil.", "Plus il fait noir, moins on y voit clair.", "Le mot « nuit » commence par N, et le mot « matin » finit par N.", "L'avenir est toujours devant nous, mais personne ne peut le voir.", "La lumière remplit toute une pièce sans prendre la moindre place.", "La réponse est dans la question : c'est le père de Toto, donc le troisième fils est Toto.", "Les 3 œufs cuisent en même temps dans la même casserole : 3 minutes suffisent.", "La surface double chaque jour : la veille du 30e jour, il en couvre la moitié.", "L'énigme du Sphinx : bébé à quatre pattes, adulte sur deux jambes, vieillard avec une canne."];
const ENIG2 = [
  ["Qu'est-ce qui a des dents mais ne mord jamais ?", "Un peigne (ou une scie, une fourchette…)", ["peigne", "scie", "fourchette", "rateau", "cle", "engrenage", "fermeture eclair", "timbre"]],
  ["Plus j'ai de gardiens, moins je suis gardé. Qui suis-je ?", "Un secret", ["secret"]],
  ["Qu'est-ce qui monte et descend sans jamais bouger ?", "Un escalier", ["escalier", "route", "chemin"]],
  ["Combien de mois de l'année ont 28 jours ?", "Tous les 12 !", ["12", "douze", "tous", "tous les mois", "tous les douze", "les 12", "les douze"]],
  ["Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?", "9", ["9", "neuf", "9 moutons", "neuf moutons"]],
  ["Qu'est-ce qui a des aiguilles mais ne pique jamais ?", "Une horloge (ou une montre)", ["horloge", "montre", "pendule", "reveil", "boussole"]],
  ["Quel mot s'écrit toujours mal ?", "« Mal »", ["mal"]],
  ["Dans une course, tu doubles le deuxième. À quelle place es-tu ?", "Deuxième", ["2", "2e", "2eme", "deuxieme", "second", "seconde", "2nd", "2nde"]],
  ["Combien d'animaux de chaque espèce Moïse a-t-il pris dans son arche ?", "Aucun : c'était Noé !", ["aucun", "0", "zero", "noe", "personne", "aucune", "pas un", "c etait noe", "cetait noe"]],
  ["Qu'est-ce qui fait le tour du monde en restant dans un coin ?", "Un timbre", ["timbre"]],
  ["Je suis plein de trous, mais je retiens l'eau. Qui suis-je ?", "Une éponge", ["eponge"]],
  ["Plus je sèche, plus je suis mouillée. Qui suis-je ?", "Une serviette", ["serviette", "serviette de bain", "torchon"]],
  ["Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?", "Ton prénom", ["prenom", "nom", "ton prenom", "ton nom", "mon prenom", "mon nom"]],
  ["Qu'est-ce qui se brise dès qu'on prononce son nom ?", "Le silence", ["silence"]],
  null, // « Qu'est-ce qui a un cou, mais pas de tête ? » retirée (Paul, 16/12) ; on garde la place pour ne pas décaler les énigmes déjà jouées
  ["Qu'est-ce qui court sans avoir de jambes ?", "Une rivière (ou une rumeur)", ["riviere", "fleuve", "eau", "rumeur", "ruisseau", "temps", "torrent"]],
  ["Qu'est-ce qui a des feuilles, mais n'est pas un arbre ?", "Un livre", ["livre", "cahier", "carnet", "salade", "chou", "journal", "papier", "laitue", "agenda", "classeur"]],
  ["Qu'est-ce qui a un œil, mais ne voit rien ?", "Une aiguille", ["aiguille", "ouragan", "cyclone", "tempete", "aiguille a coudre"]],
  ["Plus il y en a, moins on voit. Qu'est-ce que c'est ?", "Le noir", ["noir", "obscurite", "nuit", "brouillard", "fumee", "tenebres"]],
  ["Je commence la nuit et je finis le matin. Qui suis-je ?", "La lettre N", ["n", "lettre n", "la lettre n"]],
  ["Qu'est-ce qui est toujours devant toi, mais que tu ne peux jamais voir ?", "L'avenir", ["avenir", "futur", "demain", "le futur"]],
  ["Qu'est-ce qui peut remplir une pièce sans prendre de place ?", "La lumière", ["lumiere", "air", "son", "bruit", "musique", "odeur", "obscurite", "noir"]],
  ["Le père de Toto a trois fils : Riri, Fifi et… ?", "Toto", ["toto"]],
  ["Un œuf cuit en 3 minutes. Combien de temps faut-il pour cuire 3 œufs ensemble ?", "3 minutes", ["3", "trois", "3 min", "3 minutes", "trois minutes", "3mn"]],
  ["Un nénuphar double de taille chaque jour et couvre l'étang en 30 jours. Quel jour en couvre-t-il la moitié ?", "Le 29e jour", ["29", "29e", "29eme", "vingt neuf", "vingt neuvieme", "29e jour", "29eme jour", "jour 29"]],
  ["Qu'est-ce qui a quatre pattes le matin, deux le midi et trois le soir ?", "L'homme", ["homme", "humain", "etre humain", "humain", "personne", "nous"]],
];
// Réponse libre : sans article, accents, majuscules ni pluriel, une petite faute de frappe acceptée
const txtOk = (s, acc) => { const f = (x) => norm(x).replace(/[sx]$/, ""); const a = f(s); if (!a) return false; return acc.some((y) => { const b = f(y); return a == b || (b.length >= 5 && lev(a, b) <= (b.length >= 9 ? 2 : 1)); }); };
const CULT = [
  ["Quelle est la capitale de l'Australie ?", ["Sydney", "Melbourne", "Kangourou-City", "Canberra"], 3],
  ["Quelle est la capitale du Canada ?", ["Toronto", "Ottawa", "Montréal", "Vancouver"], 1],
  ["Quelle est la capitale de la Turquie ?", ["Istanbul", "Ankara", "Izmir", "Kebabylone"], 1],
  ["Quelle est la capitale du Brésil ?", ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], 2],
  ["Quelle est la capitale de la Suisse ?", ["Genève", "Zurich", "Berne", "Lausanne"], 2],
  ["Quelle est la capitale du Maroc ?", ["Casablanca", "Marrakech", "Rabat", "Fès"], 2],
  ["Quelle est la capitale de la Nouvelle-Zélande ?", ["Auckland", "Wellington", "Christchurch", "Queenstown"], 1],
  ["Combien de joueurs y a-t-il dans une équipe de rugby à XV ?", ["11", "13", "15", "18"], 2],
  ["Combien de cartes compte un jeu de tarot ?", ["52", "64", "78", "90"], 2],
  ["Quel est le plus long fleuve de France ?", ["La Seine", "Le Rhône", "La Seine-Saint-Denis", "La Loire"], 3],
  ["Quel pays a le plus d'habitants au monde ?", ["La Chine", "L'Inde", "Les États-Unis", "L'Indonésie"], 1],
  ["Quel est le plus petit pays du monde ?", ["Monaco", "Le Vatican", "Saint-Marin", "Le Liechtenstein"], 1],
  ["Combien d'os compte le corps d'un adulte ?", ["1 million", "156", "206", "256"], 2],
  ["Quelle planète est la plus proche du Soleil ?", ["Vénus", "Mars", "La Lune", "Mercure"], 3],
  ["Quel est le symbole chimique de l'or ?", ["Or", "Au", "Ag", "Go"], 1],
  ["En quelle année le mur de Berlin est-il tombé ?", ["1985", "1987", "1989", "1991"], 2],
  ["En quelle année a eu lieu la bataille de Marignan ?", ["1415", "1515", "1615", "1715"], 1],
  ["Quel roi de France était surnommé « le Roi-Soleil » ?", ["Louis la Brocante", "Louis XIII", "Louis XIV", "Louis XV"], 2],
  ["Dans quel pays se trouve le Machu Picchu ?", ["Le Mexique", "Le Chili", "Le Pérou", "La Bolivie"], 2],
  ["Quel océan est le plus grand ?", ["L'Atlantique", "L'Indien", "L'Arctique", "Le Pacifique"], 3],
  ["Combien de régions compte la France métropolitaine ?", ["12", "13", "18", "22"], 1],
  ["Quelle est la langue officielle du Brésil ?", ["L'espagnol", "Le portugais", "Le football", "Le brésilien"], 1],
  ["Qui a composé « Les Quatre Saisons » ?", ["Météo France", "Mozart", "Bach", "Vivaldi"], 3],
  ["Quel animal est le plus rapide sur terre ?", ["Le lion", "Le guépard", "L'antilope", "Michel Drucker"], 1],
  ["Combien de cœurs a une pieuvre ?", ["1", "2", "3", "4"], 2],
  ["Quel gaz les plantes rejettent-elles le jour ?", ["Le dioxyde de carbone", "L'oxygène", "L'azote", "L'hélium"], 1],
  ["Combien de temps la lumière du Soleil met-elle pour arriver sur Terre ?", ["8 secondes", "8 minutes", "8 heures", "8 jours"], 1],
  ["Dans quelle ville se trouve la tour de Pise ?", ["Florence", "Pise", "Venise", "Sienne"], 1],
  ["Quel pays a gagné la Coupe du monde de foot 2022 ?", ["La France", "Le Brésil", "L'Argentine", "Saint-Marin"], 2],
  ["Combien de touches a un piano classique ?", ["66", "77", "88", "99"], 2],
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
// Mini-explication affichée avec la réponse (clé : la question)
const EXPL = {"Depuis le 17 décembre 2026, quelle est la 3e ville de France par le nombre d'habitants, après Paris et Marseille ?": "Toulouse : 523 875 habitants, contre 518 921 à Lyon (chiffres Insee publiés le 17 décembre 2026). Lyon perd sa 3e place !", "Chez les anciens, que voulait dire « C'est bath ! » ?": "« Bath », c'était le « trop bien » des années 50 : « Elle est bath, ta bagnole ! »", "Chez les anciens, que voulait dire « Elle a fait tapisserie » au bal ?": "Au bal, celles qu'on n'invitait pas restaient assises le long du mur, comme les motifs de la tapisserie.", "Chez les jeunes, que veut dire « J'suis en goumin » ?": "Le goumin, c'est le chagrin d'amour. Le mot vient du nouchi, l'argot de Côte d'Ivoire : c'est l'un des mots jeunes de l'année 2026.", "Chez les jeunes, que veut dire « C'est mon pain » ?": "Un « pain », c'est une personne qu'on trouve canon, son crush. Encore un mot venu de Côte d'Ivoire, mot jeune de l'année 2026.", "Chez les jeunes, que veut dire « La boulangerie est ouverte » ?": "Si un « pain » est une personne canon, la boulangerie ouverte, c'est un endroit plein de beaux gosses.", "Chez les jeunes, qu'est-ce qu'un « pain perdu » ?": "Toujours dans la boulangerie : le pain perdu, c'est l'ex qu'on regrette. Le « pain brioché », c'est le chouchou, et le « pain rassis », celui qui ne plaît pas.", "Chez les jeunes, que veut dire « Il a perdu 1000 d'aura » ?": "L'aura, c'est la classe, le charisme. On en gagne quand on assure et on en perd quand on se ridiculise : on parle même de « battle d'aura ».", "La tomate est un fruit.": "Vrai : pour les botanistes, c'est un fruit, car elle contient les graines de la plante.", "Le Soleil est une étoile.": "Vrai : c'est l'étoile la plus proche de nous.", "Les chauves-souris sont aveugles.": "Faux : elles voient, et beaucoup se repèrent aussi grâce à l'écho de leurs cris.", "La Grande Muraille de Chine se voit à l'œil nu depuis la Lune.": "Faux : elle est bien trop étroite. Même depuis l'espace proche, on la distingue à peine.", "Le dauphin est un poisson.": "Faux : c'est un mammifère. Il respire de l'air et allaite ses petits.", "Les poissons rouges n'ont que 3 secondes de mémoire.": "Faux : ils peuvent se souvenir de choses pendant des mois.", "L'Australie est plus grande que l'Europe.": "Faux : l'Europe est un peu plus grande, environ 10 millions de km² contre 7,7.", "Le cœur humain a quatre cavités.": "Vrai : deux oreillettes et deux ventricules.", "À volume égal, l'or est plus lourd que le plomb.": "Vrai : l'or est environ 1,7 fois plus dense que le plomb.", "Le pôle Nord est un continent.": "Faux : c'est de la glace qui flotte sur l'océan Arctique. Le pôle Sud, lui, est sur un continent.", "Les pingouins vivent en Antarctique.": "Faux : les pingouins vivent dans le Nord. En Antarctique, ce sont des manchots !", "La pieuvre a trois cœurs.": "Vrai : un cœur principal et deux autres pour ses branchies.", "L'eau bout à 100 °C au sommet de l'Everest.": "Faux : là-haut, l'air est moins dense et l'eau bout vers 70 °C.", "Le koala est un ours.": "Faux : c'est un marsupial, comme le kangourou.", "Le bananier est un arbre.": "Faux : c'est une herbe géante. Son « tronc » n'est pas du bois.", "Le lion vit dans la jungle.": "Faux : il vit dans la savane.", "Un bébé a plus d'os qu'un adulte.": "Vrai : environ 300 à la naissance. Certains se soudent en grandissant, pour arriver à 206.", "Un éléphant ne peut pas sauter.": "Vrai : il est trop lourd pour décoller ses quatre pattes du sol en même temps.", "Qu'est-ce qui a des dents mais ne mord jamais ?": "Un peigne a des dents, mais il ne mord personne.", "Le père de Toto a trois fils : Pif, Paf et… ?": "C'est écrit dans la question : c'est le père de Toto !", "Qu'est-ce qui monte et descend sans jamais bouger ?": "L'escalier monte et descend, mais il reste toujours en place.", "Combien de mois de l'année ont 28 jours ?": "Tous les mois ont au moins 28 jours !", "Un fermier a 17 moutons. Tous meurent sauf 9. Combien en reste-t-il ?": "« Tous sauf 9 » : il en reste donc 9.", "Qu'est-ce qui a des aiguilles mais ne pique jamais ?": "Les aiguilles d'une horloge ne piquent pas. Celles du sapin, si !", "Quel mot s'écrit toujours mal ?": "Le mot « mal » s'écrit toujours m-a-l !", "Dans une course, tu doubles le deuxième. À quelle place es-tu ?": "Tu prends sa place : tu es 2e, pas 1er.", "Combien d'animaux de chaque espèce Moïse a-t-il pris dans son arche ?": "C'est Noé qui a construit l'arche, pas Moïse !", "Qu'est-ce qui fait le tour du monde en restant dans un coin ?": "Le timbre voyage partout, collé dans le coin de l'enveloppe.", "Un œuf cuit en 3 minutes. Combien de temps faut-il pour cuire 3 œufs ensemble ?": "Ils cuisent en même temps : 3 minutes suffisent.", "Un nénuphar double de taille chaque jour et couvre tout l'étang en 30 jours. Quel jour en couvre-t-il la moitié ?": "Il double chaque jour : la veille du 30e jour, il en couvrait donc la moitié.", "Combien de joueurs y a-t-il dans une équipe de rugby à XV ?": "Le nom le dit : « XV », c'est 15 en chiffres romains.", "Quelle est la capitale du Portugal ?": "Lisbonne. Porto est la 2e ville du pays.", "Quel est le plus grand pays du monde ?": "La Russie s'étend sur 11 fuseaux horaires !", "Quelle planète surnomme-t-on la planète rouge ?": "Mars doit sa couleur à la rouille de son sol.", "Qui a écrit « Le Petit Prince » ?": "Publié en 1943 par l'aviateur Antoine de Saint-Exupéry.", "En quelle année a eu lieu la prise de la Bastille ?": "Le 14 juillet 1789, d'où notre fête nationale.", "Quelle est la monnaie du Royaume-Uni ?": "Le Royaume-Uni n'a jamais adopté l'euro.", "Combien de jours compte une année bissextile ?": "Le 29 février s'ajoute tous les 4 ans.", "Quelle est la capitale de la Belgique ?": "Bruxelles accueille aussi beaucoup d'institutions européennes.", "Quel peintre s'est coupé une partie de l'oreille ?": "Vincent van Gogh, en 1888, à Arles.", "Combien de cordes a une guitare classique ?": "Six cordes. Une guitare basse en a souvent quatre.", "Quel est le plus grand mammifère du monde ?": "La baleine bleue peut dépasser 25 mètres : le plus gros animal ayant jamais existé.", "Quelle langue parle-t-on au Mexique ?": "L'espagnol. C'est même le pays qui compte le plus d'hispanophones au monde.", "Combien y a-t-il de secondes dans une heure ?": "60 minutes × 60 secondes = 3 600.", "Dans quelle ville se trouve la statue de la Liberté ?": "À New York. Elle a été offerte par la France en 1886.", "Combien de pattes a un insecte ?": "Six pattes. Les araignées en ont huit : ce ne sont pas des insectes.", "Quel fleuve traverse Paris ?": "La Seine, qui se jette dans la Manche au Havre.", "Quel est le plus haut sommet du monde ?": "L'Everest, 8 849 m, entre le Népal et la Chine.", "Combien de cartes compte un jeu de tarot ?": "56 cartes ordinaires, 21 atouts et l'excuse : 78.", "Quelle est la capitale de l'Allemagne ?": "Berlin, capitale de l'Allemagne réunifiée depuis 1990.", "De quelle couleur est le maillot du leader du Tour de France ?": "Jaune, comme le papier du journal qui a créé la course.", "Combien de temps dure un match de foot, hors prolongations ?": "Deux mi-temps de 45 minutes.", "Qui a peint « La Joconde » ?": "Léonard de Vinci. Elle est exposée au Louvre, à Paris.", "Quel océan borde la côte ouest de la France ?": "L'Atlantique. Au sud, c'est la Méditerranée.", "Combien de côtés a un pentagone ?": "« Penta » veut dire cinq en grec.", "Combien mesure la tour Eiffel, antennes comprises ?": "Elle mesurait 312 m en 1889. Les antennes l'ont fait grandir.", "En quelle année a été inventé le téléphone ?": "Graham Bell a déposé son brevet en 1876.", "Combien de pays compte l'Union européenne ?": "27 pays depuis le départ du Royaume-Uni en 2020.", "En quelle année est sorti le premier iPhone ?": "Présenté par Steve Jobs en janvier 2007.", "Combien de kilomètres fait le tour de la Terre à l'équateur ?": "À vélo à 20 km/h sans jamais s'arrêter, il faudrait près de 3 mois.", "En quelle année l'euro est-il arrivé dans les porte-monnaie ?": "Le 1er janvier 2002 : adieu le franc !", "Combien de pays sont membres de l'ONU ?": "Le dernier entré est le Soudan du Sud, en 2011.", "Quelle est la hauteur du mont Blanc ?": "Sa hauteur change un peu chaque année, selon la neige au sommet.", "En quelle année la tour Eiffel a-t-elle été inaugurée ?": "Pour l'Exposition universelle de 1889, cent ans après la Révolution.", "Combien de litres de sang a un adulte, environ ?": "Environ 5 litres, à peu près 7 % du poids du corps.", "Quelle est la température à la surface du Soleil, environ ?": "Et au cœur du Soleil, c'est environ 15 millions de degrés !", "En quelle année l'homme a-t-il marché sur la Lune ?": "Neil Armstrong, le 21 juillet 1969 (heure française).", "Combien de touches a un piano ?": "52 blanches et 36 noires.", "Combien de départements compte la France, outre-mer compris ?": "96 en métropole et 5 en outre-mer.", "Combien de rennes tirent le traîneau du Père Noël dans le poème classique, sans compter Rudolph ?": "Tornade, Danseur, Furie, Fringant, Comète, Cupidon, Tonnerre et Éclair.", "Qui a créé la chanson « Petit Papa Noël » en 1946 ?": "Tino Rossi l'a chantée dans le film « Destins », en 1946.", "En quelle année est sorti le film « Le Père Noël est une ordure » ?": "Le film culte de la troupe du Splendid, avec Anémone et Thierry Lhermitte.", "Les treize desserts de Noël sont une tradition de quelle région ?": "Treize comme Jésus et les douze apôtres, servis après la messe de minuit.", "Quel saint fête-t-on le 6 décembre ?": "Saint Nicolas, patron des écoliers, apporte des friandises aux enfants sages.", "Qui accompagne Saint Nicolas dans la tradition de l'Est de la France ?": "Il punit les enfants pas sages, quand Saint Nicolas récompense les autres.", "Sous quelle plante est-on censé s'embrasser ?": "Une vieille tradition qui porte bonheur pour la nouvelle année.", "Vrai ou faux : Coca-Cola a inventé le costume rouge du Père Noël.": "Faux : il était déjà dessiné en rouge bien avant les publicités Coca-Cola des années 1930.", "Les santons sont des figurines de quelle région ?": "Des petites figurines en argile qui peuplent les crèches provençales.", "« Douce nuit » a été chantée pour la première fois dans quel pays ?": "En 1818, à Oberndorf, près de Salzbourg.", "Lequel de ces prénoms n'est PAS celui d'un Roi mage ?": "Les trois Rois mages sont Melchior, Gaspard et Balthazar.", "Qui a composé le ballet « Casse-Noisette » ?": "Piotr Ilitch Tchaïkovski, compositeur russe, en 1892.", "Dans « Maman, j'ai raté l'avion ! », comment s'appelle le garçon oublié ?": "Kevin McCallister, joué par Macaulay Culkin.", "Dans « Maman, j'ai raté l'avion ! », dans quelle ville part le reste de la famille ?": "Toute la famille s'envole pour Paris et oublie Kevin à la maison.", "Selon la tradition finlandaise, où habite le Père Noël ?": "En Laponie, près du cercle polaire, à Rovaniemi.", "Combien de cases compte un calendrier de l'Avent classique ?": "24 cases, du 1er au 24 décembre.", "Quelle est la capitale de l'Australie ?": "Canberra a été construite exprès pour départager Sydney et Melbourne.", "Quelle est la planète la plus proche du Soleil ?": "Mercure fait le tour du Soleil en 88 jours seulement.", "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?": "Neil Armstrong, mission Apollo 11.", "Quelle langue parle-t-on au Brésil ?": "Le Brésil est une ancienne colonie portugaise.", "Combien y a-t-il de minutes dans une journée ?": "24 heures × 60 minutes = 1 440.", "Quel est le plus long fleuve de France ?": "La Loire, plus de 1 000 km, de l'Ardèche jusqu'à l'Atlantique.", "Quel est le plus haut sommet des Alpes ?": "Le mont Blanc, environ 4 806 m, entre la France et l'Italie.", "Combien d'étoiles y a-t-il sur le drapeau européen ?": "12 étoiles, symbole de perfection : le nombre ne dépend pas des pays membres.", "Qui a écrit « Les Misérables » ?": "Victor Hugo, en 1862 : Jean Valjean, Cosette, Gavroche…", "Quelle est la capitale du Canada ?": "Ottawa, pas Toronto ni Montréal.", "Combien d'os compte le squelette d'un adulte ?": "206 os, alors qu'un bébé en a environ 300.", "Quel instrument a 88 touches ?": "Le piano : 52 touches blanches et 36 noires.", "Quel est le symbole chimique de l'or ?": "« Au » vient du latin « aurum », qui veut dire or.", "Dans quel pays se trouve le mont Fuji ?": "Le mont Fuji est un volcan, le plus haut sommet du Japon.", "Quelle ville est surnommée « la Ville rose » ?": "Toulouse, pour la couleur de ses briques.", "Combien y a-t-il de cases sur un échiquier ?": "8 lignes × 8 colonnes = 64.", "Quel est le plus grand désert chaud du monde ?": "Le Sahara, presque aussi grand que les États-Unis.", "Qui a chanté « La Bohème » ?": "Charles Aznavour, en 1965.", "Combien de départements compte la France métropolitaine ?": "96 en métropole, plus 5 en outre-mer.", "Quel est le plus petit pays du monde ?": "Le Vatican, à Rome : moins d'un demi-km².", "Dans quelle ville se trouve le Manneken-Pis ?": "Une petite statue de garçon qui fait pipi, à Bruxelles.", "Quel fleuve traverse Londres ?": "La Tamise passe devant Big Ben et la tour de Londres.", "Combien de temps met la lumière du Soleil pour arriver sur Terre ?": "Environ 8 minutes et 20 secondes.", "Combien de cœurs a une pieuvre ?": "Un cœur principal et deux pour les branchies.", "Quelle langue a le plus de locuteurs natifs au monde ?": "Le mandarin, parlé en Chine, compte près d'un milliard de locuteurs natifs.", "Quel président de la République a été élu en 1981 ?": "François Mitterrand, réélu en 1988.", "De quel pays vient la feta ?": "La feta est un fromage grec, au lait de brebis.", "Quelle ville accueille les Jeux olympiques d'été de 2028 ?": "Après Paris en 2024, ce sera Los Angeles en 2028.", "Quelle est la plus grande planète du système solaire ?": "Jupiter : plus de 1 300 Terre pourraient tenir dedans.", "Combien de dents a un adulte, dents de sagesse comprises ?": "32 dents, dont 4 dents de sagesse.", "Dans quelle ville est né Mozart ?": "Mozart est né à Salzbourg, en Autriche, en 1756.", "Dans quel pays se trouve le Machu Picchu ?": "La cité inca du Machu Picchu est perchée dans les Andes, au Pérou.", "Combien de cordes a un violon ?": "4 cordes, comme l'alto, le violoncelle et la contrebasse.", "En quelle année le mur de Berlin est-il tombé ?": "Le 9 novembre 1989, l'Allemagne a été réunifiée l'année suivante.", "Quel navigateur a mené la première expédition autour du monde ?": "Fernand de Magellan, mort en route : son équipage a terminé le tour en 1522.", "Combien de points vaut un essai au rugby ?": "Un essai vaut 5 points, la transformation en ajoute 2.", "Quelle est la capitale de la Turquie ?": "Ankara, pas Istanbul, même si Istanbul est plus grande.", "Quelle est la capitale de la Suisse ?": "Berne est la « ville fédérale » ; Zurich et Genève sont plus grandes.", "De quel pays le kiwi (le fruit) est-il originaire ?": "De Chine : on l'appelait la « groseille de Chine » avant que la Nouvelle-Zélande ne le rende célèbre.", "De quelle couleur est la « boîte noire » d'un avion ?": "Orange, pour qu'on la retrouve plus facilement après un accident.", "Combien de cases compte une grille de sudoku ?": "9 lignes × 9 colonnes = 81.", "Quel est le plus grand pays du monde par sa superficie ?": "La Russie, presque deux fois le Canada.", "Quel est le pays le plus peuplé du monde aujourd'hui ?": "L'Inde a dépassé la Chine en 2023.", "Avec quel lait fait-on le roquefort ?": "Le roquefort est fait au lait de brebis et affiné dans des grottes, dans l'Aveyron.", "De quel poisson vient le caviar ?": "Le caviar, ce sont les œufs de l'esturgeon.", "Combien de joueurs une équipe de volley a-t-elle sur le terrain ?": "6 joueurs de chaque côté du filet.", "Combien de trous compte un parcours de golf classique ?": "18 trous sur un parcours classique.", "Sur le Tour de France, quel maillot porte le meilleur grimpeur ?": "Le maillot à pois rouges, pour le meilleur grimpeur.", "Quel oiseau est capable de voler en arrière ?": "Le colibri bat des ailes si vite qu'il peut faire du sur-place et reculer.", "Combien de litres de sang a environ un adulte ?": "Environ 5 litres, à peu près 7 % du poids du corps.", "Quel gaz compose la plus grande partie de l'air ?": "L'azote : environ 78 % de l'air, l'oxygène seulement 21 %.", "Combien de minutes dure une mi-temps de rugby ?": "Deux mi-temps de 40 minutes.", "Qui a peint « Les Nymphéas » ?": "Claude Monet a peint ses nymphéas dans son jardin de Giverny.", "Qui a sculpté « Le Penseur » ?": "Auguste Rodin, vers 1880.", "Qui a créé Sherlock Holmes ?": "Sir Arthur Conan Doyle, médecin écossais, en 1887.", "Qui a écrit « Vingt mille lieues sous les mers » ?": "Jules Verne, en 1870, avec le capitaine Nemo.", "Combien de mousquetaires suit-on dans « Les Trois Mousquetaires », d'Artagnan compris ?": "Athos, Porthos, Aramis… et d'Artagnan : 4 !", "Quel jour est la fête nationale belge ?": "Le 21 juillet, jour où le premier roi des Belges a prêté serment en 1831.", "Dans quel pays mange-t-on traditionnellement du poulet frit KFC à Noël ?": "Une publicité des années 1970 a lancé la mode du « Noël KFC » au Japon.", "Quel pays offre chaque année à Londres le grand sapin de Trafalgar Square ?": "La Norvège, pour remercier les Britanniques de leur aide pendant la Seconde Guerre mondiale.", "Combien de pattes a un homard ?": "10 pattes, dont les deux grosses pinces : c'est un décapode.", "Combien d'yeux a une abeille ?": "2 gros yeux sur les côtés et 3 petits sur le dessus de la tête.", "Combien de temps dure la gestation d'un éléphant ?": "Environ 22 mois : la plus longue grossesse des mammifères.", "En quelle année a eu lieu le premier Tour de France ?": "En 1903, organisé par le journal L'Auto.", "Combien de temps a duré la guerre de Cent Ans ?": "De 1337 à 1453, avec de longues trêves.", "Quel roi de France était surnommé « le Bien-Aimé » ?": "Louis XV, arrière-petit-fils de Louis XIV.", "Quel est le vrai prénom de Coluche ?": "Michel Colucci, dit Coluche, fondateur des Restos du cœur.", "Combien de films compte la série du « Gendarme » avec Louis de Funès ?": "6 films, du « Gendarme de Saint-Tropez » (1964) au « Gendarme et les Gendarmettes » (1982).", "Quel pays a gagné le plus de Coupes du monde de football ?": "Le Brésil, 5 titres.", "Combien de fois la France a-t-elle gagné la Coupe du monde de football ?": "En 1998 et en 2018.", "Quel joueur a gagné Roland-Garros 14 fois ?": "Rafael Nadal, le « roi de la terre battue ».", "Quelle est la distance d'un marathon ?": "42,195 km, la distance de la légende de Marathon.", "Combien de joueurs par équipe sur le terrain au handball ?": "7 joueurs, gardien compris.", "Quelle est la plus ancienne ville de France ?": "Marseille, fondée par des Grecs vers 600 avant J.-C.", "Quel est le département le plus peuplé de France ?": "Le Nord, avec plus de 2,6 millions d'habitants.", "Combien de pays ont une frontière terrestre avec la France métropolitaine ?": "8 pays : Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Andorre et Espagne.", "Avec quel pays la France a-t-elle sa plus longue frontière ?": "Avec le Brésil, par la Guyane : environ 730 km de frontière.", "Combien de lettres compte l'alphabet grec ?": "De alpha à oméga : 24 lettres.", "Combien de temps met la Lune pour faire le tour de la Terre ?": "Environ 27 jours pour un tour complet.", "Quelle planète a le plus de lunes connues ?": "Saturne, avec plus de 140 lunes connues.", "Combien de temps peut vivre une tortue géante des Galápagos ?": "Plus de 100 ans : certaines ont dépassé 170 ans.", "Avec quel cépage fait-on le beaujolais ?": "Le gamay, un cépage à raisin noir.", "Quel fromage est surnommé « le roi des fromages » ?": "Le brie a été sacré « roi des fromages » au congrès de Vienne, en 1815.", "Quelle est l'épice la plus chère du monde ?": "Il faut environ 150 fleurs de crocus pour un seul gramme de safran.", "Qui a inventé le cinématographe ?": "Auguste et Louis Lumière, en 1895, à Lyon.", "Qui a composé « La Marseillaise » ?": "Claude Joseph Rouget de Lisle, officier, en 1792.", "Dans quelle ville « La Marseillaise » a-t-elle été écrite ?": "À Strasbourg, pour l'armée du Rhin. Elle doit son nom aux volontaires marseillais qui la chantaient.", "Quel est le prénom du capitaine Haddock ?": "Archibald Haddock, le marin qui jure « Mille sabords ! ».", "Combien d'albums de Tintin Hergé a-t-il terminés ?": "23 albums terminés, le 24e, « Tintin et l'Alph-Art », est resté inachevé.", "Quel est le vrai nom de Johnny Hallyday ?": "Jean-Philippe Smet, né à Paris en 1943.", "En quelle année le tunnel sous la Manche a-t-il été inauguré ?": "En 1994 : on rejoint l'Angleterre en train en 35 minutes sous la mer.", "Quel compositeur était sourd à la fin de sa vie ?": "Beethoven a composé sa 9e symphonie alors qu'il était presque complètement sourd.", "Dans quel pays Chopin est-il né ?": "Frédéric Chopin est né en Pologne en 1810, puis a vécu à Paris.", "Quel pays a un drapeau qui n'est ni carré ni rectangulaire ?": "Le drapeau du Népal est fait de deux triangles superposés.", "Combien de touches noires compte un piano ?": "36 noires et 52 blanches : 88 touches.", "Au Monopoly français, quelle est la rue la plus chère ?": "La rue de la Paix, la case bleu foncé à côté de l'avenue des Champs-Élysées.", "Combien de pions a chaque joueur au jeu de dames ?": "20 pions chacun, sur un damier de 100 cases.", "Au Scrabble, combien de points vaut la lettre Z ?": "Le Z vaut 10 points, comme le K, le W, le X et le Y.", "Combien de cases compte le jeu de l'oie ?": "63 cases, et attention à la case 58, la tête de mort !", "Quel jour a été signé l'armistice de la Première Guerre mondiale ?": "Le 11 novembre 1918 à 11 h, dans un wagon à Rethondes.", "En quelle année les pièces et billets en euros sont-ils arrivés en France ?": "Le 1er janvier 2002, adieu le franc.", "Combien de francs valait un euro ?": "Exactement 6,55957 francs pour 1 euro.", "Qui a été le premier président de la Ve République ?": "Charles de Gaulle, de 1959 à 1969.", "Combien de temps dure la gestation d'une vache ?": "Environ 9 mois, comme chez l'humain.", "Dans « Le Seigneur des anneaux », combien d'anneaux de pouvoir ont été donnés aux Nains ?": "7 anneaux pour les Nains, 3 pour les Elfes, 9 pour les Hommes.", "Comment s'appelle le chat d'Hermione dans Harry Potter ?": "Pattenrond, un gros chat roux à moitié Fléreur.", "Comment s'appelle l'oncle de Simba dans « Le Roi lion » ?": "Scar, le frère jaloux de Mufasa.", "Comment s'appelle le royaume de « La Reine des neiges » ?": "Arendelle, inspiré des paysages norvégiens.", "Combien de vies a un chat, selon l'expression française ?": "7 vies en France, mais 9 en anglais !", "Que veut dire « poser un lapin » ?": "Faire attendre quelqu'un qui vient pour rien.", "Quel est le féminin de « canard » ?": "La cane, et le petit, c'est le caneton.", "Comment appelle-t-on le petit du lièvre ?": "Le levraut. Le petit du lapin, c'est le lapereau.", "Quel est le cri de la chouette ?": "La chouette hulule, comme le hibou.", "Dans quelle série des braqueurs portent-ils des masques de Dalí ?": "Une série espagnole, avec des masques du peintre Salvador Dalí.", "Dans quel pays se déroule la série « Squid Game » ?": "Une série sud-coréenne, la plus regardée de l'histoire de Netflix à sa sortie.", "Dans « Stranger Things », comment s'appelle le monde parallèle ?": "« The Upside Down » en anglais.", "Qui joue le héros de la série « Lupin » ?": "Omar Sy joue Assane Diop, fan d'Arsène Lupin.", "Dans la série « Mercredi », à quelle famille appartient l'héroïne ?": "Mercredi Addams, avec la Chose, une main qui se promène toute seule.", "Dans quel jeu vidéo construit-on tout avec des blocs en forme de cube ?": "Minecraft, le jeu vidéo le plus vendu de l'histoire.", "Quelle chanteuse a fait le « Eras Tour » ?": "Le « Eras Tour », la tournée qui a rapporté le plus d'argent de l'histoire.", "Qui chante « Djadja » ?": "Aya Nakamura, en 2018.", "Qui chante « Balance ton quoi » ?": "Angèle, chanteuse belge, en 2019.", "Qui chante « Alors on danse » ?": "Stromae, chanteur belge, en 2009.", "Qui a allumé la vasque des Jeux olympiques de Paris 2024 ?": "Les deux champions ont allumé ensemble la vasque-montgolfière aux Tuileries.", "Quel nageur français a gagné 4 médailles d'or aux JO de Paris 2024 ?": "Léon Marchand, 4 titres olympiques en nage individuelle.", "Quel monument parisien a rouvert en décembre 2024 après un incendie ?": "Notre-Dame de Paris, cinq ans après l'incendie d'avril 2019.", "Quel chanteur était surnommé « le Fou chantant » ?": "Charles Trenet, à cause de son énergie sur scène : « Y'a d'la joie ! »", "Qui chantait « Non, je ne regrette rien » ?": "Édith Piaf, en 1960.", "Qui chantait « Ne me quitte pas » ?": "Jacques Brel, chanteur belge, en 1959.", "Quelle chanteuse a chanté « Bambino » et « Gigi l'amoroso » ?": "Dalida, née en Égypte de parents italiens.", "Que voulait dire « ORTF » ?": "L'ORTF a géré la radio et la télé publiques jusqu'en 1974.", "Dans quelle émission retrouvait-on Nounours, Nicolas et Pimprenelle ?": "« Bonne nuit les petits », avec le marchand de sable.", "Comment s'appelle le chien du « Manège enchanté » ?": "Pollux, le chien qui adore le sucre.", "Quel film de 1966 avec Bourvil et Louis de Funès a été le plus grand succès du cinéma français pendant 30 ans ?": "17 millions d'entrées. Seul « Titanic » l'a dépassé, en 1998.", "Quelle voiture Citroën était surnommée « la Deudeuche » ?": "La 2 CV, produite de 1948 à 1990.", "D'où le général de Gaulle a-t-il lancé l'appel du 18 juin 1940 ?": "Depuis Londres, à la radio de la BBC.", "Comment s'appelle le plombier moustachu de Nintendo ?": "Mario, qui était au départ… charpentier !", "Dans « Pat' Patrouille », quel chiot est pompier ?": "Marcus, le dalmatien pompier.", "Dans « Le Monde de Nemo », quel poisson est Dory ?": "Un chirurgien bleu qui oublie tout tout de suite.", "Comment s'appelle le cow-boy de « Toy Story » ?": "Woody, le shérif. Buzz l'Éclair est l'astronaute.", "Comment s'appelle la petite sirène de Disney ?": "Ariel, dans le dessin animé de 1989.", "Quel Pokémon est jaune avec des joues rouges ?": "Pikachu, un Pokémon de type électrique.", "Qui chantait « Les Feuilles mortes » ?": "Yves Montand, sur un poème de Jacques Prévert.", "Qui chantait « Les Copains d'abord » ?": "Georges Brassens, en 1964.", "Qui chantait « La Montagne » ?": "Jean Ferrat, en 1964.", "Qui chantait « Le Sud » ?": "Nino Ferrer, en 1975.", "Qui chantait « Femme libérée » ?": "Cookie Dingler, en 1984.", "Avec « Poupée de cire, poupée de son », France Gall a gagné l'Eurovision 1965 pour quel pays ?": "Pour le Luxembourg, avec une chanson de Serge Gainsbourg.", "Qui présentait « Intervilles » avec Léon Zitrone ?": "Guy Lux, avec Léon Zitrone et Simone Garnier.", "Qui présentait l'émission littéraire « Apostrophes » ?": "Bernard Pivot, de 1975 à 1990.", "Quel présentateur a tenu le journal de 13 h de TF1 pendant 33 ans ?": "Jean-Pierre Pernaut, de 1988 à 2021.", "Dans quel jeu télé fallait-il trouver un nombre avec 6 plaques, l'épreuve « Le compte est bon » ?": "« Des chiffres et des lettres », à l'antenne depuis 1965.", "Dans quelle émission pour enfants vivait Casimir ?": "Casimir, le gros dinosaure orange de « L'Île aux enfants ».", "Quel robot géant de dessin animé japonais passait dans « Récré A2 » à la fin des années 70 ?": "Goldorak, arrivé à la télé française en 1978.", "Dans « Les Tontons flingueurs », qui joue Fernand Naudin ?": "Lino Ventura, avec les dialogues de Michel Audiard.", "Dans « Fantômas » (1964), qui joue le commissaire Juve ?": "Louis de Funès en commissaire Juve, Jean Marais en Fantômas.", "Quel curé de cinéma, joué par Fernandel, parle avec le Christ ?": "Don Camillo, toujours fâché avec Peppone, le maire communiste.", "Qui est « le Grand Blond avec une chaussure noire » ?": "Pierre Richard, distrait et maladroit, en 1972.", "Dans le premier film « Les Bronzés », dans quel pays part la bande ?": "En Côte d'Ivoire, dans un club de vacances.", "Quel paquebot français a fait son dernier voyage en 1974 ?": "Le France, mis en service en 1962, a été vendu en 1977.", "Quel avion supersonique a volé de 1976 à 2003 ?": "Le Concorde reliait Paris à New York en environ 3 h 30.", "Quelle Renault était surnommée « la motte de beurre » ?": "Elle était peinte en jaune sable au début, d'où « la motte de beurre ».", "Qui a été élu président de la République en 1969 ?": "Georges Pompidou, mort en fonctions en 1974.", "Quel petit terminal relié au téléphone a précédé Internet en France ?": "Le Minitel, lancé au début des années 1980, arrêté en 2012.", "Quelle chaîne de télé est née en 1984, avec son fameux décodeur ?": "Canal+, première chaîne payante française.", "Quel casse-tête coloré a fait fureur au début des années 80 ?": "Inventé par le Hongrois Ernő Rubik en 1974.", "Quel jeu vidéo russe de 1984 consiste à empiler des pièces qui tombent ?": "Tetris, créé par Alexeï Pajitnov.", "En quelle année Astérix est-il apparu pour la première fois ?": "En 1959, dans le journal « Pilote ».", "Quel cycliste était surnommé « l'éternel second » ?": "Raymond Poulidor, 8 fois sur le podium sans jamais porter le maillot jaune.", "Quel Français a gagné 5 Tours de France entre 1978 et 1985 ?": "Bernard Hinault : 1978, 1979, 1981, 1982 et 1985.", "De quel instrument jouait Jimi Hendrix ?": "La guitare, qu'il jouait en gaucher.", "Quel youtubeur organise la course de voitures « GP Explorer » ?": "Squeezie, depuis 2022.", "Quel youtubeur a gravi l'Everest dans le film « Kaizen » (2024) ?": "Inoxtag, qui n'avait jamais fait d'alpinisme avant.", "Quelle appli a pour logo un petit fantôme sur fond jaune ?": "Snapchat, l'appli des messages qui disparaissent.", "Quel est le nom de l'assistant d'intelligence artificielle d'OpenAI ?": "ChatGPT, lancé fin 2022.", "Qui a sorti l'album « Civilisation » en 2021 ?": "Orelsan, rappeur normand.", "Dans quelle série une Américaine part-elle travailler à Paris ?": "« Emily in Paris », avec Lily Collins.", "Dans « Friends », comment s'appelle le café où se retrouve la bande ?": "Central Perk, à New York.", "Dans « Game of Thrones », quelle famille a un loup pour emblème ?": "Les Stark, avec leur devise « L'hiver vient ».", "Dans Harry Potter, quelle maison a un serpent pour emblème ?": "Serpentard, la maison de Drago Malefoy.", "Dans quel jeu vidéo 100 joueurs s'affrontent-ils sur une île en faisant des danses ?": "Fortnite, avec ses danses célèbres.", "Quel film a été le plus gros succès mondial de 2023 ?": "« Barbie », avec Margot Robbie.", "Qui a réalisé le film « Un p'tit truc en plus » (2024) ?": "Artus, humoriste, pour son premier film : plus de 10 millions d'entrées.", "Quel footballeur français a rejoint le Real Madrid en 2024 ?": "Kylian Mbappé a quitté le PSG pour le Real Madrid à l'été 2024.", "Qui a gagné le Ballon d'or 2025 ?": "Ousmane Dembélé, après sa grande saison avec le PSG.", "Quel club a gagné la Ligue des champions 2025 ?": "Le PSG, 5-0 en finale contre l'Inter Milan : sa première Ligue des champions.", "Quel pays a gagné l'Euro 2024 de football ?": "L'Espagne, quatrième titre européen, un record.", "Quel pays a gagné la Coupe du monde de football 2022 ?": "L'Argentine de Messi, contre la France, aux tirs au but.", "Quel tennisman espagnol a gagné Roland-Garros en 2024 et 2025 ?": "Carlos Alcaraz, déjà numéro 1 mondial à 19 ans.", "Quel basketteur français géant joue aux San Antonio Spurs ?": "Victor Wembanyama mesure plus de 2,20 m.", "Quel pays organise la Coupe du monde 2026 avec le Canada et le Mexique ?": "Les États-Unis, avec pour la première fois 48 équipes.", "Où auront lieu les Jeux olympiques d'hiver de 2030 ?": "Dans les Alpes françaises, presque 40 ans après Albertville 1992.", "Chez les ados, que veut dire « avoir le seum » ?": "« Seum » vient de l'arabe et veut dire « venin ».", "Chez les ados, qu'est-ce qu'un « crush » ?": "Un mot anglais : on a « un crush » sur quelqu'un qui nous plaît.", "Que veut dire « MDR » dans un message ?": "« Mort de rire », l'équivalent français de « LOL ».", "Comment s'appelle l'ami tigre de Winnie l'ourson ?": "Tigrou, qui rebondit sur sa queue.", "Dans « Peppa Pig », quel animal est Peppa ?": "Peppa est une petite cochonne, et George est son petit frère.", "Comment s'appelle le chien de Tintin ?": "Milou, un fox-terrier blanc.", "Quelle couleur obtient-on en mélangeant le bleu et le jaune ?": "Bleu + jaune = vert.", "Combien de pattes a une araignée ?": "8 pattes : c'est pour ça que l'araignée n'est pas un insecte.", "Quel est le plus grand animal du monde ?": "La baleine bleue peut dépasser 25 m de long.", "Quel est l'animal le plus rapide sur terre ?": "Le guépard dépasse les 100 km/h en pointe.", "Lequel de ces animaux est un mammifère ?": "Le dauphin respire de l'air et allaite ses petits.", "Dans « Cars », comment s'appelle la voiture de course rouge ?": "Flash McQueen, numéro 95.", "Dans « Shrek », quel animal est le meilleur ami de Shrek ?": "L'Âne, qui parle sans arrêt.", "Quelle princesse perd sa pantoufle de verre ?": "Cendrillon, qui doit rentrer avant minuit.", "Combien de nains vivent avec Blanche-Neige ?": "Sept nains : Prof, Grincheux, Joyeux, Timide, Atchoum, Dormeur et Simplet.", "Dans « Moi, moche et méchant », comment s'appelle le méchant qui adopte trois filles ?": "Gru, aidé de ses Minions.", "Comment s'appelle le hérisson bleu des jeux vidéo ?": "Sonic, le hérisson le plus rapide du monde.", "Comment s'appelle le rat cuisinier de « Ratatouille » ?": "Rémy, un rat qui rêve d'être chef à Paris.", "Dans « Encanto », quel est le don de Luisa ?": "Luisa peut soulever un âne ou une église !", "Dans « Vice-Versa », quelle émotion est toute bleue ?": "Tristesse, bleue et toute ronde.", "Dans « Lilo et Stitch », quel numéro d'expérience porte Stitch ?": "L'expérience 626, créée par un savant fou.", "Où habite Bob l'éponge ?": "À Bikini Bottom, dans un ananas sous la mer.", "Combien de couleurs compte un arc-en-ciel ?": "Rouge, orange, jaune, vert, bleu, indigo, violet.", "Quelle planète est surnommée « la planète rouge » ?": "Mars doit sa couleur à la rouille de son sol.", "Quel animal est le symbole de la France ?": "En latin, « gallus » veut dire à la fois « coq » et « Gaulois ».", "Que trouve-t-on caché dans la galette des rois ?": "Celui qui trouve la fève devient le roi ou la reine.", "Que veut dire « tomber dans les pommes » ?": "Perdre connaissance, s'évanouir.", "Combien de branches a un flocon de neige ?": "6 branches, parce que les cristaux de glace sont hexagonaux.", "Comment dit-on « Joyeux Noël » en espagnol ?": "« Feliz Navidad », comme la chanson.", "Avec quel fruit fait-on le guacamole ?": "L'avocat écrasé : une recette du Mexique.", "Quel est le plus grand océan du monde ?": "Le Pacifique couvre à lui seul un tiers de la planète.", "Quelle est la capitale du Maroc ?": "Rabat. Casablanca est plus grande, mais ce n'est pas la capitale.", "Quelle est la capitale de la Nouvelle-Zélande ?": "Wellington. Auckland est plus grande, mais ce n'est pas la capitale.", "Quelle est la capitale de l'Écosse ?": "Édimbourg, avec son château sur un ancien volcan.", "Dans quel pays se trouve Tombouctou ?": "Tombouctou, au Mali, au bord du désert du Sahara.", "Quel pays a pour capitale Oslo ?": "Oslo, capitale de la Norvège.", "Quelle est la monnaie du Japon ?": "Le yen, dont le symbole est ¥.", "Dans quelle chaîne de montagnes se trouve l'Everest ?": "L'Himalaya, entre le Népal et la Chine.", "Quel fleuve rejoint la Saône à Lyon ?": "Le Rhône et la Saône se rejoignent à Lyon, au quartier de la Confluence.", "Quelle île est surnommée « l'île de Beauté » ?": "La Corse, l'« île de Beauté ».", "Dans quelle ville siège le Parlement européen ?": "Strasbourg, mais il se réunit aussi à Bruxelles.", "Combien de régions compte la France métropolitaine ?": "13 régions depuis 2016, contre 22 avant.", "Quelle ville a le plus ancien marché de Noël de France ?": "Strasbourg : son marché de Noël existe depuis 1570.", "Dans quel pays le Père Noël s'appelle-t-il « Babbo Natale » ?": "En Italie : « Babbo » veut dire « papa ».", "Quel jour fête-t-on traditionnellement l'Épiphanie ?": "Le 6 janvier, pour l'arrivée des Rois mages, avec la galette.", "Quel fromage met-on dans la tartiflette ?": "Le reblochon, un fromage de Savoie.", "De quelle ville vient la bouillabaisse ?": "Marseille : à l'origine, une soupe de pêcheurs.", "Le cassoulet est une spécialité de quelle région ?": "Le Sud-Ouest : Castelnaudary, Toulouse et Carcassonne se disputent la meilleure recette.", "Quel conifère perd ses aiguilles en hiver ?": "Le mélèze, le seul conifère d'Europe qui perd ses aiguilles en hiver.", "Qui a peint « La Nuit étoilée » ?": "Vincent Van Gogh, en 1889, depuis sa chambre à Saint-Rémy-de-Provence.", "Qui a peint « Guernica » ?": "Pablo Picasso, en 1937, après le bombardement de la ville espagnole de Guernica.", "Qui a écrit « Germinal » ?": "Émile Zola, en 1885 : la vie des mineurs du Nord.", "Qui a écrit « Les Fleurs du mal » ?": "Charles Baudelaire, en 1857.", "Qui a écrit « L'Étranger » ?": "Albert Camus, en 1942.", "Qui a créé le personnage d'Arsène Lupin ?": "Maurice Leblanc, en 1905 : le « gentleman cambrioleur ».", "Qui a écrit « Le Comte de Monte-Cristo » ?": "Alexandre Dumas, en 1844 : la vengeance d'Edmond Dantès.", "Qui a composé « Les Quatre Saisons » ?": "Antonio Vivaldi, compositeur italien, vers 1725.", "Qui a composé le « Boléro » ?": "Maurice Ravel, en 1928.", "Combien de symphonies Beethoven a-t-il composées ?": "9 symphonies, dont la 9e avec l'« Hymne à la joie ».", "De quel instrument jouait Miles Davis ?": "Miles Davis, légende du jazz à la trompette.", "Quel organe produit l'insuline ?": "Le pancréas : l'insuline régule le sucre dans le sang.", "Quel est le plus grand organe du corps humain ?": "La peau : environ 2 m² chez un adulte.", "Combien de chromosomes possède un être humain ?": "46 chromosomes, soit 23 paires.", "Quel métal est liquide à température ambiante ?": "Le mercure, qu'on mettait autrefois dans les thermomètres.", "Quel gaz les plantes absorbent-elles pour vivre ?": "Le gaz carbonique. En échange, elles rejettent de l'oxygène.", "Quelle reine a régné 70 ans sur le Royaume-Uni ?": "Élisabeth II, de 1952 à 2022.", "Quel roi a fait construire le château de Versailles ?": "Louis XIV, le Roi-Soleil.", "Sur quelle île Napoléon est-il mort ?": "Sainte-Hélène, une île perdue dans l'Atlantique Sud, en 1821.", "Quelle bataille Napoléon a-t-il perdue en 1815 ?": "Waterloo, en Belgique, en 1815.", "Dans quelle ville Jeanne d'Arc a-t-elle été brûlée ?": "À Rouen, en 1431.", "Quel pharaon a un tombeau découvert presque intact en 1922 ?": "Toutânkhamon, découvert par l'archéologue Howard Carter.", "Quel pays a offert la statue de la Liberté aux États-Unis ?": "La France, en 1886.", "Qui a dit « Je pense, donc je suis » ?": "René Descartes, en 1637.", "Combien de cartes compte un jeu de belote ?": "32 cartes, du 7 à l'as.", "Au tarot, combien y a-t-il d'atouts, sans compter l'Excuse ?": "21 atouts, plus l'Excuse.", "Que vaut le chiffre romain L ?": "L = 50, C = 100, D = 500, M = 1 000.", "Combien de jours compte février une année bissextile ?": "29 jours, tous les 4 ans.", "Combien de joueurs une équipe de basket a-t-elle sur le terrain ?": "5 joueurs de chaque côté.", "Dans quel sport utilise-t-on un volant ?": "Le badminton.", "En Grand Chelem, combien de sets un homme doit-il gagner pour remporter un match ?": "3 sets gagnants, donc jusqu'à 5 sets.", "Quel animal est le logo de la marque Lacoste ?": "Le crocodile, surnom du tennisman René Lacoste.", "Que veut dire « avoir le cafard » ?": "Avoir des idées noires, le moral à zéro.", "Que veut dire « coûter les yeux de la tête » ?": "Être hors de prix."};
const RT = { tete: 25000, calc: 8000, vf: 7000, cult: 11000, enig: 20000, txt: 30000, proche: 18000, fam: 12000, multi: 16000 };

// Règle de points commune : bonne réponse = 500, plus 1 point par dixième de seconde restant sur le chrono
// Chaque catégorie vaut ~2 000 points sans le temps : la valeur d'une question dépend du nombre de questions de la catégorie
const BASE = (r) => ({ quiz: 400, music: 1000, draw: 1000, who: 1000, reflexe: 670, rafale: 500, visages: 500, quiest: 670, famille: 670, enigme: 670, tetes: 670 })[r.sub || r.type] || 500;
// bonne réponse = valeur de la question + 1 point par dixième de seconde restant (200 au plus)
const SPD = (B, D, ms) => B + Math.min(200, Math.floor(Math.max(0, D - (ms || 0)) / 100));

function calc() {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  let q, a;
  switch (R(0, 7)) { // calcul mental un peu corsé : il faut vraiment calculer
    case 0: { const x = R(146, 389), y = R(127, 368); q = `Combien font ${x} + ${y}`; a = x + y; break; }
    case 1: { const x = R(13, 19), y = R(6, 9); q = `Combien font ${x} × ${y}`; a = x * y; break; }
    case 2: { const x = R(412, 875), y = R(137, 386); q = `Combien font ${x} − ${y}`; a = x - y; break; }
    case 3: { const x = R(6, 9), y = R(6, 9), z = R(13, 47); q = `Combien font ${x} × ${y} + ${z}`; a = x * y + z; break; }
    case 4: { const x = R(23, 79); q = `Combien fait le triple de ${x}`; a = x * 3; break; }
    case 5: { const x = R(16, 60) * 4; q = `Combien font 25 % de ${x}`; a = x / 4; break; }
    case 6: { const x = R(12, 48) * 10; q = `Combien font 15 % de ${x}`; a = x * 15 / 100; break; }
    default: { const x = R(7, 12) * R(11, 19); q = `Combien fait le double de ${x}, moins 37`; a = x * 2 - 37; }
  }
  const opts = new Set([a]);
  for (const d of [1, -1, 10, -10, 2, -2, 11, 9]) { if (opts.size >= 4) break; if (Math.random() < 0.7 && a + d > 0) opts.add(a + d); }
  while (opts.size < 4) opts.add(a + R(3, 12));
  const ch = shuffle([...opts]);
  return { k: "calc", q: q + " ?", choices: ch.map(String), ok: ch.indexOf(a) };
}

// ---- Réflexe : l'écran passe au vert ; feintes possibles avant ----
const FEINTS = ["jaune", "bleu", "texte", "touche"];
const EMOS = ["⛄", "🦌", "🎁", "🎄", "⭐", "🍪", "🔔", "🧦"];
const CALM = 2500; // début calme : rien ne se passe pendant 2,5 s
// Variantes du Réflexe : la cible change (Père Noël, cochon, cadeau…), la couleur à attendre aussi
const CIBLES = [ // leurres qui ressemblent à la cible, pour piéger (mais jamais la même chose)
  ["🎅", "le Père Noël", ["🤶", "🧙‍♂️", "👴", "🧔", "🧝", "👲", "🎄", "🍓"]],
  ["🐷", "le cochon", ["🐮", "🐭", "🐹", "🐻", "🐨", "🐗", "🦛", "🐰"]],
  ["🦌", "le renne", ["🐐", "🐏", "🐂", "🐴", "🦙", "🐫", "🦒", "🐃"]],
  ["⛄", "le bonhomme de neige", ["🍦", "🍙", "🥚", "❄️", "🧊", "👻", "🌨️", "⚪"]],
  ["🎁", "le cadeau", ["📦", "🛍️", "🎀", "💝", "🧧", "📮", "🗳️", "🍱"]],
  ["⭐", "l'étoile", ["✴️", "🌼", "☀️", "🌻", "🏵️", "💫", "✨", "🔆"]],
];
const COULS = [
  { n: "VERT", go: "#1fbf5f", w: "#c81e3c", f: ["#ffc928", "#1e6ee8", "#ff8a2b"] },
  { n: "BLEU", go: "#1e6ee8", w: "#c81e3c", f: ["#1fbf5f", "#9b6bff", "#ffc928"] },
  { n: "JAUNE", go: "#ffc928", w: "#1b2a6b", f: ["#ff8a2b", "#1fbf5f", "#ff6fd8"] },
  { n: "ROSE", go: "#ff6fd8", w: "#14532d", f: ["#ff4d6d", "#9b6bff", "#ff8a2b"] },
];
const CHRONOS = [[10, 5], [8, 4], [12, 6], [10, 3]];
function reflexItem(kind, v) {
  const it = reflexItem0(kind, v | 0);
  it.go += CALM; it.feints.forEach((f) => (f.at += CALM)); it.calm = CALM;
  return it;
}
function reflexItem0(kind, v) {
  if (kind == "noel") {
    const [tg, tn, dec] = CIBLES[v % CIBLES.length];
    const go = 2500 + Math.floor(Math.random() * 4500), feints = [];
    for (let at = 600 + Math.floor(Math.random() * 400); at < go - 500; at += 750 + Math.floor(Math.random() * 450)) feints.push({ at, k: "emo", e: dec[Math.floor(Math.random() * dec.length)] });
    return { k: "noel", go, feints, tg, tn };
  }
  if (kind == "chrono") { const [n, hide] = CHRONOS[v % CHRONOS.length]; return { k: "chrono", go: n * 1000, hide, feints: [] }; }
  const cv = COULS[v % COULS.length];
  const go = 2200 + Math.floor(Math.random() * 4300);
  const n = Math.random() < 0.25 ? 0 : Math.random() < 0.6 ? 1 : 2;
  const feints = [], kinds = ["col", "col", "texte", "touche"];
  for (let i = 0; i < n; i++) { const k = kinds[Math.floor(Math.random() * kinds.length)]; feints.push({ at: 700 + Math.floor(Math.random() * Math.max(300, go - 1500)), k, c: k == "col" ? cv.f[Math.floor(Math.random() * cv.f.length)] : null }); }
  return { k: "vert", go, feints: feints.sort((a, b) => a.at - b.at), cv };
}

// ---- La famille en questions : fabriquée avec les dates de naissance (g.births) ----
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const SIGNES = [["Capricorne", 1, 19], ["Verseau", 2, 18], ["Poissons", 3, 20], ["Bélier", 4, 19], ["Taureau", 5, 20], ["Gémeaux", 6, 20], ["Cancer", 7, 22], ["Lion", 8, 22], ["Vierge", 9, 22], ["Balance", 10, 22], ["Scorpion", 11, 21], ["Sagittaire", 12, 21], ["Capricorne", 12, 31]];
const signe = (d, m) => SIGNES.find(([, mm, dd]) => m < mm || (m == mm && d <= dd))[0];
const ageAt = (b) => { const ref = { d: 19, m: 12, y: 2026 }; return ref.y - b.y - (b.m > ref.m || (b.m == ref.m && b.d > ref.d) ? 1 : 0); };
function parseBirth(txt) {
  const m = String(txt).match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})(?:\s*[\/.\-]\s*(\d{4}))?/); if (!m) return null;
  const d = +m[1], mo = +m[2], y = m[3] ? +m[3] : null; if (d < 1 || d > 31 || mo < 1 || mo > 12) return null;
  return { d, m: mo, y };
}
// Unités loufoques pour les jours vécus (chacune ne sort qu'une fois par soirée)
const UNITS = [
  ["eiffel", 1665, "qu'il y a de marches pour monter en haut de la tour Eiffel"],
  ["friends", 236, "qu'il y a d'épisodes de Friends"],
  ["piano", 88, "qu'il y a de touches sur un piano"],
  ["os", 206, "qu'il y a d'os dans le corps humain"],
  ["echecs", 64, "qu'il y a de cases sur un échiquier"],
  ["tarot", 78, "qu'il y a de cartes dans un jeu de tarot"],
  ["depts", 96, "qu'il y a de départements en France métropolitaine"],
  ["dalma", 101, "qu'il y a de chiens dans « Les 101 dalmatiens »"],
  ["usa", 50, "qu'il y a d'étoiles sur le drapeau américain"],
  ["metres", 330, "qu'il y a de mètres de hauteur à la tour Eiffel"],
];
const fmtN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
// Grands événements (date exacte) pour « Qui est né·e le plus près de … ? »
const EVTS = [
  [1940, 6, 18, "de l'appel du 18 juin du général de Gaulle", "L'appel du 18 juin"],
  [1944, 6, 6, "du Débarquement en Normandie", "Le Débarquement"],
  [1944, 8, 25, "de la libération de Paris", "La libération de Paris"],
  [1945, 5, 8, "de la fin de la guerre en Europe", "La fin de la guerre en Europe"],
  [1953, 6, 2, "du couronnement d'Élisabeth II", "Le couronnement d'Élisabeth II"],
  [1957, 10, 4, "du lancement de Spoutnik, le premier satellite", "Le lancement de Spoutnik"],
  [1958, 10, 4, "de la naissance de la Ve République", "La Ve République"],
  [1961, 4, 12, "du vol de Gagarine, premier homme dans l'espace", "Le vol de Gagarine"],
  [1967, 12, 3, "de la première greffe du cœur", "La première greffe du cœur"],
  [1968, 5, 13, "de la grande grève de Mai 68", "La grève générale de Mai 68"],
  [1969, 3, 2, "du premier vol du Concorde", "Le premier vol du Concorde"],
  [1969, 7, 21, "du premier pas sur la Lune", "Le premier pas sur la Lune"],
  [1970, 11, 9, "de la mort du général de Gaulle", "La mort du général de Gaulle"],
  [1971, 10, 1, "de l'ouverture de Disney World en Floride", "L'ouverture de Disney World"],
  [1974, 4, 6, "de la victoire d'ABBA à l'Eurovision avec « Waterloo »", "La victoire d'ABBA à l'Eurovision"],
  [1976, 1, 21, "du premier vol commercial du Concorde", "Le premier vol commercial du Concorde"],
  [1977, 8, 16, "de la mort d'Elvis Presley", "La mort d'Elvis Presley"],
  [1978, 7, 25, "de la naissance du premier bébé-éprouvette", "La naissance du premier bébé-éprouvette"],
  [1981, 5, 10, "de l'élection de François Mitterrand", "L'élection de François Mitterrand"],
  [1981, 9, 27, "de la mise en service du TGV", "Le premier TGV"],
  [1982, 6, 21, "de la toute première fête de la musique", "La première fête de la musique"],
  [1984, 1, 24, "de la sortie du premier ordinateur Macintosh", "Le premier Macintosh"],
  [1989, 11, 9, "de la chute du mur de Berlin", "La chute du mur de Berlin"],
  [1992, 2, 8, "de l'ouverture des JO d'hiver d'Albertville", "Les JO d'Albertville"],
  [1992, 4, 12, "de l'ouverture d'Euro Disney", "L'ouverture d'Euro Disney"],
  [1994, 5, 6, "de l'inauguration du tunnel sous la Manche", "Le tunnel sous la Manche"],
  [1995, 11, 22, "de la sortie de « Toy Story », premier film tout en images de synthèse", "La sortie de « Toy Story »"],
  [1996, 7, 5, "de la naissance de Dolly, la brebis clonée", "La naissance de Dolly"],
  [1997, 6, 26, "de la sortie du premier « Harry Potter »", "Le premier « Harry Potter »"],
  [1997, 8, 31, "de la mort de Lady Di", "La mort de Lady Di"],
  [1998, 7, 12, "de la France championne du monde de foot (3-0 contre le Brésil)", "La France championne du monde"],
  [1998, 9, 4, "de la création de Google", "La création de Google"],
  [1999, 8, 11, "de la grande éclipse totale de Soleil en France", "L'éclipse totale de Soleil"],
  [1999, 12, 26, "de la grande tempête de 1999", "La tempête de 1999"],
  [2000, 1, 1, "du passage à l'an 2000", "Le passage à l'an 2000"],
  [2001, 10, 23, "de la sortie du premier iPod", "Le premier iPod"],
  [2002, 1, 1, "de l'arrivée de l'euro", "L'arrivée de l'euro"],
  [2004, 2, 4, "de la création de Facebook", "La création de Facebook"],
  [2007, 1, 9, "de la présentation du premier iPhone", "Le premier iPhone"],
  [2008, 11, 4, "de l'élection de Barack Obama", "L'élection de Barack Obama"],
  [2018, 7, 15, "de la deuxième étoile des Bleus en Russie", "La France championne du monde 2018"],
  [2019, 4, 15, "de l'incendie de Notre-Dame de Paris", "L'incendie de Notre-Dame"],
  [2020, 3, 17, "du premier confinement", "Le premier confinement"],
  [2021, 4, 23, "du deuxième décollage de Thomas Pesquet vers l'espace", "Le décollage de Thomas Pesquet"],
  [2022, 9, 8, "de la mort de la reine Élisabeth II", "La mort d'Élisabeth II"],
  [2022, 12, 18, "de la finale de Coupe du monde Argentine-France", "La finale Argentine-France"],
  [2023, 5, 6, "du couronnement de Charles III", "Le couronnement de Charles III"],
  [2024, 7, 26, "de la cérémonie d'ouverture des JO de Paris", "L'ouverture des JO de Paris"],
  [2024, 12, 7, "de la réouverture de Notre-Dame de Paris", "La réouverture de Notre-Dame"],
  [2025, 5, 8, "de l'élection du pape Léon XIV", "L'élection du pape Léon XIV"],
  [2026, 2, 6, "de l'ouverture des JO d'hiver de Milan-Cortina", "L'ouverture des JO de Milan-Cortina"],
  [2026, 7, 19, "de la finale de la Coupe du monde 2026", "La finale de la Coupe du monde 2026"],
];
// Célébrités pour « Qui dans la famille est né·e le même jour que … ? » (peu importe l'année)
const STARS = [
  [1978, 2, 27, "Thomas Pesquet, l'astronaute"], [1985, 3, 26, "Keira Knightley, l'actrice de « Pirates des Caraïbes »", 1],
  [1957, 3, 29, "Christophe Lambert"], [1929, 4, 8, "Jacques Brel"], [1951, 5, 4, "Gérard Jugnot"],
  [1960, 5, 18, "Yannick Noah"], [1964, 5, 26, "Lenny Kravitz"], [1917, 5, 29, "John F. Kennedy"], [1963, 6, 9, "Johnny Depp"],
  [1910, 6, 11, "le commandant Cousteau"], [1972, 6, 19, "Jean Dujardin"],
  [1961, 7, 1, "Lady Diana", 1], [1982, 7, 7, "Julien Doré"],
  [1955, 8, 2, "Muriel Robin", 1], [1975, 8, 7, "Charlize Theron", 1], [1966, 8, 14, "David Hallyday"],
  [1963, 8, 14, "Emmanuelle Béart", 1], [1883, 8, 19, "Coco Chanel", 1], [1968, 9, 7, "Marcel Desailly, champion du monde 98"],
  [1933, 9, 10, "Karl Lagerfeld"], [1984, 9, 15, "le prince Harry"],
  [1956, 10, 19, "Thierry Beccaro, l'animateur de « Motus »"], [1968, 11, 30, "Laurent Jalabert, le champion cycliste"],
  [1915, 12, 12, "Frank Sinatra"], [1971, 12, 21, "-M- (Matthieu Chedid)"],
];
// Toutes les questions possibles ; chacune porte son modèle (t) pour éviter les répétitions
// Fêtes des prénoms (calendrier français), seulement les prénoms sûrs ; les surnoms sans saint sont ignorés
const SAINTS = { astrid: [27, 11, "la Sainte-Astrid"], camille: [14, 7, "la Sainte-Camille"], charlotte: [17, 7, "la Sainte-Charlotte"], elisabeth: [17, 11, "la Sainte-Élisabeth"], margaux: [16, 11, "la Sainte-Margaux (Marguerite)"], mathilde: [14, 3, "la Sainte-Mathilde"], baptiste: [24, 6, "la Saint-Jean-Baptiste"], erwann: [19, 5, "la Saint-Yves (Erwann)"], james: [25, 7, "la Saint-Jacques (James)"], leon: [10, 11, "la Saint-Léon"], louis: [25, 8, "la Saint-Louis"], patrice: [17, 3, "la Saint-Patrice"], paul: [29, 6, "la Saint-Paul"], clem: [23, 11, "la Saint-Clément"], phil: [3, 5, "la Saint-Philippe"], mamie: [12, 12, "la Sainte-Chantal (Mamie)"], papy: [11, 12, "la Saint-Daniel (Papy)"], val: [28, 4, "la Sainte-Valérie (Val)"], guigui: [10, 1, "la Saint-Guillaume (Guigui)"], aloyse: [21, 6, "la Saint-Aloïs (Aloyse)"], adriane: [8, 9, "la Sainte-Adrienne (Adriane)"] };
// « Famille tout court » : toutes les questions commencent par « Dans la famille, … »
function famQ(q) {
  if (/^dans la famille/i.test(q)) return q;
  q = q.replace(/^Qui dans la famille /, "Qui ").replace(/ dans la famille(?= ?\?)/, "").replace(/^Combien de (.+?) y a-t-il \?/, "Combien y a-t-il de $1 ?");
  return "Dans la famille, " + (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(q) && /^(Qui|Quel|Quelle|Combien|De|En|Selon|Est|Où|Comment|Pourquoi|Plus)\b/.test(q) ? q[0].toLowerCase() + q.slice(1) : q);
}
function famItems(...a) { return famItems0(...a).map((x) => ({ ...x, q: famQ(x.q) })); }
// Dates à ne jamais demander dans « Qui est né le … ? » (choix de Paul)
const SANS_DATE = ["10/3"];
function famItems0(births, perso, names, present) {
  const P = Object.entries(births).map(([name, b]) => ({ name, ...b, sg: signe(b.d, b.m) }));
  const out0 = [];
  // Questions perso écrites par l'animateur, à choix imposés (« … = bonne | autre | autre ») ; celles à une personne vont dans Secrets de famille (who)
  const pool = [...new Set([...(names || []), ...P.map((p) => p.name)])];
  (perso || []).forEach((x, i) => {
    // Réponses imposées par l'animateur : « question = bonne réponse | autre | autre »
    const own = (x.o || []).filter(Boolean); if (!own.length) return; /* questions à une personne : seulement dans Secrets de famille */ const others = own.length ? own : shuffle(pool.filter((n) => norm(n) != norm(x.a))).slice(0, 3); if (others.length < (own.length ? 1 : 3)) return;
    const ch = shuffle([x.a, ...others]); out0.push({ t: "perso" + i, k: "fam", q: x.q, choices: ch, ok: ch.indexOf(x.a), ...(x.w ? { why: x.w } : {}) });
  });
  if (P.length < 4) return out0;
  const Y = P.filter((p) => p.y);
  const pick4 = (good, pool) => { const others = shuffle(pool.filter((x) => x != good)).slice(0, 3); const ch = shuffle([good, ...others]); return { choices: ch, ok: ch.indexOf(good) }; };
  const uniqueMax = (cnt) => { const e = Object.entries(cnt).sort((a, b) => b[1] - a[1]); return e.length && (e.length == 1 || e[0][1] > e[1][1]) ? e[0][0] : null; };
  const le = (p) => `le ${p.d == 1 ? "1er" : p.d} ${MOIS[p.m - 1]}`;
  const nd = (p) => `${p.name} est né·e ${le(p)}${p.y ? " " + p.y : ""}`; // pour les explications 💡
  const out = [];
  const add = (t, it) => out.push({ t, ...it });
  // Qui dans la famille est né le … ? (date unique)
  for (const p of shuffle(P).slice(0, 4)) {
    if (P.some((o) => o != p && o.d == p.d && o.m == p.m)) continue;
    if (SANS_DATE.includes(p.d + "/" + p.m)) continue;
    add("ne_le", { k: "fam", why: nd(p) + ".", q: `Qui dans la famille est né ${le(p)} ?`, ...pick4(p.name, P.map((x) => x.name)) });
  }
  // Date partagée : plusieurs réponses à cocher
  const grp = {}; P.forEach((p) => ((grp[p.d + "/" + p.m] = grp[p.d + "/" + p.m] || []).push(p)));
  for (const g of shuffle(Object.values(grp).filter((g) => g.length >= 2 && !SANS_DATE.includes(g[0].d + "/" + g[0].m)))) {
    const oth = shuffle(P.filter((o) => !g.includes(o)).map((x) => x.name)).slice(0, Math.max(2, 6 - g.length));
    const ch = shuffle([...g.map((x) => x.name), ...oth]);
    add("multi", { k: "multi", why: g.map((x) => nd(x)).join(", ") + ".", q: `Qui dans la famille est né ${le(g[0])} ?`, choices: ch, oks: g.map((x) => ch.indexOf(x.name)).sort() });
  }
  // Signes
  for (const p of shuffle(P).slice(0, 2)) add("signe", { k: "fam", why: nd(p) + ", donc " + p.sg + ".", q: `De quel signe astrologique est ${p.name} ?`, ...pick4(p.sg, [...new Set(SIGNES.map((x) => x[0]))]) });
  const cs = {}; P.forEach((p) => (cs[p.sg] = (cs[p.sg] || 0) + 1));
  const top = uniqueMax(cs);
  if (top) add("signe_top", { k: "fam", why: `${cs[top]} personnes sont ${top}.`, q: "Quel est le signe le plus représenté dans la famille ?", ...pick4(top, [...new Set(SIGNES.map((x) => x[0]))]) });
  const sgx = shuffle(Object.keys(cs))[0]; add("signe_nb", { k: "proche", why: P.filter((x) => x.sg == sgx).map((x) => x.name).join(", ") + ".", q: `Combien de ${/[sx]$/.test(sgx) ? sgx : /eau$/.test(sgx) ? sgx + "x" : sgx + "s"} y a-t-il dans la famille ?`, ans: cs[sgx], unit: "" });
  // Mois le plus fêté, anniversaire le plus près de Noël
  const cm = {}; P.forEach((p) => (cm[MOIS[p.m - 1]] = (cm[MOIS[p.m - 1]] || 0) + 1));
  const tm = uniqueMax(cm); if (tm) add("mois_top", { k: "fam", why: `${cm[tm]} anniversaires en ${tm}.`, q: "Quel mois compte le plus d'anniversaires dans la famille ?", ...pick4(tm, MOIS) });
  // « Qui est né le plus près de … ? » : Noël et d'autres fêtes (une seule par manche)
  const FETES = [["noel", 25, 12, "de Noël"], ["valentin", 14, 2, "de la Saint-Valentin"], ["patrick", 17, 3, "de la Saint-Patrick"], ["poisson", 1, 4, "du 1er avril"], ["musique", 21, 6, "de la fête de la musique"], ["juillet", 14, 7, "du 14 juillet"], ["halloween", 31, 10, "d'Halloween"], ["nicolas", 6, 12, "de la Saint-Nicolas"], ["chandeleur", 2, 2, "de la Chandeleur"], ["epiphanie", 6, 1, "de l'Épiphanie (la galette)"], ["catherine", 25, 11, "de la Sainte-Catherine"], ["an", 1, 1, "du jour de l'An"]];
  const FX = FETES.slice(), seenS = new Set();
  for (const n of present || []) { const k = String(n).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().match(/[a-z]+/); const sx = k && SAINTS[k[0]]; if (sx && !seenS.has(k[0])) { seenS.add(k[0]); FX.push(["saint_" + k[0], sx[0], sx[1], "de " + sx[2], sx[2][0].toUpperCase() + sx[2].slice(1)]); } }
  for (const [fk, fd, fm, ftxt, fnom] of []) { // fêtes et saints retirés à la demande de Paul (14/12) : on garde événements et célébrités
    const dist = (p) => { const a = Date.UTC(2026, p.m - 1, p.d), x = Date.UTC(2026, fm - 1, fd); const dd = Math.abs(a - x) / 864e5; return Math.min(dd, 365 - dd); };
    const near = P.slice().sort((a, b) => dist(a) - dist(b));
    if (dist(near[0]) < dist(near[1])) add("fete_" + fk, { k: "fam", why: (fnom ? `${fnom}, c'est ${le({ d: fd, m: fm })}. ` : "") + nd(near[0]) + (dist(near[0]) ? ", à " + Math.round(dist(near[0])) + " jour" + (Math.round(dist(near[0])) > 1 ? "s" : "") + " près." : ", pile ce jour-là !"), q: `Qui dans la famille a son anniversaire le plus près ${ftxt} ?`, ...pick4(near[0].name, P.map((x) => x.name)) });
  }
  if (Y.length >= 4) {
    // « Qui est né·e le plus près de [grand événement] ? » : pour chacun, l'événement le plus proche de sa naissance
    const ts = (y, m, d) => Date.UTC(y, m - 1, d) / 864e5;
    for (const e of EVTS) {
      const te = ts(e[0], e[1], e[2]);
      const near = Y.slice().sort((a, b) => Math.abs(ts(a.y, a.m, a.d) - te) - Math.abs(ts(b.y, b.m, b.d) - te)), p = near[0];
      const g0 = Math.abs(ts(p.y, p.m, p.d) - te), g1 = Math.abs(ts(near[1].y, near[1].m, near[1].d) - te);
      if (p.y != e[0] || g0 > 120 || g1 - g0 < 45) continue; // même année, à 4 mois maximum, et sans ex æquo (Paul, 16/12)
      const others = shuffle(near.slice(1, 7)).slice(0, 3).map((x) => x.name), ch = shuffle([p.name, ...others]);
      add("evt_" + e[0] + e[1], { k: "fam", why: `${e[4]} : ${le({ d: e[2], m: e[1] })} ${e[0]}. ${nd(p)}` + (g0 ? `, à ${Math.round(g0)} jour${Math.round(g0) > 1 ? "s" : ""} près.` : ", le jour même !"), q: `Qui dans la famille est né·e le plus près ${e[3]} ?`, choices: ch, ok: ch.indexOf(p.name) });
    }
    // « Qui dans la famille est né·e le même jour que [célébrité] ? » (peu importe l'année)
    const seenJ = new Set();
    for (const e of shuffle(STARS)) {
      const key = e[1] + "/" + e[2]; if (seenJ.has(key)) continue;
      const hit = P.filter((p) => p.m == e[1] && p.d == e[2]); if (!hit.length) continue; seenJ.add(key);
      const oth = shuffle(P.filter((p) => !hit.includes(p)).map((x) => x.name)).slice(0, hit.length > 1 ? Math.max(2, 6 - hit.length) : 3);
      const ch = shuffle([...hit.map((x) => x.name), ...oth]), nom = e[3].split(",")[0], qq = `Qui dans la famille est né·e le même jour ${/^[AEIOUÉÈ]/.test(e[3]) ? "qu'" : "que "}${e[3]} (peu importe l'année) ?`;
      const why = `${nom[0].toUpperCase() + nom.slice(1)} est ${e[4] ? "née" : "né"} ${le({ d: e[2], m: e[1] })} ${e[0]}. ` + hit.map((x) => nd(x)).join(", ") + "."; // avec l'année de chacun (Paul, 16/12)
      if (hit.length > 1) add("meme_" + key, { k: "multi", why, q: qq, choices: ch, oks: hit.map((x) => ch.indexOf(x.name)).sort() });
      else add("meme_" + key, { k: "fam", why, q: qq, choices: ch, ok: ch.indexOf(hit[0].name) });
    }
    // « Qui est le plus âgé : X ou Y ? » retirée à la demande de Paul (14/12)
    const p = shuffle(Y)[0]; const nj = Math.round((Date.UTC(2026, 11, 19) - Date.UTC(p.y, p.m - 1, p.d)) / 864e5); // âge en jours : bien plus drôle à estimer
    add("age", { k: "proche", why: nd(p) + `, soit ${fmtN(nj)} jours le samedi 19 décembre (${ageAt(p)} ans).`, q: `Quel âge a ${p.name} ce soir, en jours ?`, ans: nj, unit: "jours" });
    const q = shuffle(Y)[0]; add("annee", { k: "proche", why: nd(q) + ".", q: `En quelle année est né·e ${q.name} ?`, ans: q.y, unit: "" });
    const yg = Y.slice().sort((a, b) => ageAt(a) - ageAt(b) || (b.y * 400 + b.m * 31 + b.d) - (a.y * 400 + a.m * 31 + a.d));
    // Plus difficile : 4 personnes d'âges voisins, jamais le bébé de la famille (trop évident)
    const i0 = yg.length >= 6 ? 1 + Math.floor(Math.random() * (yg.length - 5)) : 0, grp4 = yg.slice(i0, i0 + 4), ch4 = shuffle(grp4.map((x) => x.name));
    if (0) add("plus_jeune", { k: "fam", why: grp4.map(nd).join(" ; ") + ".", q: "Qui est le plus jeune parmi ces personnes ?", choices: ch4, ok: ch4.indexOf(grp4[0].name) });
    const cy = {}; Y.forEach((p) => (cy[p.y] = (cy[p.y] || 0) + 1));
    const tyy = uniqueMax(cy);
    if (tyy && cy[tyy] >= 2) add("annee_top", { k: "fam", why: Y.filter((x) => x.y == tyy).map((x) => x.name).join(", ") + ` sont né·es en ${tyy}.`, q: "Quelle année de naissance revient le plus souvent dans la famille ?", ...pick4(tyy, [tyy, ...shuffle(Object.keys(cy).filter((y) => y != tyy))]) });
    // Jours vécus, comptés à la date du jour (heure de Paris)
    const n0 = new Date(Date.now() + 3600e3), today = Date.UTC(n0.getUTCFullYear(), n0.getUTCMonth(), n0.getUTCDate());
    const days = (b) => Math.round((today - Date.UTC(b.y, b.m - 1, b.d)) / 864e5);
    const D = Y.map((p) => ({ p, n: days(p) })).filter((x) => x.n > 0);
    const z = shuffle(D)[0];
    if (z) add("jours_qui", { k: "fam", why: nd(z.p) + " : " + fmtN(z.n) + " jours jusqu'à aujourd'hui.", q: `Qui dans la famille a ${fmtN(z.n)} jours aujourd'hui ?`, ...pick4(z.p.name, D.filter((x) => x == z || Math.abs(x.n - z.n) > 300).map((x) => x.p.name)) });
    const w = shuffle(D)[0];
    if (w) add("jours_nb", { k: "proche", why: nd(w.p) + ".", q: `Combien de jours a vécu ${w.p.name} à ce jour ?`, ans: w.n, unit: "jours" });
    for (const [u, val, txt] of shuffle(UNITS)) {
      for (const x of shuffle(D)) {
        const r = x.n / val; if (r < 0.9 || r > 40) continue;
        const k = Math.max(1, Math.round(r)); if (Math.abs(x.n - k * val) / x.n > 0.12) continue;
        const bad = D.filter((o) => o != x && Math.abs(o.n - k * val) / (k * val) > 0.3).map((o) => o.p.name);
        if (bad.length < 3) continue;
        const ch = shuffle([x.p.name, ...shuffle(bad).slice(0, 3)]);
        add("jours_lol", { u, k: "fam", why: `${x.p.name} a vécu ${fmtN(x.n)} jours, et ` + (k == 1 ? `il y en a ${fmtN(val)}.` : `${k} × ${fmtN(val)} = ${fmtN(k * val)}.`), q: `Qui dans la famille a vécu à peu près ${k == 1 ? "autant" : k + " fois autant"} de jours ${txt} ?`, choices: ch, ok: ch.indexOf(x.p.name) });
        break;
      }
    }
  }
  // Totaux d'âges (Paul, 15/12) : deux groupes à 3–5 ans d'écart, ou une somme à estimer
  if (Y.length >= 6) {
    const lab = (g) => g.map((x) => x.name).join(" + "), sum = (g) => g.reduce((t, x) => t + ageAt(x), 0), det = (g) => (g.length > 1 ? g.map(ageAt).join(" + ") + " = " : "") + sum(g) + " ans", YA = Y.filter((x) => ageAt(x) >= 1);
    for (let k = 0; k < 400; k++) {
      const sh = shuffle(YA), na = 1 + Math.floor(Math.random() * 2), A = sh.slice(0, na), rest = sh.slice(na);
      const nb = na + 1 + Math.floor(Math.random() * 4), B = rest.slice(0, nb);
      if (B.length < nb) continue;
      const d = Math.abs(sum(A) - sum(B)); if (d < 3 || d > 5) continue;
      const win = sum(A) > sum(B) ? A : B, ch = shuffle([lab(A), lab(B)]);
      add("tot_cmp", { k: "fam", why: `${lab(A)} : ${det(A)}. ${lab(B)} : ${det(B)}.`, q: `Qui a le plus d'années au total ce soir : ${lab(A)}, ou ${lab(B)} ?`, choices: ch, ok: ch.indexOf(lab(win)) });
      break;
    }
    const G = shuffle(YA).slice(0, 2 + Math.floor(Math.random() * 3));
    add("tot_nb", { k: "proche", why: det(G) + ".", q: `Combien d'années ont ${lab(G)} à eux ${["deux", "trois", "quatre"][G.length - 2]}, ce soir ?`, ans: sum(G), unit: "ans" });
  }
  return [...out0, ...out];
}
// Choisit n questions sans répéter un modèle déjà posé dans la soirée (tant qu'il en reste d'autres)
function famPick(all, n, usedT, usedU) {
  const grp = (t) => (t.startsWith("jours") || t == "age" ? "jours" : t.startsWith("fete") ? "fete" : t.startsWith("evt") ? "evt" : t.startsWith("meme") ? "meme" : t);
  const pool = all.filter((x) => !x.u || !usedU.includes(x.u));
  let fresh = pool.filter((x) => !usedT.includes(x.t));
  if (!fresh.length) { usedT.length = 0; fresh = pool; famPick.wrapped = true; }
  const out = [], seen = new Set();
  for (const x of shuffle(fresh)) { if (out.length >= n) break; if (seen.has(grp(x.t))) continue; seen.add(grp(x.t)); out.push(x); }
  for (const x of shuffle(pool)) { if (out.length >= n) break; if (!out.includes(x) && !seen.has(grp(x.t))) { seen.add(grp(x.t)); out.push(x); } }
  for (const x of out) { usedT.push(x.t); if (x.u) usedU.push(x.u); }
  return out;
}

const VER = [
  "a déjà mis les pieds en Asie ?",
  "a déjà sauté en parachute ?",
  "a encore tous ses points sur son permis ?",
  "a déjà été flashé par un radar ?",
  "est déjà tombé en panne sèche ?",
  "s'est déjà fait enlever sa voiture par la fourrière ?",
  "a déjà eu un accrochage en se garant ?",
  "s'est déjà fait arrêter par les gendarmes au bord de la route ?",
  "a déjà conduit à gauche, en Angleterre ou ailleurs ?",
  "a déjà conduit une moto ?",
  "a déjà mis les pieds en Amérique ?",
  "a déjà mis les pieds en Afrique ?",
  "a déjà fait du saut à l'élastique ?",
  "a déjà fait de la plongée sous-marine ?",
  "a déjà dormi dans un aéroport ?",
  "a déjà perdu sa valise en voyage ?",
  "a déjà vu un volcan en activité ?",
  "a déjà nagé avec des dauphins ou des requins ?",
  "a déjà grimpé un sommet de plus de 3 000 mètres ?",
  "a déjà fait du surf ?",
  "est déjà monté à cheval ?",
  "a déjà pris un vol de plus de 10 heures ?",
  "a déjà fait un voyage en camping-car ?",
  "a déjà fait du ski hors piste ?",
];

// Questions qui doivent sortir dans la première manche de quiz (choix de Paul, 16/12/2026)
const QFORCE = ["Chez les jeunes, que veut dire « J'suis en goumin » ?", "Chez les anciens, que voulait dire « C'est bath ! » ?", "Chez les jeunes, que veut dire « La boulangerie est ouverte » ?", "Chez les anciens, que voulait dire « Elle a fait tapisserie » au bal ?"]; /* 2 par manche de quiz ou de rafale, une seule fois ; remises à zéro par « zero » */
const REACTS = ["😂", "😱", "👏", "🔥", "💩", "🎅"];
const PER = { who: 6, quiz: 8, music: 6, draw: 3, rafale: 10, reflexe: 5, verite: 6 };
const DUR = { who: 25000, sel: 25000, ver: 15000, quiz: 19000, music: 20000, draw: 30000 };
const RES = { who: 8000, quiz: 6000, music: 6000, draw: 6000, rafale: 3500, reflexe: 4000 };
const BAC = { /* petit bac éclair : mots acceptés automatiquement (sinon l'animateur décide) */
  "Un truc de Noël": "ange,angelot,avent,calendrier de l'avent,boule,boule de noël,bougie,bonnet,botte,bottes,bûche,bûche de noël,biscuit,bredele,bonhomme de neige,bonhomme en pain d'épices,cadeau,cadeaux,carte de voeux,chant de noël,chants,chaussette,chaussettes,cheminée,chocolat,chocolat chaud,clochette,cloche,crèche,couronne,cotillon,champagne,chapon,châtaigne,cannelle,clémentine,dinde,décoration,décorations,étoile,étoile filante,écharpe,elfe,elfes,emballage,enfant jésus,épicéa,feu de cheminée,feu de bois,foie gras,flocon,flocons,fête,famille,festin,fruits confits,gui,guirlande,guirlandes,gâteau,glace,givre,grand-mère,gants,houx,hiver,huîtres,igloo,illuminations,jésus,joseph,jouet,jouets,joyeux noël,lutin,lutins,lumières,luge,lettre au père noël,marie,marché de noël,messe de minuit,minuit,manteau,marrons,marrons glacés,mandarine,moufle,moufles,mère noël,messe,mages,neige,noël,nuit,nativité,orange,or,oie,papier cadeau,père noël,père fouettard,pain d'épices,papillote,papillotes,paquet,pôle nord,pull moche,pull de noël,patin,patins à glace,renne,rennes,rudolph,réveillon,ruban,rois mages,repas,santa,sapin,sapin de noël,saint nicolas,sucre d'orge,sapin,santon,santons,soulier,souliers,sorbet,stollen,traîneau,truffe,truffes,tradition,vin chaud,veillée,vacances,voeux,vitrine,vierge marie,yule,zibeline",
  "Un animal": "abeille,aigle,albatros,alligator,alpaga,âne,anguille,antilope,araignée,autruche,babouin,baleine,belette,bélier,biche,bison,blaireau,boa,bouc,bouquetin,bourdon,brebis,buffle,buse,cachalot,caille,calamar,canard,caniche,capybara,caribou,carpe,castor,cerf,chacal,chameau,chamois,chat,chauve-souris,cheval,chèvre,chevreuil,chien,chimpanzé,chinchilla,chouette,cigale,cigogne,cobra,cochon,coccinelle,colibri,condor,coq,corbeau,crabe,crapaud,crevette,criquet,crocodile,cygne,daim,dauphin,dinde,dindon,dromadaire,écureuil,éléphant,émeu,escargot,espadon,étoile de mer,faisan,faucon,fennec,flamant rose,fouine,fourmi,frelon,furet,gazelle,gecko,gerbille,girafe,gnou,goéland,gorille,grenouille,grillon,guépard,guêpe,hamster,hérisson,hermine,héron,hibou,hippopotame,hirondelle,homard,hyène,ibis,iguane,impala,jaguar,koala,lama,lapin,lézard,lièvre,limace,lion,lionne,loup,loutre,lynx,macaque,manchot,mante religieuse,marmotte,merle,mésange,méduse,moineau,mouche,mouette,moustique,mouton,mulet,mulot,murène,narval,orang-outan,orque,ornithorynque,otarie,ours,ours polaire,oursin,panda,panthère,paon,papillon,perroquet,perruche,phacochère,phoque,pie,pieuvre,pigeon,pingouin,piranha,poisson,poisson rouge,poney,porc,porc-épic,poule,poulet,poulpe,puce,puma,putois,python,raie,rat,raton laveur,renard,renne,requin,rhinocéros,rossignol,rouge-gorge,sanglier,sardine,saumon,sauterelle,scarabée,scorpion,serpent,singe,souris,suricate,tapir,tarentule,taupe,taureau,tigre,tortue,toucan,truite,vache,vautour,ver de terre,vipère,yak,zèbre,zébu",
  "Un fruit ou un légume": "abricot,ail,ananas,artichaut,asperge,aubergine,avocat,banane,betterave,blette,brocoli,brugnon,cacahuète,cassis,céleri,cerise,champignon,châtaigne,chou,chou-fleur,chou de bruxelles,ciboulette,citron,citron vert,citrouille,clémentine,coing,concombre,cornichon,courge,courgette,cresson,datte,échalote,endive,épinard,fenouil,fève,figue,fraise,framboise,fruit de la passion,goyave,grenade,griotte,groseille,haricot,haricot vert,kaki,kiwi,laitue,lentille,litchi,mâche,maïs,mandarine,mangue,marron,melon,mirabelle,myrtille,navet,nectarine,noisette,noix,noix de coco,oignon,olive,orange,pamplemousse,panais,papaye,pastèque,patate,patate douce,pêche,persil,petit pois,piment,pistache,poire,poireau,pois chiche,poivron,pomme,pomme de terre,potiron,prune,pruneau,radis,raisin,reine-claude,rhubarbe,roquette,rutabaga,salade,salsifis,tomate,topinambour,topinambour,vitelotte",
  "Un pays": "afghanistan,afrique du sud,albanie,algérie,allemagne,andorre,angleterre,angola,arabie saoudite,argentine,arménie,australie,autriche,azerbaïdjan,bahamas,belgique,bénin,biélorussie,birmanie,bolivie,bosnie,botswana,brésil,bulgarie,burkina faso,burundi,cambodge,cameroun,canada,cap-vert,centrafrique,chili,chine,chypre,colombie,comores,congo,corée,corée du nord,corée du sud,costa rica,côte d'ivoire,croatie,cuba,danemark,djibouti,écosse,égypte,émirats arabes unis,équateur,érythrée,espagne,estonie,états-unis,éthiopie,fidji,finlande,france,gabon,gambie,géorgie,ghana,grèce,groenland,guatemala,guinée,guyana,haïti,honduras,hongrie,inde,indonésie,irak,iran,irlande,islande,israël,italie,jamaïque,japon,jordanie,kazakhstan,kenya,kirghizistan,koweït,laos,lettonie,liban,libéria,libye,liechtenstein,lituanie,luxembourg,macédoine,madagascar,malaisie,malawi,maldives,mali,malte,maroc,maurice,mauritanie,mexique,moldavie,monaco,mongolie,monténégro,mozambique,namibie,népal,nicaragua,niger,nigeria,norvège,nouvelle-zélande,oman,ouganda,ouzbékistan,pakistan,palestine,panama,paraguay,pays-bas,pays de galles,pérou,philippines,pologne,portugal,qatar,roumanie,royaume-uni,russie,rwanda,salvador,sénégal,serbie,singapour,slovaquie,slovénie,somalie,soudan,sri lanka,suède,suisse,syrie,tadjikistan,taïwan,tanzanie,tchad,tchéquie,république tchèque,thaïlande,togo,tunisie,turquie,ukraine,uruguay,vatican,venezuela,vietnam,yémen,zambie,zimbabwe",
  "Un métier": "acteur,actrice,agriculteur,ambulancier,animateur,architecte,artisan,astronaute,avocat,aviateur,banquier,barman,berger,bibliothécaire,bijoutier,biologiste,boucher,boulanger,brancardier,bûcheron,caissier,caissière,cardiologue,carreleur,charcutier,charpentier,chauffeur,chef,chef cuisinier,chercheur,chimiste,chirurgien,coiffeur,coiffeuse,comédien,comptable,concierge,conducteur,cordonnier,couturier,couturière,couvreur,cuisinier,danseur,danseuse,décorateur,dentiste,designer,détective,développeur,directeur,docteur,douanier,éboueur,écrivain,éditeur,éducateur,électricien,éleveur,enseignant,épicier,esthéticienne,facteur,fermier,fleuriste,footballeur,forgeron,fromager,garagiste,gardien,gendarme,géomètre,graphiste,guide,horloger,hôtesse de l'air,hôtesse,huissier,illustrateur,infirmier,infirmière,informaticien,ingénieur,instituteur,institutrice,jardinier,journaliste,juge,kinésithérapeute,kiné,libraire,livreur,luthier,maçon,magicien,maire,maître-nageur,manager,mannequin,maraîcher,marin,mécanicien,médecin,menuisier,militaire,moine,moniteur,musicien,notaire,opticien,orthophoniste,ostéopathe,ouvrier,pâtissier,peintre,pêcheur,pharmacien,photographe,pilote,plombier,poissonnier,policier,pompier,pompiste,professeur,prof,psychologue,puéricultrice,quincaillier,réalisateur,receveur,reporter,restaurateur,sage-femme,secrétaire,serveur,serveuse,serrurier,soldat,sommelier,steward,styliste,surveillant,tailleur,taxi,technicien,traducteur,tapissier,urgentiste,vendeur,vendeuse,vétérinaire,vigneron,viticulteur,youtubeur,zoologiste",
  "Quelque chose qui se mange": "abricot,agneau,aïoli,andouillette,baguette,banane,beignet,beurre,biscuit,blanquette,boeuf,boeuf bourguignon,bonbon,boudin,bouillabaisse,brioche,brochette,brownie,bûche,burger,cake,canard,cannelé,carotte,cassoulet,caviar,céréales,chips,chocolat,choucroute,clafoutis,confiture,cookie,coq au vin,cordon bleu,couscous,crêpe,croissant,croque-monsieur,crumble,crevette,curry,dinde,donut,éclair,entrecôte,escalope,escargot,falafel,far breton,flan,fondue,fromage,frites,galette,gaufre,gâteau,gigot,glace,gratin,gratin dauphinois,hachis parmentier,hamburger,haricot,homard,huître,jambon,kebab,ketchup,lasagne,lasagnes,macaron,madeleine,mayonnaise,merguez,miel,moules,moules-frites,mousse au chocolat,muffin,nems,nougat,nouilles,nutella,oeuf,omelette,paella,pain,pain au chocolat,pain perdu,pâtes,pâté,pizza,poisson,pomme,popcorn,pot-au-feu,poulet,purée,quiche,raclette,ratatouille,ravioli,riz,risotto,rôti,salade,sandwich,sardine,saucisse,saucisson,saumon,semoule,soupe,spaghetti,steak,sushi,tacos,tajine,tarte,tarte tatin,tartiflette,tiramisu,tomate,tourte,truffe,veau,velouté,vol-au-vent,wrap,yaourt",
  "Un prénom": "adam,adrien,agathe,agnès,alain,albert,alexandre,alexis,alice,aline,amandine,amélie,anaïs,andré,anne,annie,antoine,arnaud,arthur,aurélie,axel,baptiste,béatrice,benjamin,benoît,bernard,bertrand,brigitte,bruno,camille,capucine,caroline,catherine,cécile,céline,charles,charlotte,chloé,christian,christine,claire,claude,clément,clémence,coralie,corinne,cyril,damien,daniel,david,delphine,denis,diane,didier,dominique,dylan,édouard,élise,élodie,emma,emmanuel,enzo,éric,ethan,étienne,eva,fabien,fabrice,florence,florian,franck,françois,françoise,frédéric,gabriel,gabrielle,gaël,gérard,gilles,guillaume,hélène,henri,hugo,inès,isabelle,jacques,jade,jean,jeanne,jérôme,joël,jonathan,joseph,juliette,julie,julien,justine,karine,kevin,laetitia,laura,laure,laurent,léa,léo,léon,léna,lilou,lina,louis,louise,lucas,luc,lucie,lucien,manon,marc,marcel,margaux,marie,marine,marion,martin,mathilde,mathieu,maxime,mélanie,michel,mickaël,monique,nadia,nathalie,nathan,nicolas,noé,noémie,océane,olivier,oscar,pascal,patrick,paul,pauline,philippe,pierre,quentin,raphaël,rémi,romain,rose,sabrina,samuel,sandrine,sarah,sébastien,simon,sophie,stéphane,sylvie,théo,thomas,timothée,tom,valentin,valérie,véronique,victor,victoire,vincent,virginie,xavier,yann,yves,zoé",
  "Une marque": "adidas,airbus,amazon,apple,asus,audi,auchan,bic,bmw,boulanger,bouygues,carrefour,casino,chanel,citroën,coca-cola,coca,colgate,converse,dacia,danone,darty,décathlon,dior,disney,durex,evian,facebook,fanta,ferrari,fiat,fnac,ford,free,google,gucci,haribo,hermès,heinz,honda,hp,ikea,intermarché,instagram,jaguar,kellogg's,kia,kinder,lacoste,lancôme,lego,leclerc,levi's,lidl,l'oréal,louis vuitton,lu,mcdonald's,mercedes,michelin,microsoft,milka,mini,monoprix,nespresso,nestlé,netflix,nike,nintendo,nivea,nokia,nutella,oasis,orange,orangina,panzani,pepsi,peugeot,philips,picard,playstation,porsche,puma,ray-ban,red bull,reebok,renault,rolex,samsung,sfr,shell,sony,spotify,starbucks,subway,suzuki,swatch,tesla,tiktok,total,toyota,twix,uber,vans,volkswagen,volvo,whirlpool,xbox,yamaha,youtube,zara"
};
const BACDUR = 40000, BACPTS = 500, BACBEST = 100;
const bacN = (x) => String(x || "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").replace(/^(l'|le |la |les |un |une |des |du |de la )/, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const bacK = (x) => bacN(x).split(" ").map((t) => (t.length > 3 ? t.replace(/[sx]$/, "") : t)).join(" ");
const BACSET = {}; for (const [c, L] of Object.entries(BAC)) BACSET[c] = [...new Set(L.split(",").map(bacK).filter(Boolean))];
const lev1 = (a, b) => { if (a == b) return true; if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && i < b.length && a[i] == b[i]) i++; return a.slice(i + 1) == b.slice(i + 1) || a.slice(i + 1) == b.slice(i) || a.slice(i) == b.slice(i + 1); };
const bacOk = (cat, k) => BACSET[cat].some((w) => w == k || (k.length >= 5 && w[0] == k[0] && lev1(w, k))); /* une faute de frappe tolérée */
const bacLetters = (cat) => { const n = {}; for (const w of BACSET[cat]) n[w[0]] = (n[w[0]] || 0) + 1; return Object.keys(n).filter((l) => n[l] >= 8 && /[a-z]/.test(l)); };
const CORDE = { duel: 9500, go: 3600, q: 15000, stop: 1500, pts: 500, best: 150 }; /* tir à la corde : durées (ms) et points */
const INTRO = 5000; // annonce de la manche
const PREP = 120000; // blind test : délai max avant que l'animateur lance l'extrait
// Partie mixte : nombre de questions par jeu pour qu'il dure environ 1 minute
const MIXN = { bac: 3, corde: 1, tetes: 3, enigme: 3, quiest: 3, visages: 4, quiz: 5, music: 3, draw: 2, rafale: 4, reflexe: 3, famille: 3, who: 4 };
const GAMES = ["quiz", "music", "draw", "rafale", "reflexe"];
const EXTRA = ["famille"]; // manche lancée seulement à la demande
const COLORS = 80; // couleur (0-7) + 8 × figurine (0-9)

const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/œ/g, "oe")
  .replace(/^(le|la|les|l|un|une|des|du|de)\b\s*/, "").replace(/[^a-z0-9]/g, "");
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 3; let p = Array.from({ length: n + 1 }, (_, i) => i); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
// Manche à main levée : la question s'affiche partout, on crie la réponse, l'animateur donne les points
const ORAL_OK = (r) => !!r && !r.finale && ["quiz", "music", "rafale", "bac"].includes(r.type);
const ansText = (r) => {
  if (r.type == "quiz") { const q = QUIZ[r.list[r.i]]; return q[1][q[2]]; }
  if (r.type == "music") { const t = MUSIC[r.list[r.i]]; return (r.mode == "year" ? r.good + " · " : "") + t[0] + " – " + t[1]; }
  const it = r.list[r.i]; if (!it) return "";
  if (it.k == "proche") return it.ans + (it.unit ? " " + it.unit : "");
  if (it.k == "txt") return it.a;
  if (it.k == "tete") return "Haut : " + it.names[0] + " · Yeux : " + it.names[1] + " · Bas : " + it.names[2];
  if (it.k == "multi") return it.oks.map((i) => it.choices[i]).join(" + ");
  if (it.qe) return it.who;
  return it.choices ? it.choices[it.ok] : "";
};
const CLIC = 250; // un appui de l'animateur : 2 appuis ≈ une bonne réponse sur téléphone (500 à 870)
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
    const u = new URL(req.url);
    if (u.pathname == "/img") return this.img(req, u);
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

  // Images de « Visages mélangés » : rangées dans la salle (jamais dans le code public)
  async img(req, u) {
    const g = this.g, f = (g.faces = g.faces || { morphs: [], photos: {} });
    const id = (u.searchParams.get("id") || "").replace(/[^a-z0-9]/gi, "").slice(0, 40);
    if (req.method == "GET") {
      const b = id && (await this.state.storage.get("img:" + id));
      return b ? new Response(b, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=86400", "access-control-allow-origin": "*" } }) : new Response("introuvable", { status: 404 });
    }
    if (req.method != "PUT" || !this.env.HOST_KEY || req.headers.get("x-key") !== this.env.HOST_KEY) return new Response("refusé", { status: 403 });
    if (u.searchParams.get("reset") == "1") { await this.state.storage.delete([...f.morphs.map((x) => "img:" + x.id), ...Object.values(f.photos).map((x) => "img:" + x)]); g.faces = { morphs: [], photos: {} }; this.save(); return new Response("vidé"); }
    if (u.searchParams.get("fw") == "1") { f.fw = JSON.parse(await req.text()); this.save(); return new Response(Object.keys(f.fw).length + " largeurs"); } // largeur et centre de chaque visage (Têtes à trois)
    if (u.searchParams.get("fav") == "1") { // mélanges préférés de Paul : ils sortent en premier
      const L = JSON.parse(await req.text()).map((x) => x.slice().sort().join("|"));
      for (const x of f.morphs) x.fav = L.includes([x.a, x.b].sort().join("|")) ? 1 : 0;
      this.save(); return new Response(f.morphs.filter((x) => x.fav).length + " préférés");
    }
    const buf = new Uint8Array(await req.arrayBuffer()); if (!id || buf.length > 120000) return new Response("image trop grosse", { status: 400 });
    await this.state.storage.put("img:" + id, buf);
    const a = u.searchParams.get("a"), b = u.searchParams.get("b"), n = u.searchParams.get("name");
    if (n) f.photos[n] = id; else if (a && b) f.morphs.push({ id, a, b });
    this.save(); return new Response("ok " + f.morphs.length + " mélanges, " + Object.keys(f.photos).length + " photos");
  }
  visItems(count) {
    const g = this.g, f = g.faces || { morphs: [], photos: {} }, names = Object.keys(f.photos);
    let used = (g.used.vis = g.used.vis || []); let free = f.morphs.filter((x) => !used.includes(x.id));
    if (free.length < count) { used.length = 0; free = f.morphs.slice(); this.wrapped = true; }
    const out = [], seen = new Set();
    // les préférés d'abord (au hasard), les autres seulement quand les préférés sont tous sortis
    for (const x of [...shuffle(free.filter((x) => x.fav)), ...shuffle(free.filter((x) => !x.fav))]) { // pas deux fois la même personne dans une manche
      if (out.length >= count) break; if (seen.has(x.a) || seen.has(x.b)) continue;
      seen.add(x.a); seen.add(x.b); used.push(x.id);
      const ch = names.slice().sort((p, q) => p.localeCompare(q, "fr")); // la liste de tout le monde, on en coche 2
      out.push({ k: "multi", vis: 1, q: "Qui se cache dans ce mélange ?", img: x.id, choices: ch, oks: [ch.indexOf(x.a), ch.indexOf(x.b)].sort(), reveal: [[x.a, f.photos[x.a]], [x.b, f.photos[x.b]]] });
    }
    return out;
  }
  // « Qui est-ce ? » : une photo de la famille qui se dévoile, ou des indices tirés des dates de naissance
  qeItems(count) {
    const g = this.g, P = (g.faces || {}).photos || {}, pn = Object.keys(P).sort((p, q) => p.localeCompare(q, "fr"));
    const B = Object.entries(g.births || {}).filter(([, b]) => b && b.m && b.d), bn = B.map(([n]) => n).sort((p, q) => p.localeCompare(q, "fr"));
    const nB = B.length >= 4 ? Math.floor(count / 2) : 0, nP = pn.length >= 4 ? count - nB : 0;
    const take = (key, pool, n) => { let used = (g.used[key] = g.used[key] || []); let free = pool.filter((x) => !used.includes(x)); if (free.length < n) { used.length = 0; free = pool.slice(); this.wrapped = true; } const out = shuffle(free).slice(0, n); used.push(...out); return out; };
    const nrm = (s) => String(s).normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase();
    const photoOf = (n) => { const k = pn.find((p) => nrm(p) == nrm(n)) || pn.find((p) => nrm(p).startsWith(nrm(n)) || nrm(n).startsWith(nrm(p))); return k ? P[k] : null; };
    const ph = take("qeP", pn, nP).map((n) => ({ k: "qe", qe: "photo", q: "Qui est-ce ?", img: P[n], fx: 30 + Math.floor(Math.random() * 40), fy: 30 + Math.floor(Math.random() * 30), choices: pn, ok: pn.indexOf(n), who: n }));
    const SAISON = (m) => (m == 12 || m <= 2 ? "en hiver" : m <= 5 ? "au printemps" : m <= 8 ? "en été" : "en automne");
    const ind = take("qeB", bn, nB).map((n) => {
      const b = g.births[n], clues = [], JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
      if (b.y) clues.push("Né·e dans les années " + (b.y < 2000 ? String(b.y).slice(2, 3) + "0" : b.y - (b.y % 10)));
      clues.push("Né·e " + SAISON(b.m));
      if (b.y) clues.push("Né·e un " + JOURS[new Date(Date.UTC(b.y, b.m - 1, b.d)).getUTCDay()]);
      clues.push("Signe : " + signe(b.d, b.m));
      if (!b.y) clues.push("Né·e en " + MOIS[b.m - 1]);
      clues.push("Né·e un " + b.d + (b.d == 1 ? "er" : "") + " du mois");
      return { k: "qe", qe: "ind", q: "Qui est-ce ?", clues, choices: bn, ok: bn.indexOf(n), who: n, pimg: photoOf(n), date: b.d + (b.d == 1 ? "er" : "") + " " + MOIS[b.m - 1] + (b.y ? " " + b.y : "") };
    });
    const out = []; while (ph.length || ind.length) { if (ph.length) out.push(ph.shift()); if (ind.length) out.push(ind.shift()); }
    return out;
  }
  online() { const o = new Set(); for (const s of this.socks.values()) if (s.pid && this.g.players[s.pid]) o.add(s.pid); return o; }
  send(s, m) { try { s.ws.send(JSON.stringify(m)); } catch (e) { } }
  // Tirage qui mélange les publics : une question de chaque groupe à tour de rôle (sans répétition dans la soirée)
  forced() { /* 2 questions imposées pas encore sorties (index dans QUIZ), une seule fois chacune */
    const done = this.g.used.qforce || (this.g.used.qforce = []), out = [];
    for (const t of QFORCE) { const i = QUIZ.findIndex((q) => q[0] == t); if (i >= 0 && !done.includes(t) && out.length < 2) { out.push(i); done.push(t); } }
    return out;
  }
  pickMix(kind, n, items, tagOf) {
    const used = this.g.used[kind] || (this.g.used[kind] = []);
    const groups = {}; items.forEach((x, i) => (groups[tagOf(x)] = groups[tagOf(x)] || []).push(i));
    const tags = shuffle(Object.keys(groups)), out = [];
    if (kind == "quiz") { out.push(...(n > 3 ? this.forced() : [])); for (const t of QFORCE) { const i = items.findIndex((q) => q[0] == t); for (const G of Object.values(groups)) { const at = G.indexOf(i); if (at >= 0) G.splice(at, 1); } } } /* imposées : jamais tirées au hasard */
    for (let k = 0; out.length < n && k < n * 4; k++) {
      const G = groups[tags[k % tags.length]];
      let free = G.filter((i) => !used.includes(i) && !out.includes(i));
      if (!free.length) { for (const i of G) { const at = used.indexOf(i); if (at >= 0) used.splice(at, 1); } free = G.filter((i) => !out.includes(i)); }
      if (free.length) { const i = shuffle(free)[0]; out.push(i); used.push(i); }
    }
    return kind == "quiz" ? shuffle(out) : out;
  }

  pick(kind, n, len) {
    const used = this.g.used[kind] || (this.g.used[kind] = []);
    let free = [...Array(len).keys()].filter((i) => !used.includes(i));
    if (free.length < n) { this.g.used[kind] = []; free = [...Array(len).keys()]; this.wrapped = true; }
    const out = shuffle(free).slice(0, n); this.g.used[kind].push(...out); return out;
  }

  onMsg(s, m) {
    const g = this.g;
    if (m.t == "hello") {
      if (m.key && this.env.HOST_KEY && m.key === this.env.HOST_KEY) s.anim = true;
      if (m.tele) { s.tele = true; this.send(s, { t: "ink-all", strokes: this.strokes }); return this.push(); } // écran télé : spectateur, sans joueur
      let pid = m.pid && g.players[m.pid] ? m.pid : null;
      const name = String(m.name || "").trim().replace(/\s+/g, " ").slice(0, 16);
      const col = Math.abs(parseInt(m.col)) % COLORS || 0;
      if (!pid && name) { // déconnecté (téléphone changé, page effacée…) : on retrouve son joueur et ses points par son prénom
        const on = this.online(), back = Object.entries(g.players).find(([id, p]) => p.name.toLowerCase() == name.toLowerCase() && (!on.has(id) || m.take));
        if (back) { pid = back[0]; for (const o of this.socks.values()) if (o !== s && o.pid == pid) o.pid = null; } // l'ancien écran revient à « Qui es-tu ? »
      }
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
      g.guests = clean(m.list); g.kids = clean(m.kids); if (Array.isArray(m.absents)) g.absents = clean(m.absents); // absents : réponses possibles, mais pas dans la liste des joueurs
      this.save(); return this.push();
    }
    if (m.t == "rename" && s.anim && typeof m.from == "string" && typeof m.to == "string") {
      /* renomme une personne partout : liste, anniversaires, photos, questions bonus, joueurs */
      const a = m.from.trim(), b = m.to.trim().slice(0, 16); if (!a || !b) return;
      const re = new RegExp("(?<![\\p{L}\\p{N}])" + a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "gu");
      this.g = JSON.parse(JSON.stringify(this.g).replace(re, b.replace(/["\\]/g, ""))); this.save(); return this.push();
    }
    if (m.t == "births" && s.anim && typeof m.txt == "string") {
      const b = {};
      for (const line of m.txt.split("\n").slice(0, 80)) { const i = line.indexOf(":"); if (i < 1) continue; const name = line.slice(0, i).trim().slice(0, 16); const d = parseBirth(line.slice(i + 1)); if (name && d) b[name] = d; }
      g.births = b; this.save(); return this.push();
    }
    if (m.t == "son" && s.anim) { g.sonTous = !!m.all; this.save(); return this.push(); }
    if (m.t == "bonus" && s.anim && typeof m.txt == "string") {
      // Questions bonus : « Qui ronfle le plus fort ? = Prénom », la bonne réponse est fixée par l'animateur
      g.bonus = m.txt.split("\n").slice(0, 40).map((l) => { let w = ""; { const k = l.indexOf(" // "); if (k > 0) { w = l.slice(k + 4).trim().slice(0, 200); l = l.slice(0, k); } } const i = l.lastIndexOf("="); if (i < 1) return null; let q = l.slice(0, i).trim().slice(0, 140), parts = l.slice(i + 1).split("|").map((s) => s.trim().slice(0, 24)).filter(Boolean), a = parts[0], o = parts.slice(1, 4); if (!q || !a) return null; q = q.replace(/^Qui (?=.*\bqui\b)/i, ""); if (!o.length && !/\bqui\b/i.test(q)) q = "Qui " + q; if (!q.endsWith("?")) q += " ?"; return { q: q[0].toUpperCase() + q.slice(1), a, o, ...(w ? { w } : {}) }; }).filter(Boolean);
      this.save(); return this.push();
    }
    const p = s.pid && g.players[s.pid]; if (!p && !s.anim) return;
    if (m.t == "emo") { if (p && REACTS.includes(m.e)) for (const x of this.socks.values()) if (x.tele) this.send(x, { t: "emo", e: m.e, n: p.name }); return; } /* réactions : relayées à la télé, rien n'est gardé */
    if (m.t == "word") { /* petit bac : un mot proposé */
      const r = g.round; if (!p || !r || r.type != "bac" || r.step != "q" || r.oral) return;
      const T = r.team, side = T.A.includes(s.pid) ? "A" : T.B.includes(s.pid) ? "B" : null; if (!side) return;
      const txt = String(m.s || "").trim().replace(/\s+/g, " ").slice(0, 32), k = bacK(txt), it = r.list[r.i]; if (!k) return;
      const say = (st, x) => this.send(s, { t: "wordr", st, txt, x: x || "" });
      if (k[0] != it.L.toLowerCase()) return say("lettre");
      const dup = r.words.find((w) => w.i == r.i && w.side == side && w.k == k); if (dup) return say("double", dup.pid == s.pid ? "toi" : (g.players[dup.pid] || {}).name);
      if (r.words.filter((w) => w.pid == s.pid && w.i == r.i).length >= 40) return;
      const st = bacOk(it.cat, k) ? "ok" : "?"; r.words.push({ id: rid(), i: r.i, pid: s.pid, side, txt, k, st });
      say(st); this.save(); return this.pushSoon();
    }
    if (m.t == "bacv" && s.anim) { const r = g.round, w = r && r.type == "bac" && r.words.find((x) => x.id == m.id); if (!w) return; w.st = m.ok ? "ok" : "no"; for (const x of r.words) if (x.i == w.i && x.side == w.side && x.k == w.k) x.st = w.st; this.save(); return this.push(); }
    if (m.t == "bacpt" && s.anim) { const r = g.round; if (!r || r.type != "bac" || !r.oral || r.i >= r.list.length) return; const o = (r.oc[r.i] = r.oc[r.i] || { A: 0, B: 0 }), k = m.side == "B" ? "B" : "A"; o[k] = Math.max(0, o[k] + (m.d < 0 ? -1 : 1)); this.save(); return this.push(); }
    if (m.t == "pull") { const r = g.round; if (p && r && r.type == "corde" && (r.step == "q" || r.step == "stop") && r.start) { const lim = ((Math.min(Date.now(), r.start + CORDE.q) - r.start) / 1000) * 22 + 10; r.taps[s.pid] = Math.max(r.taps[s.pid] || 0, Math.min(Math.floor(+m.c || 0), lim)); } return; } /* clics du tir à la corde (cumul), limités à 22 par seconde */
    const r = g.round;
    if (!p && ["col", "vote", "ans", "tap", "guess", "ink", "clear"].includes(m.t)) return; // l'animateur ne joue pas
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
    if (m.t == "ans" && r && (r.type == "quiz" || r.type == "music" || r.type == "rafale") && r.step == "q" && !r.oral && !(r.answers[s.pid] && r.answers[s.pid].v != null) && !(r.type == "music" && s.anim && !r.audio)) {
      // On peut changer d'avis jusqu'à la fin : la dernière réponse compte, avec le temps du dernier appui (Paul, 15/12)
      const v = m.v != null && isFinite(+m.v) ? +m.v : null;
      const mm = Array.isArray(m.m) ? [...new Set(m.m.map(Number))].filter((x) => x >= 0 && x < 60).sort() : null;
      if (mm && !mm.length) { delete r.answers[s.pid]; return this.push(); }
      if (Array.isArray(m.t3) && r.type == "rafale" && r.list[r.i].k == "tete") { // Têtes à trois : un choix par bande (-1 = rien)
        const t3 = [0, 1, 2].map((i) => (Number.isInteger(m.t3[i]) && m.t3[i] >= 0 && m.t3[i] < 4 ? m.t3[i] : -1));
        if (t3.every((x) => x < 0)) delete r.answers[s.pid]; else r.answers[s.pid] = { c: -1, t3, ms: Math.max(0, Date.now() - r.start) };
        return this.push();
      }
      const tx = typeof m.s == "string" ? m.s.trim().slice(0, 40) : null; if (m.s != null && !tx) { delete r.answers[s.pid]; return this.push(); }
      if (v == null && !mm && !tx && !(Number.isInteger(+m.c) && +m.c >= 0)) return;
      const itT = r.type == "rafale" && tx && r.list[r.i] && r.list[r.i].k == "txt" ? r.list[r.i] : null;
      if (itT && r.answers[s.pid] && r.answers[s.pid].ok) return; // énigme déjà trouvée : on ne la perd plus
      r.answers[s.pid] = { c: mm || tx ? -1 : +m.c, mm, v, s: tx, ms: Math.max(0, Date.now() - r.start) };
      if (itT) { // énigme : les propositions s'affichent chez tout le monde, comme au dessin (Paul, 16/12) ; une bonne réponse reste cachée
        const ok = txtOk(tx, itT.acc); if (ok) r.answers[s.pid].ok = 1;
        if (r.efi !== r.i) { r.efi = r.i; r.efeed = []; }
        r.efeed.push(ok ? { n: g.players[s.pid]?.name || "?", ok: 1 } : { n: g.players[s.pid]?.name || "?", txt: tx }); r.efeed = r.efeed.slice(-10);
      }
      this.checkDone(); return this.push();
    }
    if (m.t == "tap" && r && r.type == "reflexe" && r.step == "q" && !(s.pid in r.taps)) {
      if (m.early) { r.taps[s.pid] = { early: 1 }; p.score = Math.max(0, p.score - 150); }
      else r.taps[s.pid] = { ms: Math.max(r.list[r.i].k == "chrono" ? 0 : 60, Math.min(5000, isFinite(+m.ms) ? +m.ms : 5000)) };
      this.checkDone(); return this.push();
    }
    if (m.t == "guess" && r && r.type == "draw" && r.step == "q" && s.pid != r.drawer && !(s.pid in r.found)) {
      const txt = String(m.txt || "").trim().slice(0, 40); if (!txt) return;
      const a = norm(txt), b = norm(r.word);
      if (a == b || (b.length >= 5 && lev(a, b) <= 1)) {
        const x = r.x2 ? 2 : 1, k = Object.keys(r.found).length, pts = (BASE(r) + Math.round(Math.max(0, r.ends - Date.now()) / DUR.draw * 60) * 10) * x; /* rapidité : jusqu'à +600 si on trouve tout de suite, 0 à la fin */
        r.found[s.pid] = pts; p.score += pts;
        const d = g.players[r.drawer]; if (d) { d.score += 100 * x; r.drawerPts += 100 * x; }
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
    if (m.t == "start" && m.game == "mix") {
      g.mixLoop = false; g.playlist = this.tourList();
      this.clear(); return this.nextInPlaylist();
    }
    if (m.t == "start") { g.playlist = []; g.mixLoop = false; }
    if (m.t == "start" && m.game == "famille") return this.startRound("famille");
    if (m.t == "start" && m.game == "who") return this.startRound("who"); /* Secrets de famille */
    if (m.t == "start" && m.game == "visages") return this.startRound("visages");
    if (m.t == "start" && m.game == "quiest") return this.startRound("quiest");
    if (m.t == "start" && m.game == "tetes") return this.startRound("tetes");
    if (m.t == "start" && m.game == "enigme") return this.startRound("enigme");
    if (m.t == "start" && m.game == "corde" && s.anim) return this.startRound("corde");
    if (m.t == "start" && m.game == "bac" && s.anim) return this.startRound("bac");
    if (m.t == "start" && (GAMES.includes(m.game) || m.game == "random")) {
      let game = m.game;
      if (game == "random") game = shuffle(GAMES.filter((x) => x != g.last && (x != "who" || (g.bonus || []).length) && ((x != "draw" && x != "verite") || this.online().size >= 2)))[0];
      return this.startRound(game);
    }
    if (m.t == "next" && r) return this.advance();
    if (m.t == "endround" && s.anim && r && !r.finale && r.type != "pause" && r.step == "res") { this.clear(); r.i = r.list.length; r.teamShown = false; return this.beginItem(); } // l'animateur termine la manche entre deux questions
    if (m.t == "oral" && s.anim) { // bouton « à main levée / sur téléphone » de la manche qui vient
      if (r && r.step == "intro" && ORAL_OK(r)) { r.oral = !(r.oral == null ? !!g.oralNext : r.oral); g.oralNext = false; } else g.oralNext = !g.oralNext;
      this.save(); return this.push();
    }
    if ((m.t == "pts" || m.t == "ptsUndo") && s.anim) { // l'animateur donne 100 points en un appui, à une personne ou à une équipe, à tout moment
      const tg = m.t == "ptsUndo" ? g.lastPts : m.team ? { team: m.team } : { pid: m.pid }; if (!tg) return;
      const T = r && r.team, ids = tg.team ? (T && (tg.team == "A" ? T.A : T.B)) || [] : [tg.pid];
      const sign = m.t == "ptsUndo" ? -1 : 1, P = CLIC * sign, live = ids.filter((x) => g.players[x]); if (!live.length) return;
      for (const pid of live) {
        g.players[pid].score += P;
        if (r && (r.step == "q" || r.step == "res")) { r.hp = r.hp || {}; r.hp[pid] = (r.hp[pid] || 0) + P; if (r.hp[pid] <= 0) delete r.hp[pid]; } // points donnés pendant cette question (affichés sur la régie)
        if (r && r.oral && (r.step == "q" || r.step == "res")) { r.og = r.og || {}; r.og[pid] = (r.og[pid] || 0) + P; if (r.og[pid] <= 0) delete r.og[pid]; if (r.step == "res") r.gains = { ...r.og }; }
      }
      const label = tg.team ? (tg.team == "A" ? T.a : T.b) : g.players[tg.pid].name, key = tg.team || tg.pid, now = Date.now();
      if (g.toast && g.toast.key == key && now - g.toast.at < 6000) { g.toast.sum += P; g.toast.at = now; } else g.toast = { id: rid(), key, label, pid: tg.pid || null, sum: P, at: now };
      if (g.toast.sum <= 0) g.toast = null;
      g.lastPts = sign > 0 ? tg : g.lastPts; this.save(); return this.push();
    }
    if (m.t == "showch" && r && r.oral) { r.showCh = true; this.save(); return this.push(); }
    if (m.t == "teamq") { g.teamNext = !g.teamNext; this.save(); return this.push(); } // la prochaine question se joue en équipe
    if (m.t == "finale") { this.clear(); g.playlist = []; return this.startRound("finale"); } // étape finale, quand l'animateur veut
    if (m.t == "tour" && r && r.step == "fbilan") { this.clear(); g.mixLoop = false; g.playlist = this.tourList(); return this.nextInPlaylist(); } // nouveau tour après la finale
    if (m.t == "absents" && Array.isArray(m.list)) { g.absents = m.list.map((x) => String(x).trim().slice(0, 30)).filter(Boolean); this.save(); return this.push(); }
    if (m.t == "teaminfo") { g.couples = (m.couples || []).filter((c) => Array.isArray(c) && c.length == 2).map((c) => c.map((x) => String(x).slice(0, 30))); g.filles = (m.filles || []).map((x) => String(x).slice(0, 30)); g.garcons = (m.garcons || []).map((x) => String(x).slice(0, 30)); this.save(); return this.push(); }
    if ((m.t == "skipq" || m.t == "teamq") && r && (r.type == "bac" || r.type == "corde")) return; /* pas de sens pour ces jeux */
    if (m.t == "endround" && s.anim && r && r.type == "bac" && (r.step == "res" || r.step == "q")) { this.clear(); return this.bacEnd(); }
    if (m.t == "endround" && s.anim && r && r.type == "corde" && r.step == "res") return this.cordeStep();
    if (m.t == "skipq" && r && (r.step == "q" || r.step == "prep")) { // sauter la question en cours : personne ne marque, on passe à la suivante
      this.clear(); r.i++; r.teamShown = false; r.step = "intro2"; return this.beginItem();
    }
    if (m.t == "skip" && r) { // partie mixte : sauter le jeu en cours (ou le prochain, depuis la pause) sans arrêter la partie
      this.clear(); if (r.type == "pause" && g.playlist) g.playlist.shift();
      this.refill();
      if (g.playlist && g.playlist.length) g.round = { type: "pause", list: [], i: 0, step: "pause", next: g.playlist[0], ends: 0 };
      else { g.round = null; g.playlist = []; }
      this.save(); return this.push();
    }
    if (m.t == "ose") { g.ose = !!m.on; this.save(); return this.push(); }
    if (m.t == "stop") { this.clear(); g.round = null; g.playlist = []; g.mixLoop = false; g.podium = false; this.save(); return this.push(); }
    if (m.t == "podium") { this.clear(); g.round = null; g.podium = true; this.save(); return this.push(); }
    if (m.t == "zero") { for (const q of Object.values(g.players)) { q.score = 0; q.streak = 0; } g.used.qforce = []; g.podium = false; this.save(); return this.push(); }
    if (m.t == "wipe") { this.clear(); g.players = {}; g.photosOut = false; g.round = null; g.podium = false; g.drawn = []; g.targets = []; this.save(); return this.push(); }
    if (m.t == "kick" && g.players[m.pid]) { delete g.players[m.pid]; this.save(); return this.push(); }
  }

  // Partie mixte : environ 1 minute de chaque jeu, dans un ordre au hasard, enchaînés automatiquement
  // Têtes à trois : un visage fait de 3 bandes (haut, yeux, bas) prises chez 3 personnes différentes
  teteItems(count) {
    const g = this.g, P = (g.faces || {}).photos || {}, pn = Object.keys(P);
    if (pn.length < 6) return [];
    let used = (g.used.tete = g.used.tete || []), out = [];
    for (let k = 0; k < count; k++) {
      let free = pn.filter((x) => !used.includes(x)); if (free.length < 3) { used.length = 0; free = pn.slice(); this.wrapped = true; }
      const three = shuffle(free).slice(0, 3); used.push(...three);
      const groups = three.map((n) => shuffle([n, ...shuffle(pn.filter((x) => x != n)).slice(0, 3)]));
      out.push({ k: "tete", q: "Têtes à trois : à qui sont ces morceaux ?", ims: three.map((n) => P[n]), fw: three.map((n) => ((g.faces.fw || {})[n] || null)), names: three, groups, oks: groups.map((gr, i) => gr.indexOf(three[i])) });
    }
    return out;
  }
  // Partie mixte en boucle : quand la liste est finie, on en tire une nouvelle, sans les jeux dont on a fait le tour
  refill() {
    const g = this.g; if (!g.mixLoop || (g.playlist || []).length) return;
    const all = ["quiz", "music", "draw", "rafale", "reflexe", "enigme", "corde", "bac", ...(Object.keys(g.births || {}).length >= 4 || (g.bonus || []).length ? ["famille"] : []), ...(((g.faces || {}).morphs || []).length >= 4 ? ["visages"] : []), ...(Object.keys((g.faces || {}).photos || {}).length >= 4 ? ["quiest"] : []), ...(Object.keys((g.faces || {}).photos || {}).length >= 6 ? ["tetes"] : []), ...((g.bonus || []).some((x) => !(x.o || []).length) ? ["who"] : [])];
    const ok = all.filter((t) => !(g.mixDone || []).includes(t));
    // réflexe, rafale, corde et petit bac sont inépuisables : quand tous les autres jeux sont épuisés, c'est la fin
    if (!ok.some((t) => !["reflexe", "rafale", "corde", "bac"].includes(t))) { g.mixLoop = false; g.playlist = []; return; }
    let l = shuffle(ok); if (l.length > 1 && l[0] == g.mixLast) l.push(l.shift());
    g.playlist = l;
  }
  // Un tour = chaque jeu disponible une fois, au hasard, puis la grande finale
  tourList() {
    const g = this.g;
    const all = ["quiz", "music", "draw", "rafale", "reflexe", "enigme", "corde", "bac", ...(Object.keys(g.births || {}).length >= 4 || (g.bonus || []).length ? ["famille"] : []), ...(((g.faces || {}).morphs || []).length >= 4 ? ["visages"] : []), ...(Object.keys((g.faces || {}).photos || {}).length >= 4 ? ["quiest"] : []), ...(Object.keys((g.faces || {}).photos || {}).length >= 6 ? ["tetes"] : []), ...((g.bonus || []).some((x) => !(x.o || []).length) ? ["who"] : [])];
    let l = shuffle(all); if (l.length > 1 && l[0] == g.mixLast) l.push(l.shift());
    return [...l, "finale"];
  }
  nextInPlaylist() {
    const g = this.g; g.round = null; this.refill();
    while (!g.round && g.playlist && g.playlist.length) { const t = g.playlist.shift(); this.wrapped = false; famPick.wrapped = false; this.startRound(t, MIXN[t] || 2); g.mixLast = t; if (g.mixLoop && (this.wrapped || famPick.wrapped)) (g.mixDone = g.mixDone || []).push(t); if (!g.playlist.length) this.refill(); }

    if (!g.round) { g.playlist = []; this.clear(); this.save(); this.push(); }
  }

  startRound(type, count) {
    const g = this.g; this.clear(); g.podium = false;
    if (["visages", "quiest", "tetes"].includes(type)) g.photosOut = true; // surprise : les photos ne se montrent qu'à partir du premier jeu avec photos
    if (type == "finale") { // haut du classement contre bas, 3 questions de quiz avec malus pour le haut
      const list = this.pickMix("quiz", 3, QUIZ, (q) => q[3]);
      g.round = { type: "quiz", finale: true, list, i: 0, step: "fintro", ends: 0, fsum: {} };
      this.save(); return this.push();
    }
    if (type == "bac") { /* petit bac éclair en équipes */
      if (this.online().size < 2) return; const team = this.makeTeams(); if (!team || !team.A.length || !team.B.length) return;
      const list = shuffle(Object.keys(BAC)).slice(0, count || 3).map((c) => ({ cat: c, L: shuffle(bacLetters(c))[0].toUpperCase() }));
      g.round = { type: "bac", list, i: 0, step: "intro", ends: 0, team, words: [], oc: [] }; g.last = "bac";
      this.save(); return this.push();
    }
    if (type == "corde") { /* tir à la corde en équipes */
      if (this.online().size < 2) return; const team = this.makeTeams(); if (!team || !team.A.length || !team.B.length) return;
      g.round = { type: "corde", list: [1], i: 0, step: "intro", ends: 0, team, taps: {} }; g.last = "corde";
      this.save(); return this.push();
    }
    if (type == "quiest") {
      const it = this.qeItems(count || 6); if (!it.length) return;
      g.last = "quiest";
      g.round = { type: "rafale", sub: "quiest", list: it, i: 0, step: "intro", ends: 0 };
      this.save(); return this.push();
    }
    if (type == "tetes") {
      const it = this.teteItems(count || 5); if (!it.length) return;
      g.last = "tetes";
      g.round = { type: "rafale", sub: "tetes", list: it, i: 0, step: "intro", ends: 0 };
      this.save(); return this.push();
    }
    if (type == "visages") {
      const it = this.visItems(count || 4); if (!it.length) return;
      g.last = "visages";
      g.round = { type: "rafale", sub: "visages", list: it, i: 0, step: "intro", ends: 0 };
      this.save(); return this.push();
    }
    if (type == "enigme") {
      const it = this.pick("enig2", (count || 5) + 1, ENIG2.length).filter((i) => ENIG2[i]).slice(0, count || 5).map((i) => ({ k: "txt", q: ENIG2[i][0], a: ENIG2[i][1], acc: ENIG2[i][2], why: ENIGW[i] || null }));
      g.last = "enigme";
      g.round = { type: "rafale", sub: "enigme", list: it, i: 0, step: "intro", ends: 0 };
      this.save(); return this.push();
    }
    if (type == "famille") {
      const it = famPick(famItems(g.births || {}, g.bonus || [], [...g.guests, ...(g.kids || []), ...(g.absents || []), ...Object.values(g.players).map((p) => p.name)], [...g.guests, ...(g.kids || []), ...Object.values(g.players).map((p) => p.name)]), count || 8, (g.used.famT = g.used.famT || []), (g.used.famU = g.used.famU || [])); if (!it.length) return;
      g.last = "famille";
      g.round = { type: "rafale", sub: "famille", list: it, i: 0, step: "intro", ends: 0 };
      this.save(); return this.push();
    }
    const on = [...this.online()];
    let list;
    if (type == "who") {
      // Qui de nous : questions écrites par l'animateur, avec la bonne réponse (g.bonus)
      // seulement les questions dont la réponse est une personne (celles à choix « A | B | C » vont dans Famille tout court)
      const B = (g.bonus || []).map((x, i) => (x.o || []).length ? -1 : i).filter((i) => i >= 0); if (!B.length) return;
      list = this.pick("bonus", Math.min(count || PER.who, B.length), B.length).map((i) => ({ k: "who", b: B[i] }));
    }
    if (type == "quiz") list = this.pickMix("quiz", count || PER.quiz, QUIZ, (q) => q[3]);
    if (type == "rafale") {
      const one = (kind, pool) => this.pick(kind, 1, pool.length)[0];
      const it = [];
      for (let k = 0; k < 3; k++) it.push(calc());
      for (let k = 0; k < 2; k++) { const v = VF[one("vf", VF)]; it.push({ k: "vf", q: v[0], choices: ["Vrai", "Faux"], ok: v[1] }); }
      for (let k = 0; k < 3; k++) { const v = CULT[one("cult", CULT)]; it.push({ k: "cult", q: v[0], choices: v[1], ok: v[2] }); }
      for (const i of this.pick("proche", 2, PROCHE.length)) { const pr = PROCHE[i]; it.push({ k: "proche", q: pr[0], ans: pr[1], unit: pr[2] }); } // 2 « le plus proche » (Paul aime bien)
      const fq = this.forced().map((i) => ({ k: "cult", q: QUIZ[i][0], choices: QUIZ[i][1], ok: QUIZ[i][2] }));
      list = shuffle([...fq, ...shuffle(it).slice(0, (count || it.length) - fq.length)]);
    }
    if (type == "reflexe") { const ks = shuffle(["vert", "noel", "chrono"]), off = [0, 0, 0].map(() => Math.floor(Math.random() * 12)); list = Array.from({ length: count || PER.reflexe }, (_, k) => reflexItem(ks[k % 3], off[k % 3] + Math.floor(k / 3))); }
    if (type == "music") list = this.pickMix("music", count || PER.music, MUSIC, (m) => m[3]);
    if (type == "draw") {
      if (on.length < 2) return;
      let fresh = on.filter((x) => !g.drawn.includes(x)); if (fresh.length < PER.draw) { g.drawn = []; fresh = on; }
      list = shuffle(fresh).slice(0, Math.min(PER.draw, fresh.length));
    }
    if (count && list) list = list.slice(0, count);
    if (!list || !list.length) return;
    g.last = type;
    if (type == "verite") { g.round = { type: "who", sub: "verite", list, i: 0, step: "intro", ends: 0 }; this.save(); return this.push(); }
    g.round = { type, list, i: 0, step: "intro", ends: 0 };
    this.save(); this.push();
  }

  // Répartitions équilibrées pour les questions d'équipe ponctuelles
  makeTeams() {
    const g = this.g, on = [...this.online()].filter((p) => g.players[p]);
    const nm = (pid) => g.players[pid].name, key = (x) => norm(String(x)), B = {};
    for (const [n, b] of Object.entries(g.births || {})) B[key(n)] = b;
    const bOf = (pid) => B[key(nm(pid))];
    const first = (pid) => String(nm(pid)).normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase();
    const modes = [];
    const split = (label, a, b, test) => { const A = on.filter(test), Bb = on.filter((p) => !test(p)); if (A.length && Bb.length && Math.abs(A.length - Bb.length) <= Math.max(2, Math.round(on.length / 5))) modes.push({ label, a, b, A, B: Bb }); };
    if ((g.couples || []).length) { // couples séparés : chaque couple coupé en deux au hasard, les solos complètent
      const A = [], Bb = [], seen = new Set();
      for (const c of shuffle(g.couples)) { const ps = c.map((n) => on.find((p) => key(nm(p)) == key(n) && !seen.has(p))); if (ps[0] && ps[1]) { const [x, y] = Math.random() < 0.5 ? ps : [ps[1], ps[0]]; A.push(x); Bb.push(y); seen.add(x); seen.add(y); } }
      for (const p of shuffle(on.filter((p) => !seen.has(p)))) (A.length <= Bb.length ? A : Bb).push(p);
      if (seen.size >= 4 && A.length && Bb.length) modes.push({ label: "Les couples sont séparés !", a: "Équipe rose", b: "Équipe bleue", A, B: Bb });
    }
    if ((g.filles || []).length && (g.garcons || []).length) { const F = new Set(g.filles.map(key)), G = new Set(g.garcons.map(key)); if (on.every((p) => F.has(key(nm(p))) || G.has(key(nm(p))))) split("Les filles contre les garçons !", "Les filles", "Les garçons", (p) => F.has(key(nm(p)))); }
    const withB = on.filter((p) => bOf(p) && bOf(p).y);
    if (withB.length >= on.length - 1 && on.length >= 4) {
      const L = withB.slice().sort((p, q) => { const a = bOf(p), b = bOf(q); return b.y - a.y || b.m - a.m || b.d - a.d; }), J = new Set(L.slice(0, Math.ceil(L.length / 2)));
      split("Les jeunes contre les moins jeunes !", "Les jeunes", "Les moins jeunes", (p) => J.has(p));
    }
    if (on.every((p) => bOf(p))) {
      split("Jour de naissance pair contre impair !", "Jours pairs", "Jours impairs", (p) => bOf(p).d % 2 == 0);
      split("Nés du 1er au 15 contre du 16 au 31 !", "Du 1er au 15", "Du 16 au 31", (p) => bOf(p).d <= 15);
    }
    split("Prénoms de A à K contre de L à Z !", "De A à K", "De L à Z", (p) => first(p) && first(p)[0] <= "K");
    split("Prénom en voyelle contre en consonne (dernière lettre) !", "Finit par une voyelle", "Finit par une consonne", (p) => /[AEIOUY]$/.test(first(p)));
    { const S = shuffle(on), A = S.slice(0, Math.ceil(S.length / 2)); modes.push({ label: "Équipes tirées au sort !", a: "Équipe rose", b: "Équipe bleue", A, B: S.filter((p) => !A.includes(p)) }); }
    const t = shuffle(modes.filter((m) => m.label != g.lastTeam))[0] || modes[0]; g.lastTeam = t.label;
    return t;
  }
  // Finale : la moitié haute du classement (rose, avec malus) contre la moitié basse (bleue)
  finaleTeams() {
    const g = this.g, on = [...this.online()].filter((p) => g.players[p]).sort((a, b) => g.players[b].score - g.players[a].score);
    const k = Math.ceil(on.length / 2);
    return { label: "Le haut du classement contre le bas !", a: "Le haut du classement", b: "Le bas du classement", A: on.slice(0, k), B: on.slice(k) };
  }
  async beginItem() {
    const g = this.g, r = g.round;
    if (r.finale && r.i >= r.list.length) return this.finaleBilan();
    if (r.i >= r.list.length) this.refill();
    if (r.i >= r.list.length && g.playlist && g.playlist.length) {
      // Pause entre deux jeux : on attend que l'animateur lance la manche suivante
      this.clear(); g.round = { type: "pause", list: [], i: 0, step: "pause", next: g.playlist[0], ends: 0 };
      this.save(); return this.push();
    }
    if (r.i >= r.list.length) { g.round = null; this.clear(); this.save(); return this.push(); }
    if (!r.finale) {
      if (!r.teamShown) r.team = null;
      if (g.teamNext && !r.teamShown && ["quiz", "music", "rafale", "reflexe"].includes(r.type)) {
        r.team = this.makeTeams(); r.teamShown = true; g.teamNext = false; r.step = "team"; r.ends = 0;
        this.clear(); this.save(); return this.push();
      }
    }
    const kind = r.type == "who" ? (r.list[r.i].v ? "ver" : r.list[r.i].k) : r.type;
    const dur = r.type == "rafale" ? (r.list[r.i].vis ? 32000 : r.list[r.i].qe ? 26000 : RT[r.list[r.i].k]) : r.type == "reflexe" ? r.list[r.i].go + 2500 : DUR[kind];
    r.step = "q"; r.start = Date.now(); r.ends = r.start + dur;
    if (r.oral == null) { r.oral = !!g.oralNext && ORAL_OK(r); g.oralNext = false; }
    r.og = {}; r.hp = {}; r.showCh = false; if (r.oral) r.ends = 0; // à main levée : pas de chrono, l'animateur décide quand montrer la réponse
    if (r.type == "rafale") r.answers = {};
    if (r.type == "reflexe") r.taps = {};
    if (r.type == "who") { r.votes = {}; r.truth = null; if (r.list[r.i].k == "sel" && (!g.players[r.list[r.i].target] || (r.list[r.i].v && !this.online().has(r.list[r.i].target)))) { r.i++; return this.beginItem(); } }
    if (r.type == "quiz") r.answers = {};
    if (r.type == "music") {
      r.answers = {}; r.audio = null;
      // « Qui chante ? » deux fois sur trois, et une fois sur trois « En quelle année ? » (si l'année est sûre)
      const ok = MUSIC[r.list[r.i]], yr = MUSYEAR[r.list[r.i]]; g.musN = (g.musN || 0) + 1; r.kara = false;
      r.year = yr || null; r.mode = yr && g.musN % 3 == 0 ? "year" : "who";
      if (r.oral) { const ms = ["who", "title", ...(yr ? ["year"] : [])]; r.mode = ms[Math.floor(Math.random() * ms.length)]; } // à main levée : au hasard le titre, l'année ou l'artiste (Paul, 16/12)
      if (r.mode == "year") {
        const ys = new Set([yr]); for (let n = 0; ys.size < 4 && n < 60; n++) { const c = yr + (Math.random() < 0.5 ? -1 : 1) * (3 + Math.floor(Math.random() * 10)); if (c <= 2025 && [...ys].every((x) => Math.abs(x - c) >= 3)) ys.add(c); }
        r.good = String(yr); r.choices = shuffle([...ys].map(String));
      } else if (r.mode == "title") { const dec = DECOYS[ok[0]] || [[], []]; r.good = ok[0]; r.choices = shuffle([r.good, ...dec[1]]); }
      else { const dec = DECOYS[ok[0]] || [[], []]; r.good = ok[1]; r.choices = shuffle([r.good, ...dec[0]]); }
      r.step = "prep"; r.ends = Date.now() + PREP; this.arm(PREP); this.save(); this.push();
      const at = r.i;
      try {
        const d = await (await fetch("https://api.deezer.com/track/" + MUSIC[r.list[r.i]][2])).json();
        if (g.round === r && r.i == at && d && d.preview) { r.audio = d.preview; this.push(); }
      } catch (e) { }
      return;
    }
    if (r.type == "draw") {
      { const on = this.online(); if (!on.has(r.list[r.i])) { const alt = shuffle([...on]).sort((x, y) => g.drawn.includes(x) - g.drawn.includes(y))[0]; if (alt) r.list[r.i] = alt; } } // dessinateur parti : quelqu'un de connecté le remplace
      r.drawer = r.list[r.i]; g.drawn.push(r.drawer);
      r.word = DRAW[this.pick("draw", 1, DRAW.length)[0]];
      r.found = {}; r.feed = []; r.drawerPts = 0; this.strokes = []; this.bcast({ t: "clear" });
    }
    if (!r.oral) this.arm(dur); this.save(); this.push();
  }

  advance() {
    const g = this.g, r = g.round; if (!r) return;
    this.clear();
    if (r.type == "pause") return this.nextInPlaylist();
    if (r.type == "corde") return this.cordeStep();
    if (r.type == "bac") return this.bacStep();
    if (r.step == "intro" || r.step == "team") return this.beginItem();
    if (r.step == "fintro") { r.team = this.finaleTeams(); r.step = "fteams"; this.save(); return this.push(); }
    if (r.step == "fteams") return this.beginItem();
    if (r.step == "fbilan") { g.round = null; g.playlist = []; g.podium = true; this.save(); return this.push(); }
    if (r.step == "prep") { const D0 = r.audio ? 1500 : 0; r.step = "q"; r.t0 = r.audio ? Date.now() + D0 : null; r.start = Date.now() + D0; r.ends = r.oral ? 0 : r.start + DUR.music; if (!r.oral) this.arm(DUR.music + D0); this.save(); return this.push(); }
    if (r.step == "q" && r.oral) { r.step = "res"; r.ends = 0; r.gains = { ...(r.og || {}) }; r.bonus = {}; this.save(); return this.push(); }
    if (r.step == "q") {
      r.step = "res"; r.ends = Date.now() + RES[r.type];
      if (r.type == "who" && r.list[r.i].b != null) {
        r.gains = {}; const B = (g.bonus || [])[r.list[r.i].b]; r.answer = B ? B.a : "?";
        const by = Object.fromEntries(this.cands().map((x) => [x.id, x.name]));
        for (const [pid, t] of Object.entries(r.votes)) { const nm = by[t] || (g.players[t] || {}).name || (String(t).startsWith("n:") ? t.slice(2) : ""); if (B && String(B.a).split(/\s+(?:et|\+)\s+|\s*,\s*/).map(norm).includes(norm(nm)) && g.players[pid]) /* plusieurs bonnes réponses : « Val et Mathilde » */ { r.gains[pid] = BASE(r); g.players[pid].score += BASE(r); } }
      }
      if (r.type == "who" && r.list[r.i].v) {
        r.gains = {};
        if (r.truth != null && r.truth >= 0) for (const [pid, c] of Object.entries(r.votes)) if (c == r.truth && g.players[pid]) { r.gains[pid] = BASE(r); g.players[pid].score += BASE(r); }
      }
      if (r.type == "rafale" && r.list[r.i].k == "proche") {
        const it = r.list[r.i]; r.gains = {}; r.bonus = {};
        const L = Object.entries(r.answers).filter(([pid, a]) => a.v != null && g.players[pid]).sort((x, y) => Math.abs(x[1].v - it.ans) - Math.abs(y[1].v - it.ans) || x[1].ms - y[1].ms);
        const b = BASE(r), P = [b, b * 0.75, b * 0.5, b * 0.25].map((x) => Math.round(x / 10) * 10); // le plus proche : classement par précision
        L.forEach(([pid, a], k) => { const pts = (P[k] || 0) + (a.v == it.ans ? 200 : 0); if (pts) { r.gains[pid] = pts; g.players[pid].score += pts; } });
        r.prox = L.slice(0, 5).map(([pid, a]) => ({ pid, v: a.v }));
      } else if (r.type == "reflexe") {
        r.gains = {};
        const L = Object.entries(r.taps).filter(([pid, t]) => !t.early && g.players[pid]).sort((x, y) => x[1].ms - y[1].ms);
        // règle générale : 500 + 1 point par dixième de seconde gagné (sur 3 secondes)
        L.forEach(([pid, t]) => { const pts = SPD(BASE(r), 3000, t.ms || 3000); r.gains[pid] = pts; g.players[pid].score += pts; });
      } else if (r.type == "quiz" || r.type == "music" || r.type == "rafale") {
        const ok = r.type == "rafale" ? r.list[r.i].ok : r.type == "quiz" ? QUIZ[r.list[r.i]][2] : r.choices.indexOf(r.good);
        const D = r.type == "rafale" ? (r.list[r.i].vis ? 32000 : r.list[r.i].qe ? 26000 : RT[r.list[r.i].k]) : DUR[r.type];
        r.gains = {}; r.bonus = {};
        const on = this.online();
        for (const [pid, pl] of Object.entries(g.players)) {
          const a = r.answers[pid];
          const it0 = r.type == "rafale" ? r.list[r.i] : null;
          if (it0 && it0.vis && a && a.mm) { // Visages mélangés : 2 bonnes personnes = plein tarif, 1 seule = 300
            const good = a.mm.filter((x) => it0.oks.includes(x)).length, bad = a.mm.length - good;
            const pts = good == 2 && !bad ? SPD(BASE(r), D, a.ms) : good >= 1 && a.mm.length <= 2 ? BASE(r) / 2 : 0;
            if (pts) { r.gains[pid] = pts; r.bonus[pid] = 0; pl.score += pts; }
          } else if (it0 && it0.k == "tete") { // les 3 bons = plein tarif + vitesse, sinon 150 par bande trouvée
            const good = a && a.t3 ? a.t3.filter((x, i) => x == it0.oks[i]).length : 0;
            const pts = good == 3 ? SPD(BASE(r), D, a.ms) + 150 : good * 150;
            if (pts) { r.gains[pid] = pts; r.bonus[pid] = 0; pl.score += pts; }
          } else if (it0 && it0.k == "txt") { // énigme à réponse libre
            if (a && a.s && txtOk(a.s, it0.acc)) { const pts = SPD(BASE(r), D, a.ms); r.gains[pid] = pts; r.bonus[pid] = 0; pl.score += pts; }
          } else if (a && (it0 && it0.k == "multi" ? a.mm && a.mm.join() == it0.oks.join() : a.c == ok)) {
            // Pas de bonus de série. La bonne réponse compte bien plus que la vitesse (600 + 200 max), pour que les plus lents aient leur chance
            const bonus = 0;
            const pts = SPD(BASE(r), D, a.ms); // règle générale : 500 + 1 point par dixième de seconde restant
            r.gains[pid] = pts; r.bonus[pid] = bonus; pl.score += pts;
          }
        }
      }
      if (r.team && r.gains && !r.finale) this.teamScore(r);
      if (r.finale && r.gains) for (const [pid, v] of Object.entries(r.gains)) r.fsum[pid] = (r.fsum[pid] || 0) + v;
      if (r.x2 && r.gains) for (const [pid, v] of Object.entries(r.gains)) if (v > 0 && g.players[pid]) { g.players[pid].score += v; r.gains[pid] = 2 * v; } // points doublés
      this.save(); return this.push(); // l'animateur passe à la question suivante
    }
    r.i++; r.teamShown = false; r.step = "intro2"; return this.beginItem();
  }
  // Question d'équipe : la meilleure moyenne gagne, chaque gagnant empoche la moyenne de son équipe, les perdants 0
  teamScore(r) {
    const g = this.g, t = r.team, avg = (L) => (L.length ? L.reduce((x, p) => x + (r.gains[p] || 0), 0) / L.length : 0);
    const a = avg(t.A), b = avg(t.B), win = a > b ? "A" : b > a ? "B" : "AB";
    r.lost = {};
    for (const [side, L, m] of [["A", t.A, a], ["B", t.B, b]]) for (const pid of L) {
      const pl = g.players[pid]; if (!pl) continue; const old = r.gains[pid] || 0;
      const nw = win.includes(side) ? Math.round(m / 10) * 10 : 0;
      if (!win.includes(side) && old) r.lost[pid] = old;
      pl.score += nw - old; r.gains[pid] = nw;
    }
    r.teamRes = { a: Math.round(a), b: Math.round(b), win };
  }
  // Bilan de la finale : l'équipe à la meilleure moyenne voit ses points doublés (chacun reçoit 2 × la moyenne de l'équipe)
  finaleBilan() {
    const g = this.g, r = g.round, t = r.team || this.finaleTeams(), avg = (L) => (L.length ? L.reduce((x, p) => x + (r.fsum[p] || 0), 0) / L.length : 0);
    const a = avg(t.A), b = avg(t.B), win = a > b ? "A" : b > a ? "B" : "AB";
    r.fgain = {};
    for (const [side, L, m] of [["A", t.A, a], ["B", t.B, b]]) for (const pid of L) {
      const pl = g.players[pid]; if (!pl) continue; const own = r.fsum[pid] || 0;
      if (win.includes(side)) { const fin = Math.round((2 * m) / 10) * 10; pl.score += fin - own; r.fgain[pid] = { own, fin }; }
      else r.fgain[pid] = { own, fin: own };
    }
    r.teamRes = { a: Math.round(a), b: Math.round(b), win }; r.step = "fbilan"; r.ends = 0;
    this.clear(); this.save(); return this.push();
  }

  checkDone() {
    const r = this.g.round; if (!r || r.step != "q") return;
    if (r.type != "reflexe" && r.type != "draw") return; // questions : le chrono va toujours au bout, on peut changer d'avis (Paul, 15/12)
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
    for (const n of [...g.guests, ...(g.kids || []), ...(g.absents || [])]) if (!have.has(n.toLowerCase())) { have.add(n.toLowerCase()); out.push({ id: "n:" + n, name: n, col: [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS, away: 1 }); }
    return out.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  }
  animPids() { const a = new Set(); for (const s of this.socks.values()) if (s.anim && s.pid) a.add(s.pid); return a; }
  bacStep() {
    const g = this.g, r = g.round, now = Date.now();
    if (r.step == "intro" || r.step == "res") {
      if (r.step == "res") r.i++;
      if (r.i >= r.list.length) return this.bacEnd();
      if (r.oral == null) { r.oral = !!g.oralNext; g.oralNext = false; }
      r.step = "q"; r.start = now; r.ends = now + BACDUR; r.oc[r.i] = r.oc[r.i] || { A: 0, B: 0 }; this.arm(BACDUR);
    } else if (r.step == "q") { r.step = "res"; r.ends = 0; }
    else { this.clear(); g.round = g.playlist && g.playlist.length ? { type: "pause", list: [], i: 0, step: "pause", next: g.playlist[0], ends: 0 } : null; }
    this.save(); return this.push();
  }
  bacEnd() {
    const g = this.g, r = g.round, T = r.team, n = Math.max(T.A.length, T.B.length);
    let a, b; const ok = r.words.filter((w) => w.st == "ok");
    if (r.oral) { a = r.oc.reduce((x, o) => x + ((o && o.A) || 0), 0); b = r.oc.reduce((x, o) => x + ((o && o.B) || 0), 0); }
    else { a = Math.round((ok.filter((w) => w.side == "A").length * n) / T.A.length); b = Math.round((ok.filter((w) => w.side == "B").length * n) / T.B.length); }
    const win = a == b ? null : a > b ? "A" : "B"; r.gains = {};
    const give = (p, v) => { if (!g.players[p] || !v) return; g.players[p].score += v; r.gains[p] = (r.gains[p] || 0) + v; };
    for (const p of win == "A" ? T.A : win == "B" ? T.B : [...T.A, ...T.B]) give(p, win ? BACPTS : BACPTS / 2);
    let best = null; if (!r.oral) { const c = {}; for (const w of ok) c[w.pid] = (c[w.pid] || 0) + 1; const top = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; if (top && g.players[top[0]]) { best = { n: g.players[top[0]].name, c: top[1] }; give(top[0], BACBEST); } }
    r.bres = { a, b, win, best, oral: !!r.oral, scaled: !r.oral && T.A.length != T.B.length };
    r.step = "fin"; r.ends = 0; this.save(); return this.push();
  }
  pushSoon() { if (this.ps) return; this.ps = setTimeout(() => { this.ps = null; this.push(); }, 250); }
  cordeStep() {
    const g = this.g, r = g.round, now = Date.now();
    if (r.step == "intro") { r.step = "duel"; r.ends = now + CORDE.duel; this.arm(CORDE.duel); }
    else if (r.step == "duel") { r.step = "go"; r.ends = now + CORDE.go; this.arm(CORDE.go); }
    else if (r.step == "go") { r.step = "q"; r.taps = {}; r.start = now; r.ends = now + CORDE.q; this.arm(CORDE.q); this.ropeIv = setInterval(() => this.rope(), 200); }
    else if (r.step == "q") { r.step = "stop"; r.ends = now + CORDE.stop; this.arm(CORDE.stop); } /* « STOP ! » : on attend les derniers clics en route */
    else if (r.step == "stop") this.cordeEnd();
    else { this.clear(); g.round = g.playlist && g.playlist.length ? { type: "pause", list: [], i: 0, step: "pause", next: g.playlist[0], ends: 0 } : null; }
    this.save(); return this.push();
  }
  cordeTot(r) { /* totaux par équipe ; l'équipe la moins nombreuse est ramenée à la même taille */
    const T = r.team, sum = (L) => L.reduce((x, p) => x + (r.taps[p] || 0), 0), ra = sum(T.A), rb = sum(T.B), n = Math.max(T.A.length, T.B.length);
    return { a: Math.round((ra * n) / Math.max(1, T.A.length)), b: Math.round((rb * n) / Math.max(1, T.B.length)) };
  }
  rope() { const r = this.g.round; if (!r || r.type != "corde" || r.step != "q") return; const t = this.cordeTot(r), pp = this.cordeP(r); for (const s of this.socks.values()) this.send(s, s.tele ? { t: "rope", a: t.a, b: t.b, p: pp } : { t: "rope", a: t.a, b: t.b }); }
  cordeP(r) { const g = this.g, o = {}; for (const p of [...r.team.A, ...r.team.B]) if (g.players[p]) o[g.players[p].name] = r.taps[p] || 0; return o; }
  cordeEnd() {
    const g = this.g, r = g.round, T = r.team, t = this.cordeTot(r), win = t.a == t.b ? null : t.a > t.b ? "A" : "B";
    r.gains = {};
    const give = (p, n) => { if (!g.players[p] || !n) return; g.players[p].score += n; r.gains[p] = (r.gains[p] || 0) + n; };
    for (const p of win == "A" ? T.A : win == "B" ? T.B : [...T.A, ...T.B]) give(p, win ? CORDE.pts : CORDE.pts / 2);
    const best = (L) => { const p = L.filter((x) => g.players[x]).sort((x, y) => (r.taps[y] || 0) - (r.taps[x] || 0))[0]; return p && r.taps[p] ? { n: g.players[p].name, c: r.taps[p], pid: p } : null; };
    const ba = best(T.A), bb = best(T.B), top = [ba, bb].filter(Boolean).sort((x, y) => y.c - x.c)[0];
    if (top) give(top.pid, CORDE.best); /* bras d'or : le plus gros cliqueur */
    r.cres = { a: t.a, b: t.b, win, ba, bb, top: top ? top.n : null, na: T.A.length, nb: T.B.length, p: this.cordeP(r) };
    r.step = "res"; r.ends = 0;
  }
  arm(ms) { this.clear(); this.timer = setTimeout(() => this.advance(), Math.max(0, ms)); }
  clear() { if (this.timer) clearTimeout(this.timer); this.timer = null; if (this.ropeIv) { clearInterval(this.ropeIv); this.ropeIv = null; } }

  bcast(m, except) { const t = JSON.stringify(m); for (const s of this.socks.values()) if (s != except) try { s.ws.send(t); } catch (e) { } }
  push() { for (const s of this.socks.values()) this.send(s, this.view(s)); }

  view(s) {
    const g = this.g, on = this.online(), now = Date.now();
    const players = Object.entries(g.players).map(([pid, p]) => ({ pid, name: p.name, score: p.score, col: p.col || 0, streak: p.streak || 0, on: on.has(pid) }));
    const onl = this.online(), taken = new Set(Object.entries(g.players).filter(([pid]) => onl.has(pid)).map(([, p]) => p.name.toLowerCase())); // un prénom n'est « pris » que si la personne est connectée
    const v = { t: "state", now, teamNext: !!g.teamNext, sonTous: !!g.sonTous, whoOk: (g.bonus || []).some((x) => !(x.o || []).length), bonusN: (g.bonus || []).length, me: s.pid, anim: s.anim, ose: g.ose, players, podium: g.podium, r: null, guests: g.guests.map((n) => ({ n, taken: taken.has(n.toLowerCase()) })), kids: g.kids || [], photosOut: !!g.photosOut, oralNext: !!g.oralNext, toast: g.toast && Date.now() - g.toast.at < 6000 ? g.toast : null, canUndo: s.anim ? !!g.lastPts : undefined, teleOn: [...this.socks.values()].some((x) => x.tele), tele: !!s.tele, photos: (g.faces || {}).photos || {} };
    if (s.anim) { v.absents = g.absents || []; v.births = Object.entries(g.births || {}).map(([n, b]) => `${n} : ${String(b.d).padStart(2, "0")}/${String(b.m).padStart(2, "0")}${b.y ? "/" + b.y : ""}`).join("\n"); v.bonusTxt = (g.bonus || []).map((x) => x.q + " = " + [x.a, ...(x.o || [])].join(" | ") + (x.w ? " // " + x.w : "")).join("\n"); v.famOk = Object.keys(g.births || {}).length >= 4 || (g.bonus || []).length > 0; v.visN = ((g.faces || {}).morphs || []).length; v.qeN = Object.keys((g.faces || {}).photos || {}).length; }
    const r = g.round; if (!r) return v;
    if (r.oral) { v.oral = true; v.hideCh = r.step != "res" && !r.showCh; /* à main levée, choix cachés tant que l'animateur ne les montre pas */ if (r.step == "res" || (s.anim && !s.tele && r.step == "q")) v.oralAns = ansText(r); /* l'animateur connaît la réponse dès la question, pour donner les points (Paul, 16/12) */ v.og = Object.entries(r.og || {}).map(([pid, p]) => ({ pid, name: g.players[pid]?.name || "?", pts: p })); }
    if (r.step == "intro" || r.type == "pause") v.oralOn = r.step == "intro" ? (r.oral == null ? !!g.oralNext : !!r.oral) && ORAL_OK(r) : !!g.oralNext;
    const o = { type: r.type, sub: r.sub || null, x2: !!r.x2, mixLeft: (g.playlist || []).length, loop: !!g.mixLoop, n: r.i + 1, of: r.list.length, step: r.step, left: Math.max(0, r.ends - now), total: on.size };
    if (r.type == "bac") {
      const it = r.list[Math.min(r.i, r.list.length - 1)], T = r.team, nm = (pid) => (g.players[pid] || {}).name || "?", W = r.words.filter((w) => w.i == r.i);
      const tot = (sd) => (r.oral ? r.oc.reduce((x, o) => x + ((o && o[sd]) || 0), 0) : r.words.filter((w) => w.side == sd && w.st == "ok").length);
      o.bac = { cat: it.cat, L: it.L, oral: !!r.oral, oc: r.oc[r.i] || { A: 0, B: 0 }, cA: W.filter((w) => w.side == "A" && w.st == "ok").length, cB: W.filter((w) => w.side == "B" && w.st == "ok").length, tA: tot("A"), tB: tot("B"), pend: W.filter((w) => w.st == "?").length };
      if (s.anim || s.tele) o.bac.words = W.map((w) => ({ id: w.id, s: w.side, t: w.txt, st: w.st, n: nm(w.pid) }));
      else o.bac.mine = W.filter((w) => w.pid == s.pid).map((w) => ({ t: w.txt, st: w.st }));
      if (s.tele) { const P = {}; for (const pid of [...T.A, ...T.B]) if (g.players[pid]) P[nm(pid)] = r.words.filter((w) => w.pid == pid && w.st == "ok").length; o.bac.P = P; }
      if (r.step == "fin") { o.bres = r.bres; o.gain = (r.gains || {})[s.pid] || 0; }
    }
    if (r.type == "corde") { o.my = (r.taps || {})[s.pid] || 0; o.cres = r.cres || null; if (r.step == "q" || r.step == "stop") o.tot = this.cordeTot(r); if (r.step == "res") o.gain = (r.gains || {})[s.pid] || 0; }
    if (r.type == "pause") { o.next = r.next; o.x2next = false; o.mixLeft = (g.playlist || []).length; v.r = o; return v; }
    if (r.team) {
      const T = r.team, nm = (L) => L.map((p) => (g.players[p] || {}).name).filter(Boolean);
      o.team = { label: T.label, a: T.a, b: T.b, A: nm(T.A), B: nm(T.B), mine: T.A.includes(s.pid) ? "A" : T.B.includes(s.pid) ? "B" : null };
      if (r.teamRes && (r.step == "res" || r.step == "fbilan")) { o.teamRes = r.teamRes; o.lost = (r.lost || {})[s.pid] || 0; }
    }
    o.finale = !!r.finale;
    if (r.finale && r.step == "q" && o.team && o.team.mine == "A") o.malus = ["mel", "mir", "let"][r.i] || null;
    if (r.step == "fbilan") { o.fgain = (r.fgain || {})[s.pid] || null; o.fsum = r.fsum; }
    if (["intro", "team", "fintro", "fteams", "fbilan"].includes(r.step)) { v.r = o; return v; }
    if (r.type == "who") {
      const it = r.list[r.i]; o.kind = it.k;
      if (it.k == "who") {
        o.q = it.b != null ? ((g.bonus || [])[it.b] || { q: "Question bonus" }).q : "Qui de nous " + (it.ose ? WHO_OSE : WHO)[it.i];
        if (it.b != null && r.step == "res") { o.answer = r.answer; const Bw = (g.bonus || [])[it.b]; if (Bw && Bw.w) o.why = Bw.w; o.gain = (r.gains || {})[s.pid] || 0; }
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
      if (r.type == "quiz") { const q = QUIZ[r.list[r.i]]; o.q = q[0]; o.choices = q[1]; o.ok = r.step == "res" ? q[2] : null; if (r.step == "res" || (s.anim && !s.tele)) o.why = EXPL[q[0]] || null; }
      else {
        const t = MUSIC[r.list[r.i]]; o.kara = !!r.kara;
        o.q = r.mode == "year" ? "En quelle année est sortie cette chanson ?" : r.mode == "title" ? "Quel est le titre de cette chanson ?" : "Qui chante ?"; o.choices = r.choices;
        if (r.step == "res") o.songTxt = t[0] + " · " + t[1] + (r.year ? " (" + r.year + ")" : "");
        o.ok = r.step == "res" ? r.choices.indexOf(r.good) : null;
        o.hasAudio = !!r.audio;
        o.t0 = r.t0 || null;
        if (!s.anim && g.sonTous) o.audio = r.audio; // « tous les téléphones » : joueurs + télé ; sinon seul l'animateur (Paul, 16/12)
        if (s.anim) { o.audio = r.audio; if (!r.audio) { o.play = t[0] + " – " + t[1]; o.ok = r.choices.indexOf(r.good); } }
      }
      if (r.answers) { o.done = Object.keys(r.answers).length; o.mine = r.answers[s.pid] ? r.answers[s.pid].c : null; }
      if (s.tele && r.step == "res" && r.answers && !r.oral) o.counts = o.choices.map((_, k) => Object.values(r.answers).filter((x) => x.c == k).length); // la télé montre combien ont choisi chaque réponse
      if (r.step == "res") { o.gain = r.gains[s.pid] || 0; o.bonus = r.bonus[s.pid] || 0; }
    }
    if (r.type == "rafale") {
      const it = r.list[r.i]; o.kind = it.k; o.q = it.q; o.choices = it.choices || null; o.unit = it.unit || ""; if (it.vis) { o.vis = 1; o.img = it.img; if (r.step == "res") o.reveal = it.reveal; }
      if (it.qe) { o.qe = it.qe; o.img = it.qe == "photo" ? it.img : null; o.fx = it.fx; o.fy = it.fy; o.clues = it.clues || null; if (r.step == "res") { o.who = it.who; o.whoImg = it.qe == "photo" ? it.img : it.pimg || null; o.date = it.date || null; } }
      if (r.step == "res" || (s.anim && !s.tele)) o.why = it.why || EXPL[it.q] || null; // l'animateur a les détails dès la question
      o.done = Object.keys(r.answers).length; const a = r.answers[s.pid]; o.mine = a ? (it.k == "proche" ? a.v : it.k == "multi" ? a.mm : it.k == "txt" ? a.s : it.k == "tete" ? a.t3 : a.c) : null;
      if (it.k == "txt") o.efeed = r.efi === r.i ? r.efeed || [] : [];
      if (it.k == "tete") { o.ims = it.ims; o.fw = it.fw; o.groups = it.groups; if (r.step == "res") o.names = it.names; }
      if (r.step == "res") {
        o.gain = r.gains[s.pid] || 0; o.bonus = r.bonus[s.pid] || 0;
        if (it.k == "proche") { o.ans = it.ans; o.prox = r.prox.map((x) => ({ name: g.players[x.pid]?.name || "?", col: g.players[x.pid]?.col || 0, v: x.v, pts: r.gains[x.pid] || 0 })); }
        else if (it.k == "multi") o.oks = it.oks;
        else if (it.k == "tete") o.oks = it.oks;
        else if (it.k == "txt") { o.ans = it.a; o.found = Object.keys(r.gains).map((pid) => g.players[pid]?.name).filter(Boolean); }
        else o.ok = it.ok;
      }
    }
    if (r.type == "reflexe") {
      const it = r.list[r.i]; o.done = Object.keys(r.taps).length; o.mine = r.taps[s.pid] || null;
      o.rk = it.k || "vert";
      o.tg = it.tg || "🎅"; o.tn = it.tn || "le Père Noël"; o.cv = it.cv || COULS[0]; o.hide = it.hide || 5;
      if (r.step == "q") { o.go = it.go; o.feints = it.feints; o.calm = it.calm || 0; }
      else { o.gain = r.gains[s.pid] || 0; o.taps = Object.entries(r.taps).map(([pid, t]) => ({ name: g.players[pid]?.name || "?", col: g.players[pid]?.col || 0, ms: t.ms || null, early: !!t.early, pts: r.gains[pid] || 0 })).sort((x, y) => (x.early - y.early) || (x.ms - y.ms)); }
    }
    if (r.type == "draw") {
      o.drawer = r.drawer; o.drawerName = g.players[r.drawer]?.name || "?"; o.drawerCol = g.players[r.drawer]?.col || 0;
      const see = r.step == "res" || s.pid == r.drawer || s.pid in r.found || (s.anim && !s.tele); // l'animateur connaît le mot
      o.word = see ? r.word : null;
      o.hint = r.word.split(" ").map((w) => w.replace(/[^\s'-]/g, "_")).join("   ");
      o.feed = r.feed; o.found = Object.keys(r.found).length; o.foundMe = s.pid in r.found;
      if (r.step == "res") { o.finders = Object.entries(r.found).map(([pid, pts]) => ({ name: g.players[pid]?.name || "?", col: g.players[pid]?.col || 0, pts })); o.drawerPts = r.drawerPts; }
    }
    // Qui a répondu (sans dire quoi) pendant la question, et le temps de chacun à la réponse : affichés sur la télé
    if ((r.step == "q" || r.step == "res") && ["quiz", "music", "rafale", "who"].includes(r.type) && !r.oral) {
      const src = r.type == "who" ? r.votes || {} : r.answers || {}, on = this.online();
      o.answered = Object.keys(src);
      if (s.tele) o.roster = [...on].map((pid) => ({ pid, name: g.players[pid].name, col: g.players[pid].col || 0 })).sort((x, y) => x.name.localeCompare(y.name, "fr"));
      if (r.step == "res" && r.type != "who") {
        o.times = Object.entries(src).filter(([pid]) => g.players[pid]).map(([pid, a]) => ({ pid, name: g.players[pid].name, col: g.players[pid].col || 0, ms: a.ms, gain: (r.gains || {})[pid] || 0 })).sort((x, y) => y.gain - x.gain || x.ms - y.ms);
        const mine = src[s.pid]; if (mine && mine.ms != null) o.myMs = mine.ms;
      }
    }
    // Régie de l'animateur (qui ne joue pas) : qui a répondu, et quoi
    if (s.anim && (r.step == "q" || r.step == "res") && ["quiz", "music", "rafale", "who"].includes(r.type)) {
      const it = r.type == "rafale" || r.type == "who" ? r.list[r.i] : null, ch = o.choices || [];
      const by = r.type == "who" ? Object.fromEntries(this.cands().map((x) => [x.id, x.name])) : {};
      const txt = (a) => {
        if (a == null) return null;
        if (r.type == "who") return typeof a == "number" ? (ch[a] ?? (a < 0 ? "joker" : "?")) : by[a] || g.players[a]?.name || (String(a).startsWith("n:") ? String(a).slice(2) : "?");
        if (a.t3) return a.t3.map((x, b) => (x >= 0 ? it.groups[b][x] : "–")).join(" / ");
        if (a.mm) return a.mm.map((x) => ch[x]).join(" + ");
        if (a.v != null) return String(a.v);
        if (a.s) return a.s;
        return Array.isArray(ch[a.c]) ? ch[a.c].join(" · ") : ch[a.c] ?? "?";
      };
      const src = r.type == "who" ? r.votes || {} : r.answers || {}, on = this.online();
      o.board = Object.entries(g.players).filter(([pid]) => on.has(pid) || src[pid]).map(([pid, p]) => ({ pid, name: p.name, col: p.col || 0, a: txt(src[pid]), ms: src[pid] && src[pid].ms != null ? src[pid].ms : null, hp: (r.hp || {})[pid] || 0, ok: r.step == "res" ? ((r.gains || {})[pid] || 0) : null })).sort((x, y) => x.name.localeCompare(y.name, "fr"));
      if (r.type != "who") o.hostAns = ansText(r); // l'animateur voit la bonne réponse dès la question
      { const itA = r.type == "rafale" && r.list[r.i]; if (itA && itA.k == "txt" && (itA.acc || []).length > 1) o.hostAns += " · acceptées : " + itA.acc.join(", "); } // énigme : toutes les réponses possibles, pour l'animateur seulement (Paul, 16/12)
    }
    v.r = o; return v;
  }
}
const SELS = (it) => (it.ose ? SEL_OSE : SEL)[it.i][1];

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname == "/ws" || u.pathname == "/img") {
      const salle = (u.searchParams.get("salle") || "noel").replace(/[^a-z0-9-]/gi, "").slice(0, 30) || "noel";
      return env.SOIREE.get(env.SOIREE.idFromName(salle)).fetch(req);
    }
    return Response.redirect("https://wavents.fr/jeu-de-noel/", 302);
  },
};
