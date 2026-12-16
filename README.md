# DMC for You — portail web amélioré

## Identité
DMC signifie Digital Markup Come for you (entreprise informatique). Digital Music Come et Black-White restent deux entités musicales indépendantes, présentées dans Hobbies.

## Front-end
- Site multi-pages responsive, anglais par défaut.
- Traductions intégrées en local pour que le sélecteur de langue fonctionne également lors d'une ouverture hors connexion (`file://`).
- Logo officiel utilisé : `assets/images/logo_dmc.png`.
- Navigation mobile, effets hover, info-bulles et cartes-images cliquables.
- Assistant virtuel flottant ; la synthèse vocale ne démarre qu'après un clic du visiteur.
- Emplacements configurables pour vidéos, clips, jingles et voix.
- Pages Projects, AI Platform, Publications, Workshops, Hobbies, Movies, Video Studio, Member Access et Contact.

## Projets et publications
- Lien de la plateforme IA & BI Churn conservé : https://ia-bi-churn.onrender.com
- Lien Power BI conservé depuis le ZIP initial : https://ia-bi-churn.onrender.com/powerbi
- Trois fiches Collection 1 sont préparées avec espaces de couverture et de liens commerciaux.
- Les véritables couvertures et les liens de vente ne figuraient pas dans le ZIP reçu : ils restent à renseigner dans `assets/js/config.js`.

## Backend
`backend/` contient l'API FastAPI de demande de compte, connexion, validation manuelle des membres et administration. Voir `SECURITY_AND_DEPLOYMENT.md`.

Important : le backend n'est pas encore déployé. Le site statique ne peut pas à lui seul protéger les routes d'une application Render indépendante. L'intégration de validation de jeton dans IA & BI Churn est fournie, mais doit être appliquée et redéployée sur ce service avant d'annoncer les simulations comme réservées aux membres.

## Configuration
Modifier `assets/js/config.js` pour connecter l'URL réelle de l'API DMC, les couvertures, les liens de vente et les médias. Ne jamais mettre de secrets dans ce fichier public.


### Conversational DMC AI
A site-wide DMC AI chat interface is included. Its backend endpoint uses a Markdown knowledge base (`backend/knowledge/`) and an OpenAI-compatible chat-completions API configured through server environment variables. It requires `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`, a deployed backend, and `apiBaseUrl` configured in `assets/js/config.js` before live answers are available. No provider secret belongs in frontend code.
