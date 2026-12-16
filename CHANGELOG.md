# DMC for You — améliorations apportées au ZIP reçu

- Réparation des chaînes de caractères mojibakées dans les pages HTML et uniformisation en UTF-8.
- Sélecteur de langue fonctionnel hors connexion grâce au dictionnaire embarqué.
- Utilisation exclusive de `assets/images/logo_dmc.png` pour le logo DMC ; suppression de l'ancien SVG de logo alternatif.
- Refonte des pages Projects, AI Platform, Publications, Member Access et Video Studio.
- Accès direct à la plateforme IA & BI Churn sur Render et à la page Power BI dont les URL figuraient déjà dans le ZIP d'origine.
- Trois fiches Collection 1 préparées avec emplacements de couvertures officielles et liens commerciaux configurables.
- Emplacements pour clips vidéo, démonstrations, voix et jingles ; aucune lecture audio automatique.
- Assistant virtuel flottant avec liens rapides et synthèse vocale déclenchée uniquement par l'utilisateur.
- Effets hover, info-bulles, cartes illustrées et adaptations mobiles.
- Ajout d'un backend FastAPI : inscription, comptes en attente, approbation manuelle, connexion, Argon2, JWT, limites de fréquence et en-têtes de sécurité.
- Ajout d'un module d'intégration destiné à protéger réellement les routes IA & BI Churn avec les jetons DMC.

## Éléments qui nécessitent encore des ressources ou un déploiement réel

- Couvertures officielles et liens commerciaux des trois tomes absents du ZIP reçu.
- Fichiers vidéo, audio et jingles non fournis.
- Backend DMC non encore déployé et non relié à une base PostgreSQL.
- Module de validation des jetons à intégrer et redéployer dans le projet IA & BI Churn pour protéger les simulations. Le ZIP du site ne contient pas ce code source de plateforme.
