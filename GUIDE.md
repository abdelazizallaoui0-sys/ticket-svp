# Guide de production Ticket SVP

Chaîne TikTok @ticketsvp, en français. Metricool : blogId 9049915, fuseau Europe/Paris. Branche Git : `videos`.

## Règles
- 4 vidéos par semaine au maximum : lundi, mercredi, vendredi et dimanche à 18 h 30. Pas plus de 20 par mois (offre gratuite de Metricool).
- La vraie date de sortie est dans `journal.json`, pas dans le nom du fichier.
- Économiser les tokens : pas de reels à regarder, pas de navigateur, pas de refonte du code. Une seule planche d'images à regarder par lot.
- Ne jamais refaire deux fois la même graine, et changer de thème à chaque vidéo (`nuit`, `foret`, `brique`, `violet`).
- Alterner les formats `defi` et `defi2`. Les plateformes pénalisent les contenus répétitifs : si les vues baissent, proposer un nouveau format en brouillon. Aucun personnage, logo ou marque connus.
- Chaque vidéo donne au début la réponse du dernier défi (`--prev`, 34 caractères environ au maximum).
- Aucune fausse statistique (« 99 % échouent ») ni promesse.

## Ce qui sort sans demander à Aziz
Accord donné par Aziz le 19 décembre 2026, pour les deux formats qu'il a vus : `defi` (ticket) et `defi2` (métro), avec d'autres graines et thèmes. Titres et légendes fixes, seul le numéro change :
- `defi` : titre « Où est le ticket ? », légende « Défi n° N. Tu l'as suivi jusqu'au bout ? Donne ton numéro 👇 #defi #illusion #concentration »
- `defi2` : titre « Un seul métro roule à l'envers », légende « Défi n° N. Un seul roule à l'envers. Tu as 15 secondes ⏱️ #defi #observation #metro »

Les deux premiers défis comptent comme n° 1 et n° 2 : le prochain est le n° 3.

Tout le reste (nouveau format, épisode de Gaspard, autre légende, réponse à un commentaire ou à un message) reste en brouillon tant qu'Aziz ne l'a pas vu et accepté.

Contrôles avant programmation : le script affiche une REPONSE sans erreur, la planche est propre, la vidéo dure 20 ou 25,5 s, le lien public marche, la réponse du défi précédent est exacte d'après `journal.json`. Au moindre doute, ne pas programmer.

## Fabriquer un lot (la méthode normale)
Outils : `pip install --break-system-packages playwright numpy scipy soundfile` (ffmpeg, ImageMagick et Chrome sont déjà là).

    cd studio && python3 lot.py

Une seule commande, environ 30 secondes par vidéo (à lancer avec un délai de 10 minutes). Elle choisit les dates, les mélanges et les couleurs, vérifie les réponses, fabrique les vidéos, met à jour `journal.json`, enlève les vieilles vidéos et affiche le texte exact de chaque publication Metricool. Ne pas recalculer à la main. `--essai` montre le plan sans rien fabriquer.
Ensuite, regarder `/tmp/lot.jpg` une seule fois.

Une vidéo à part : `python3 fabriquer.py defi ../videos/x.mp4 --graine 500 --theme foret --prev "Dernier défi : c'était F3"`.
Épisode de Gaspard : modèle `ep1` dans `scenes.js`, seulement si Aziz le demande (voix Piper `fr_FR-siwis-medium`, hauteur x1,12 pour Gaspard, x0,76 pour Bruno).

## Envoyer
1. Mettre à jour `journal.json`, valider et envoyer sur la branche `videos`.
2. Lien public : `https://raw.githubusercontent.com/abdelazizallaoui0-sys/ticket-svp/videos/videos/NOM.mp4`
3. Metricool `createScheduledPost` : réseau `tiktok`, `tiktokData.title` obligatoire, `privacyOption` PUBLIC_TO_EVERYONE, `isAigc` true, `autoPublish` true.

Légendes : une phrase courte qui donne envie de répondre, puis 3 hashtags. Exemple : « Un seul roule à l'envers. Tu as 15 secondes ⏱️ #defi #observation #metro ». Si la vidéo a une voix, ajouter « Voix : corpus SIWIS, CC BY 4.0 ».
