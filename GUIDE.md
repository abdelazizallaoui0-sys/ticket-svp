# Guide de production Ticket SVP

Chaîne TikTok @ticketsvp, en français. Metricool : blogId 9049915, fuseau Europe/Paris. Branche Git : `videos`.

## Règles
- 2 vidéos par semaine au maximum : lundi et jeudi à 18 h 30.
- Économiser les tokens : pas de reels à regarder, pas de navigateur, pas de refonte du code. Une seule planche d'images à regarder par lot.
- Ne jamais refaire deux fois la même graine, et changer de thème à chaque vidéo (`nuit`, `foret`, `brique`, `violet`).
- Alterner les formats `defi` et `defi2`. Au plus une idée nouvelle par lot, simple et originale : YouTube et TikTok pénalisent les contenus répétitifs. Aucun personnage, logo ou marque connus.
- Chaque vidéo donne au début la réponse du dernier défi (`--prev`, 34 caractères environ au maximum).
- Aucune fausse statistique (« 99 % échouent ») ni promesse.

## Fabriquer
Outils : `pip install --break-system-packages playwright numpy scipy soundfile`, ffmpeg, ImageMagick, Chrome.

    cd studio
    python3 fabriquer.py defi  ../videos/AAAA-MM-JJ_ticket.mp4 --graine 500 --theme foret --prev "Dernier défi : c'était F3"
    python3 fabriquer.py defi2 ../videos/AAAA-MM-JJ_metro.mp4  --graine 77  --theme brique --prev "Dernier défi : c'était la 6"

Le script vérifie et affiche la REPONSE. Elle va dans `journal.json`, jamais dans la légende.
`--apercu` ne crée que la planche d'images. Une vidéo prend environ 30 secondes.
Épisode de Gaspard : modèle `ep1` dans `scenes.js` ; il faut écrire une nouvelle scène et de nouvelles voix (Piper, voix `fr_FR-siwis-medium`, hauteur x1,12 pour Gaspard et x0,76 pour Bruno). Seulement si Aziz le demande ou si les épisodes marchent mieux que les défis.

## Envoyer
1. Mettre à jour `journal.json`, valider et envoyer sur la branche `videos`.
2. Lien public : `https://raw.githubusercontent.com/abdelazizallaoui0-sys/ticket-svp/videos/videos/NOM.mp4`
3. Metricool `createScheduledPost` : réseau `tiktok`, `tiktokData.title` obligatoire, `privacyOption` PUBLIC_TO_EVERYONE, `isAigc` true, `autoPublish` true.

Légendes : une phrase courte qui donne envie de répondre, puis 3 hashtags. Exemple : « Un seul roule à l'envers. Tu as 15 secondes ⏱️ #defi #observation #metro ». Si la vidéo a une voix, ajouter « Voix : corpus SIWIS, CC BY 4.0 ».
