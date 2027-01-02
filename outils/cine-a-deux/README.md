# Ciné à deux

Carnet de films partagé entre deux téléphones : films vus (date, lieu, note
et ressenti de chacun), liste « À voir », tirage au sort, goûts comparés.
Pas de code d'accès (choix de Paul, 01/01/2027) : le lien suffit.

- Page : `static/cine-a-deux/index.html` → https://wavents.fr/cine-a-deux/
  (publiée par `pages.yml` à chaque push sur `main`).
- Serveur : Worker Cloudflare `cine-a-deux`, Durable Object `Carnet`
  (SQLite). Code : `worker.js`. Il n'accepte que les pages de wavents.fr.
- Données (films, avis, prénoms) : dans le carnet côté Cloudflare, jamais
  dans ce dépôt public. Un film supprimé est seulement masqué (`gone`), et
  chaque ancienne version est gardée dans la table `histo`.
- Catalogue « Trouver des idées » : `/idees` du Worker (TMDB discover). Les
  humeurs (feel good, triste…) se règlent à deux endroits, mêmes clés :
  `HUMEURS` dans `worker.js` et `HUM` dans la page.
- « Pour vous » : `/pourvous` du Worker rend les films proches (TMDB) de ceux
  du carnet ; la page les classe (`classer`) selon les notes visibles, la liste
  « À voir », les genres et la qualité. `/durees` donne les vraies durées : le
  filtre de durée de TMDB compte aussi les versions alternatives.
- Recherche et fiches (titre, affiche, résumé, acteurs) : TMDB, par `/cherche`
  et `/fiche` du Worker. Clé dans le secret `TMDB_TOKEN` du Worker (jamais
  ici) ; sans elle, la recherche se tait et on tape les titres à la main.
  `keep_bindings` garde ce secret à chaque déploiement.
- Notifications : quand l'un ajoute un film à « À voir », l'autre est prévenu.
  `static/cine-a-deux/sw.js` les affiche ; `worker.js` les chiffre et les
  envoie (Web Push). Les clés de signature et les abonnements des téléphones
  sont dans le carnet côté Cloudflare. Chacun active sur son téléphone ; sur
  iPhone, seulement depuis l'icône de l'écran d'accueil (iOS 16.4 ou plus).
  En cas de panne : le message WebSocket `{"t":"diag"}` rend les téléphones
  abonnés et les 20 derniers envois (sans titre ni adresse complète).
- Carnet de test : `?carnet=essai`. Ne jamais tester sur le vrai carnet.

Déployer le serveur (la migration `v1` est déjà appliquée, ne pas la remettre) :

```sh
cd outils/cine-a-deux && A=<id du compte> && \
curl -s -X PUT "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/cine-a-deux" \
 -F 'metadata={"main_module":"worker.js","compatibility_date":"2025-11-01","bindings":[{"type":"durable_object_namespace","name":"CARNET","class_name":"Carnet"}],"keep_bindings":["secret_text"]};type=application/json' \
 -F "worker.js=@worker.js;type=application/javascript+module"
```
