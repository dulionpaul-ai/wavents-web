# Le jeu de Noël (samedi 19/12/2026)

Jeu privé : chacun joue sur son téléphone, Paul anime depuis le sien, et un PC
branché à la télé affiche le jeu en grand. Page noindex, hors menu et hors
sitemap.

## Où est quoi

- Page (téléphones, télé, animateur) : `static/jeu-de-noel/index.html`
  → https://wavents.fr/jeu-de-noel/ (publiée par le workflow `pages.yml` à
  chaque push sur `main`, environ 2 min ; cache navigateur jusqu'à 10 min,
  recharger avec Ctrl + F5).
- Serveur : Worker Cloudflare `jeu-de-noel` (compte de Paul), Durable Object
  `Soiree` (une instance par salle). Code : `outils/jeu-de-noel/worker.js`.
  Adresse : `wss://jeu-de-noel.dulionpaul.workers.dev/ws?salle=<salle>`.
- Données de la soirée (prénoms, anniversaires, questions perso, photos des
  visages, mélanges) : stockées **dans la salle** côté Cloudflare, jamais dans
  ce dépôt public. Rien de personnel ne doit être ajouté ici.

## Salles

- `famille` : la vraie partie de samedi (liste des joueurs + « absents » :
  réponses possibles, pas joueurs ; tout est réglé dans la salle).
- `essai` : salle de test de Paul. `maquette` : salle de démo (liste de
  prénoms + photos), utilisée avec des faux joueurs.
- Une salle reste sur l'ancienne version du code tant qu'un appareil y est
  connecté : après un déploiement, tout le monde recharge.

## Liens

- Joueur : `?salle=famille` (chacun touche son prénom dans la liste).
- Télé (PC + HDMI) : `?salle=famille&tele=1`, cliquer une fois (son), F11.
- Animateur : `?anim=<clé>` une fois ; la clé est le secret `HOST_KEY` du
  Worker (Paul l'a ; jamais dans ce dépôt). Le navigateur la retient ;
  `?joueur=1` la fait oublier.
- Démo sur PC (télé + téléphone côte à côte) : `?salle=maquette&demo=1`.

## Déployer le serveur

PUT `https://api.cloudflare.com/client/v4/accounts/<id>/workers/scripts/jeu-de-noel`
en multipart : metadata
`{"main_module":"worker.js","compatibility_date":"2025-11-01","bindings":[{"type":"durable_object_namespace","name":"SOIREE","class_name":"Soiree"}],"keep_bindings":["secret_text"]}`
+ le fichier `worker.js` (type `application/javascript+module`). Ne pas
rejouer la migration `v1`. Toujours vérifier `node --check worker.js` avant.

## Jeux

Qui de nous (+ questions perso de Paul), Quiz (1 réponse absurde sur 3),
Blind test (extraits Deezer), Dessin, Rafale (calcul, vrai/faux, culture,
le plus proche), Réflexe, Famille tout court (âges au 19/12, anniversaires,
anecdotes), Visages mélangés, Qui est-ce (photo pixelisée / indices),
Énigmes (réponse libre, fautes tolérées), Têtes à trois (visage en 3 bandes
de 3 personnes), partie mixte puis grande finale (haut contre bas).

## Décisions de Paul (16/12/2026)

- L'animateur ne joue pas : pendant une question il voit qui a répondu et
  quoi, **pas** la bonne réponse (il la découvre à la fin comme tout le
  monde).
- Avant chaque manche : une phrase d'explication pour l'animateur et un
  bouton « Sur téléphone / À main levée ». À main levée : pas de chrono, les
  choix sont cachés (bouton « Afficher les choix »), on crie, l'animateur
  révèle puis donne les points.
- Points de l'animateur : toucher n'importe quelle personne sur son écran
  = +250 (2 appuis ≈ une bonne réponse sur téléphone). Badge discret chez
  lui, annonce en bas des autres écrans. « Annuler le dernier appui ».
- Télé : jeu à gauche, classement à droite ; pendant la question, les
  figurines de ceux qui ont répondu s'allument ; à la réponse, vert = juste,
  rouge pastel = faux, avec points et temps (1 décimale).
- Figurines (animal + fond de la couleur choisie) partout. Les photos
  restent une surprise : visibles seulement à partir du premier jeu avec
  photos (puis podium et grande photo de « Qui de nous »).
- Nom affiché : « LE JEU DE NOËL » ; flocons de neige légers en fond.
- Questions drôles : style aimé = célébrité hors contexte, jeu de mots sur
  la vraie réponse, nombre énorme ; pas de réponse juste fausse ni de phrase.

## Pistes en attente (proposées à Paul)

- Quiz : afficher sur la télé combien ont choisi chaque réponse ; bouton
  pour sauter une question.
- Revoir chaque jeu un par un avec Paul (Blind test ensuite), dessin en
  grand sur la télé.
- Samedi : ajouter les anecdotes de dernière minute, remettre les scores à
  zéro avant de commencer.
