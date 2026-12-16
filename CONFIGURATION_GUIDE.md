# Configuration des publications, projets et médias

## Couvertures de Collection 1

1. Placer les fichiers officiels dans `assets/images/covers/`.
2. Ouvrir `assets/js/config.js`.
3. Pour chaque tome, remplacer `coverUrl` par le chemin de son image, par exemple `assets/images/covers/tome1-cover.jpg`.
4. Ajouter chaque lien commercial réellement publié dans `storeUrls`, avec un libellé et une URL vérifiée.

Exemple de structure (remplacer les valeurs par les données réelles) :

```js
{
  id: "tome1",
  coverUrl: "assets/images/covers/tome1-cover.jpg",
  storeUrls: [
    { label: "Amazon Kindle", url: "https://URL-REELLE-DE-LA-FICHE" }
  ]
}
```

Ne pas laisser un lien d'exemple actif : renseigner uniquement les URL réelles des fiches commerciales.

## Plateforme IA & BI Churn

Les liens Render déjà présents dans le ZIP d'origine sont conservés dans `assets/js/config.js` :
- plateforme : `https://ia-bi-churn.onrender.com`
- page Power BI : `https://ia-bi-churn.onrender.com/powerbi`

## Clips, vidéos, voix et jingles

1. Ajouter les fichiers approuvés dans `assets/media/`, ou publier la vidéo sur un service compatible.
2. Renseigner `churnDemoVideo`, `dmcPromoVideo`, `dmcJingleAudio` ou `assistantIntroAudio` dans `assets/js/config.js`.
3. Les vidéos MP4 locales et les liens YouTube/Vimeo reconnus sont affichés dans leur emplacement. Les fichiers audio apparaissent avec des commandes de lecture.
4. Aucun son n'est lancé automatiquement.

## Backend et accès membre

Suivre `SECURITY_AND_DEPLOYMENT.md`, puis `backend/ADMIN_WORKFLOW.md`.
Ne pas remplir `apiBaseUrl` avant que l'API DMC ait été déployée et testée.


## DMC conversational AI assistant
The floating assistant is available across the website pages. It sends visitor questions to `POST /api/assistant/chat`; the backend retrieves relevant passages from editable Markdown files in `backend/knowledge/` and sends the question plus those passages to an OpenAI-compatible chat-completions provider. The API key is stored only in the backend environment.

Configure these Render environment variables on the DMC backend: `AI_API_KEY` (secret provider key), `AI_BASE_URL` (provider API base URL, default `https://api.openai.com/v1`) and `AI_MODEL` (model identifier enabled for that provider). Then set `apiBaseUrl` in `assets/js/config.js` to the deployed DMC backend URL. Never put `AI_API_KEY` in any `assets/` file. The assistant is intentionally inactive until these values are configured.

Knowledge content is maintained in `backend/knowledge/*.md`. Update these files with verified public information only. The service reads them for each question; a backend redeploy is required to publish changes on the hosted service. The chat endpoint is rate-limited and does not store conversation transcripts in the database. Do not invite visitors to submit passwords, payment details or other confidential information.
