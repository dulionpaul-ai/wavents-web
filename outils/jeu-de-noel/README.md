# Le jeu de Noël (samedi 19/12/2026)

Jeu privé : chacun joue sur son téléphone, Paul anime depuis le sien, et un PC
branché à la télé affiche le jeu en grand. Page noindex, hors menu et hors
sitemap.

## Consignes de Paul (à lire avant tout)

- Tout en français, y compris les messages pendant le travail.
- Paul ne code pas et lit sur téléphone : réponses courtes, listes
  numérotées, pas de tableaux.
- Proposer d'abord, puis attendre son accord avant une nouvelle
  fonctionnalité. Une fois validé, aller jusqu'au bout sans redemander.
- Montrer une maquette ou des captures avant un changement d'affichage.
- Attendre la fin de la publication GitHub (environ 2 min) avant de dire
  « c'est en ligne », et rappeler de recharger la page (Ctrl+F5).
- Plusieurs sessions Claude peuvent travailler en même temps, chacune sur
  un jeu différent. Toujours `git pull` avant de travailler et avant de
  déployer, enregistrer sur `main`, et déployer le serveur depuis `main`
  à jour (jamais depuis une vieille copie : ça effacerait le travail de
  l'autre).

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

Identifiant du compte : `curl -s https://api.cloudflare.com/client/v4/accounts`
(dans une session Claude avec le connecteur Cloudflare, l'authentification est
ajoutée par le proxy ; sinon, jeton API avec « Workers Scripts : Edit »).

```sh
cd outils/jeu-de-noel && node --check worker.js && A=<id du compte> && \
curl -s -X PUT "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/jeu-de-noel" \
 -F 'metadata={"main_module":"worker.js","compatibility_date":"2025-11-01","bindings":[{"type":"durable_object_namespace","name":"SOIREE","class_name":"Soiree"}],"keep_bindings":["secret_text"]};type=application/json' \
 -F "worker.js=@worker.js;type=application/javascript+module" | grep -o '"success":[a-z]*'
```

- Si `curl` répond « identifiants manquants » (compte où Cloudflare est
  branché comme connecteur, pas sur le réseau de la session), faire le même
  envoi par l'outil `execute` du connecteur Cloudflare : même adresse, mêmes
  `metadata` et même fichier `worker.js`. Testé le 16/12/2026 : l'accès
  marche ainsi sur le second compte.
- `keep_bindings: secret_text` garde le secret `HOST_KEY` (clé animateur)
  déjà enregistré sur le Worker : il n'est jamais renvoyé.
- La migration `v1` (création de la classe `Soiree` en SQLite) est déjà
  appliquée : ne pas l'ajouter. Seule une nouvelle classe demanderait une
  migration `v2`.
- Vérifier : `node faux-joueurs.mjs --etat maquette` affiche le nombre de
  joueurs et de prénoms de la salle. Les salles ouvertes gardent l'ancien
  code tant qu'un appareil y est connecté : faire recharger.
- Page : copier dans `static/jeu-de-noel/index.html`, commit, push sur `main`.

## Tester

- Salles `maquette` ou `essai` (jamais `famille`).
- `node faux-joueurs.mjs maquette 60` : 10 faux joueurs (Node 22) qui
  répondent seuls pendant 60 min ; ouvrir à côté la démo
  `?salle=maquette&demo=1` et l'animateur sur un téléphone.
- Pas de wrangler : tout passe par l'API Cloudflare.

## Comment c'est fait (repères)

- Messages client → serveur (`{t:...}`) : `hello` (joueur, `tele:1` pour la
  télé, `key` pour l'animateur), `ans` (réponse : `c`, `m`, `v`, `s`, `t3`),
  `vote`, `tap`, `guess`, `ink` ; animateur : `start` (`game`), `next`,
  `stop`, `skip`, `skipq`, `oral`, `showch`, `pts` / `ptsUndo` (+250), `guests`,
  `births`, `bonus`, `rename` (`from`, `to` : renomme une personne partout) ; joueurs : `emo` (réaction émoji, relayée à la télé), `pull` (`c` : cumul des clics du tir à la corde), `word` (`txt` : mot du petit bac, réponse `wordr` avec `st` ok / ? / lettre / double) ; animateur pour le bac : `bacv` (`id`, `ok` : valide ou refuse un mot), `bacpt` (`side`, `d` ±1 : point en mode main levée) ; `zero`, `wipe`.
- Le serveur renvoie à chaque changement `{t:"state"}` calculé pour chaque
  appareil (`view()` dans `worker.js`) ; la page redessine (`render()`).
- Prénoms, anniversaires, questions perso : modifiables dans « Réglages de
  l'animateur » (accueil de l'animateur). Photos et mélanges : envoyés par
  PUT `/img?salle=…` avec la clé (outil privé de Paul, hors dépôt) ; les
  largeurs de visage pour Têtes à trois par PUT `/img?salle=…&fw=1`.

## Jeux

- Tir à la corde (`corde`, aussi dans la partie mixte depuis le 16/12) : équipes de `makeTeams`, étapes intro → duel (animation) → go (3, 2, 1) → q (15 s de clics) → stop → res ; +500 par joueur gagnant, +150 au « Bras d'or ». Le serveur envoie `{t:"rope"}` toutes les 200 ms. Mécanique réutilisable pour d'autres jeux de clics en équipe.
- Petit bac éclair (`bac`, aussi dans la partie mixte, 3 tours) : 3 tours, chacun une catégorie (listes `BAC` : Noël, animal, fruit ou légume, pays, métier, ça se mange, prénom, marque) et une lettre bien fournie. 40 s par tour. Mode téléphone : chaque équipe tape des mots, ceux de la liste sont validés seuls (une faute tolérée dès 5 lettres, pluriel et article ignorés), les autres passent en orange chez l'animateur qui coche ✓ ou ✗ ; score ramené à la taille des équipes. Mode main levée (choisi à l'intro) : l'animateur fait +1 / −1. +500 par joueur gagnant, +100 au meilleur écrivain.
- Réactions émojis : barre de 6 émojis sur les téléphones hors questions, envol sur la télé (30 à l'écran au plus).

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

## Fait le 16/12/2026 (suite)

- Quiz et Blind test : à la réponse, la télé montre combien ont choisi
  chaque réponse (barres, la bonne en vert). Les téléphones ne le voient pas.
- Animateur : bouton « ⏭ Sauter cette question » pendant une question (tous
  les jeux), avec confirmation ; personne ne marque, on passe à la suivante
  (message `skipq`).

## Pistes en attente (proposées à Paul), dans l'ordre

- Revoir chaque jeu un par un avec Paul (Blind test ensuite), dessin en
  grand sur la télé.
- Samedi : ajouter les anecdotes de dernière minute, remettre les scores à
  zéro avant de commencer.
