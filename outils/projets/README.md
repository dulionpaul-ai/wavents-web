# Projets

Listes de projets partagées entre deux téléphones, rangées par thème :
ajout rapide, case à cocher, note ou lien facultatif. Volontairement simple
(Paul, 01/01/2027) : pas de tirage au sort ni d'idée surprise, et ajouter une
idée reste un simple titre. Pas de code d'accès : le lien suffit,
comme Ciné à deux.

- Page : `static/projets/index.html` → https://wavents.fr/projets/
  (publiée par `pages.yml` à chaque push sur `main`).
- Serveur : Worker Cloudflare `projets`, Durable Object `Listes` (SQLite).
  Code : `worker.js`. Il n'accepte que les pages de wavents.fr.
- Données (projets, prénoms) : côté Cloudflare, jamais dans ce dépôt public.
  Une suppression masque seulement (`gone`), et chaque ancienne version est
  gardée dans la table `histo`.
- Icône : avion et valise bleu nuit portant la liste, sur la photo de plage (choix de Paul, 02/01/2027),
  dessin dans `icone.svg`. La même image sur Samsung et iPhone : Android rogne
  `app-masque-512.png`, où le dessin est donc réduit à 87 %, photo élargie autour.
  À chaque changement, augmenter `?v=` dans la page et le manifeste.
- Image de chaque projet : emoji choisi (`img`), sinon deviné d'après le titre
  par la table `IMG` de la page. La couleur de la case dit qui a ajouté.
- Ajout : un seul bouton en bas (choix de Paul, 02/01/2027), jamais un par
  thème ; la fiche propose le dernier thème utilisé et permet d'en créer un.
- Thème : toucher son nom pour le renommer ou le supprimer (pas de crayon).
- Projets lancés (choix de Paul, 02/01/2027) : toucher une idée ouvre sa page ;
  « On le fait ! » remplit `go` et la fait monter dans « C'est lancé ».
  `q` : période (`a`/`b` mois, `an`, ou `d1`/`d2` dates), `du` : durée
  (`j` journée, `w` week-end, `s` semaine, `g` plus long), `dc` : rappel décalé
  en semaines. `pr` : « À prévoir » (`q` : `p`, `m`, `2` les deux, vide personne) ;
  `mo` : « Nos mots ». Ces deux listes changent ligne par ligne (`t:"pr"`, `t:"mo"`).
- « À gérer maintenant », sous l'accueil : un seul projet à la fois, quand on
  arrive à moins de 2 semaines du moment conseillé (départ moins l'avance de
  `DUREE`). « Plus tard » le cache une semaine, sur ce téléphone seulement.
  Ce rappel est seulement dans l'appli, pas en notification.
- Dates posées par le serveur, jamais saisies : création `le`, fait `fait`,
  abandon `non`. Un retour en arrière vide la date ; l'ancienne reste dans `histo`.
- Notifications (Web Push) : l'autre est prévenu d'un ajout, seulement d'un
  ajout, 30 s après le dernier (idées regroupées). Texte seul, identique sur
  Samsung et iPhone (choix de Paul). iPhone : uniquement dans l'appli installée
  sur l'écran d'accueil. Téléphone : `static/projets/sw.js` ; envoi : `worker.js`.
  Clé privée : secret `VAPID` du Worker (JWK), la publique est `CLE` dans la
  page. Changer l'une oblige à changer l'autre et à réactiver sur chaque téléphone.
- Abandon : la croix d'un projet remplit `non` ; il sort des chiffres, reste
  consultable sous le thème et peut être repris.
- Fiches : fermeture par une croix translucide en haut à gauche (choix de Paul).
- Accueil : photo, mot du jour et nombre d'idées, de projets lancés et faits ; en
  défilant, il se réduit en bandeau qui garde les trois chiffres (`--k`, 0 à 1).
- Ouverture « La rencontre » (personnages à tête de photo, emojis en secours) :
  à chaque lancement, un toucher la passe ; sautée après une mise à jour
  automatique. `?ouverture` dans l'adresse la force.
- Personnages : `personnages.txt`, servi par le Worker sur `/personnages` et
  ignoré par git : ne jamais le mettre dans ce dépôt public. Accord de Paul et
  Margaux (02/01/2027), sans code d'accès. Avant de redéployer, le récupérer :
  `curl -H 'Origin: https://wavents.fr' https://projets.dulionpaul.workers.dev/personnages -o personnages.txt`
- Photo d'accueil : `plage.jpg`, Unsplash (licence Unsplash, réutilisation libre),
  photo-1505881502353-a1986add3762.
- Liste de test : `?liste=essai`. Ne jamais tester sur la vraie liste.

Déployer le serveur (la migration `v1` est déjà appliquée, ne pas la remettre) :

```sh
cd outils/projets && A=<id du compte> && \
curl -s -X PUT "https://api.cloudflare.com/client/v4/accounts/$A/workers/scripts/projets" \
 -F 'metadata={"main_module":"worker.js","compatibility_date":"2025-11-01","bindings":[{"type":"durable_object_namespace","name":"LISTES","class_name":"Listes"}],"keep_bindings":["secret_text"]};type=application/json' \
 -F "worker.js=@worker.js;type=application/javascript+module" \
 -F "personnages.txt=@personnages.txt;type=text/plain"
```
