# Jeu de Noël en famille (13/12/2026)

Petit jeu privé de Paul pour son repas de Noël, chacun sur son téléphone :
« Qui de nous… ? » (avec « Sur la sellette » : question sur une personne,
qui répond en secret ; interrupteur « Questions osées »), quiz de rapidité
(bonus de série), blind test (extrait Deezer de 30 s, `api.deezer.com/track/<id>`,
joué seulement sur le téléphone de l'animateur), dessin à deviner, Rafale
(10 questions éclair : calcul, vrai ou faux, culture, énigmes, le plus proche),
Réflexe (écran qui passe au vert, avec feintes), podium.
Look « jeu vidéo » validé par Paul le 13/12/2026 (maquette).

- Page : `static/jeu-de-noel/index.html` → https://wavents.fr/jeu-de-noel/
  (noindex, hors menu et hors sitemap).
- Salle de jeu : Worker Cloudflare `jeu-de-noel` (compte de Paul), avec un
  Durable Object `Soiree` (classe SQLite, gratuit) : code dans `worker.js`,
  adresse `wss://jeu-de-noel.dulionpaul.workers.dev/ws?salle=famille` (salle « noel » abandonnée le 14/12 : restée bloquée sur une ancienne version tant qu'un téléphone y était connecté).
- Animateur : ouvrir la page avec `?anim=<clé>` ; la clé est le secret
  `HOST_KEY` du Worker (jamais dans ce dépôt). Le téléphone la retient.
- Redéployer : PUT `accounts/<id>/workers/scripts/jeu-de-noel` (module
  `worker.js`, liaison `SOIREE` → `Soiree`, secret `HOST_KEY`), sans
  rejouer la migration `v1` déjà appliquée.
- Liste des invités (prénoms seulement) : stockée dans la salle (pas dans ce
  dépôt), modifiable dans « Réglages de l'animateur » ; à l'arrivée, chacun
  touche son prénom. Tous les membres de la liste (même absents ou non
  joueurs, comme les enfants) apparaissent dans les votes « Qui de nous ».
- Manche « La famille en questions » : fabriquée avec les dates de naissance
  (réglages de l'animateur, stockées dans la salle, jamais dans ce dépôt).
- Test sans gêner la vraie partie : `?salle=test` dans l'adresse.
