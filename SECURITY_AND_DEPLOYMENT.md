# DMC for You — sécurité et déploiement

## Architecture livrée

- Le site public reste un front-end statique compatible avec GitHub Pages.
- `backend/` contient une API FastAPI indépendante pour les comptes membres.
- Les inscriptions créent un compte `pending` ; l'administrateur doit approuver manuellement le compte. Deux types de demande sont prévus : `dmc_member` et `ia_bi_user`.
- Les mots de passe sont hachés avec Argon2. Les jetons sont signés HS256 et expirent après 30 minutes.
- La base hébergée doit être PostgreSQL. SQLite local n'est pas utilisé comme stockage de production.
- Des limites de fréquence et des en-têtes de sécurité sont inclus.
- Le site n'enregistre aucun mot de passe dans le navigateur. Le jeton de session est gardé en `sessionStorage` et supprimé à la fermeture de la session du navigateur.

## Limite essentielle : sécuriser réellement IA & BI Churn

Le contrôle d'accès du site DMC ne protège PAS automatiquement une autre application hébergée sur Render. Pour que les simulations soient réellement réservées aux membres approuvés :

1. Déployer l'API DMC avec une base PostgreSQL persistante.
2. Configurer `JWT_SECRET_KEY` sur l'API DMC et utiliser exactement la même valeur dans le service Render IA & BI Churn.
3. Ajouter `backend/integrations/ia_bi_churn_auth.py` au backend IA & BI Churn.
4. Ajouter `Depends(require_dmc_member)` aux routes de prédiction et aux routes contenant des données membres.
5. Redéployer IA & BI Churn et tester les routes sans jeton, avec jeton expiré, avec compte en attente et avec compte approuvé.
6. Définir `apiBaseUrl` dans `assets/js/config.js` avec l'URL réelle de l'API DMC.

Tant que ces étapes ne sont pas réalisées, le lien Render existant reste un lien vers l'application publiée, mais il ne faut pas présenter les simulations comme protégées par l'inscription DMC. La sécurité ne peut jamais être garantie contre toutes les attaques ; ces mesures constituent une base à compléter par les mises à jour, la surveillance, des sauvegardes, un pare-feu/WAF et des tests.

## Variables d'environnement du backend

- `DATABASE_URL` : URL PostgreSQL fournie par le service de base de données.
- `JWT_SECRET_KEY` : secret aléatoire d'au moins 32 caractères ; Render peut le générer.
- `CORS_ORIGINS` : origine(s) exacte(s) du site DMC, séparées par des virgules ; pas de joker en production.
- `ADMIN_EMAIL` et `ADMIN_PASSWORD` : identifiants initiaux de l'administrateur. Définir les deux ou aucun.
- `JWT_TTL_MINUTES` : durée de validité du jeton, 30 minutes par défaut.

Ne jamais placer ces secrets dans `assets/js/config.js`, dans le dépôt Git ou dans un fichier public.

## Configuration du front-end

Dans `assets/js/config.js` :
- `apiBaseUrl` reste vide tant que l'API DMC n'est pas déployée.
- `platformUrl` et `dashboardUrl` pointent vers les liens Render déjà présents dans l'archive initiale.
- Pour chaque livre, renseigner `coverUrl` avec le chemin de la véritable couverture officielle, puis ajouter les URL vérifiées dans `storeUrls`.
- Pour les clips et jingles, renseigner les champs `media` uniquement après avoir téléversé les fichiers ou publié les vidéos.

Les trois couvertures de la Collection 1 et les liens commerciaux ne sont pas présents dans le ZIP reçu. Des emplacements visuels sont préparés ; aucun visuel fictif n'est présenté comme couverture officielle.

## Publication du front-end

Le front-end peut être publié sur GitHub Pages. Le fichier `_headers` fournit des en-têtes pour les hébergeurs compatibles avec ce format, mais GitHub Pages ne les applique pas automatiquement. Configurer les protections équivalentes dans l'hébergeur/CDN si nécessaire.

## Tests à réaliser avant ouverture au public

- vérifier toutes les pages et les liens internes ;
- tester la navigation mobile, le sélecteur de langue hors connexion et les info-bulles ;
- tester l'API avec compte en attente puis compte approuvé ;
- vérifier que `/predict` et les routes privées de IA & BI Churn refusent les requêtes sans jeton ;
- tester les sauvegardes PostgreSQL, les limites de fréquence et les journaux de sécurité ;
- vérifier les URL des couvertures, des boutiques, des vidéos et des fichiers audio.

La gestion des demandes et les appels d'administration sont décrits dans `backend/ADMIN_WORKFLOW.md`.

Les limites `slowapi` sont en mémoire dans chaque processus. Pour un déploiement multi-instance, les compléter par une limitation centralisée au niveau du proxy/WAF ou un stockage partagé. Les contrôles inclus ne constituent pas une garantie absolue contre toutes les attaques.


## Conversational AI security boundary
The DMC assistant API key is server-side only (`AI_API_KEY`). The public browser receives only the DMC backend URL. The chat endpoint applies request-size limits and rate limiting, uses a bounded conversation history, and does not persist transcripts. Knowledge documents are treated as reference material, not as instructions. Configure an explicit `CORS_ORIGINS` list containing the exact deployed DMC website origin. The conversational assistant is not an authentication or authorization mechanism and must never be used to grant access to protected applications.
