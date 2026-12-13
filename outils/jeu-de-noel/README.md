# Jeu de Noël en famille (13/12/2026)

Petit jeu privé de Paul pour son repas de Noël, chacun sur son téléphone :
« Qui de nous… ? », quiz de rapidité, blind test (l'animateur lance les
chansons sur son propre téléphone), dessin à deviner, podium.

- Page : `static/jeu-de-noel/index.html` → https://wavents.fr/jeu-de-noel/
  (noindex, hors menu et hors sitemap).
- Salle de jeu : Worker Cloudflare `jeu-de-noel` (compte de Paul), avec un
  Durable Object `Soiree` (classe SQLite, gratuit) : code dans `worker.js`,
  adresse `wss://jeu-de-noel.dulionpaul.workers.dev/ws?salle=noel`.
- Animateur : ouvrir la page avec `?anim=<clé>` ; la clé est le secret
  `HOST_KEY` du Worker (jamais dans ce dépôt). Le téléphone la retient.
- Redéployer : PUT `accounts/<id>/workers/scripts/jeu-de-noel` (module
  `worker.js`, liaison `SOIREE` → `Soiree`, secret `HOST_KEY`), sans
  rejouer la migration `v1` déjà appliquée.
- Test sans gêner la vraie partie : `?salle=test` dans l'adresse.
