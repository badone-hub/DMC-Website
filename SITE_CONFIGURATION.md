# DMC for You — configuration restante

## Front-end
- Le logo officiel utilisé est `assets/images/logo_dmc.png`.
- Les traductions existantes sont embarquées dans `assets/js/translations.js`, ce qui permet au sélecteur de langue de fonctionner sans connexion pour les textes déjà traduits.
- Les pages Projects, Publications, Member Access, AI Platform et Video Studio sont enrichies.
- Le guide flottant DMC est un assistant de navigation avec synthèse vocale déclenchée par le visiteur ; il n'est pas encore connecté à un modèle conversationnel externe.

## Publications
- Les fiches Collection 1 des trois tomes sont créées.
- Les couvertures officielles et les URL d'achat ne sont pas présentes dans le ZIP actuel.
- Ajouter les couvertures dans `assets/images/covers/` et les URL vérifiées dans `assets/js/config.js`.

## Projets
- Les URL Render de IA & BI Churn déjà présentes dans l'archive d'origine sont conservées.
- Le moteur éditorial dispose d'une page de présentation ; son URL publique doit être ajoutée lorsqu'elle sera réellement déployée.

## Backend et sécurité
- Un backend FastAPI indépendant est fourni dans `backend/`.
- Il gère les inscriptions, la connexion, l'approbation manuelle et deux types de demande : DMC member et IA & BI user.
- Il nécessite un déploiement et une base PostgreSQL persistante.
- Pour restreindre réellement les simulations, intégrer le module `backend/integrations/ia_bi_churn_auth.py` dans le backend IA & BI Churn et redéployer ce dernier.
- Le site statique seul ne peut pas protéger les routes d'une application Render distincte.

## Médias
- Les emplacements pour les clips, démonstrations, voix et jingles sont prêts.
- Les fichiers et URL de médias doivent être ajoutés dans `assets/js/config.js`.
- Aucun média fictif n'est présenté comme déjà publié et aucun son ne démarre automatiquement.

Voir `CONFIGURATION_GUIDE.md` et `SECURITY_AND_DEPLOYMENT.md` pour les étapes de configuration.
