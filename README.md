# DMC for You — site template (final package)

## Package structure
- 8 main pages: Home, About, Projects, Training, Publications, My Blog, AI & BI Churn, Contact.
- 6 individual training pages under `courses/`.
- Shared responsive stylesheet: `assets/css/style.css`.
- Shared site and language scripts: `assets/js/site.js`, `assets/js/i18n.js`.
- Language dictionary: `assets/js/translations.json`.
- DMC brand and project SVG artwork: `assets/images/`.

## Languages
English is the default. The selector includes French, Russian, Simplified Chinese, Arabic (right-to-left), Spanish, Italian and German. English and French have the broadest page coverage. The other language entries are partial and require native-speaker review before being advertised as fully translated.

## Before public launch — required configuration
1. Replace the sample publication entries/links in `ebooks.html` with the verified DMC titles and Amazon KDP / EasyTools URLs.
2. Set a real, verified DMC contact email in `assets/js/site.js`. The form uses the visitor's email client (`mailto:`); it is not a server-side form and does not store submissions.
3. Replace or approve the sample blog content and course descriptions.
4. Add the official DMC logo if the supplied SVG concept is not the approved corporate logo. The included logo is a clean provisional vector mark, not a claim to reproduce an unavailable official source file.
5. The AI & BI Churn page is a public presentation page, not a live login or working prediction endpoint. Do not publish a platform access link until hosting, TLS, authentication, API and database access have been deployed and tested.

## Local preview
Open `index.html` in a modern browser. For best results, serve the folder through a local static HTTP server because browser security policies may restrict loading the translation JSON from `file://` URLs.

A simple Python preview (if Python is installed): run `python -m http.server 8080` from this folder, then open `http://localhost:8080`.

## Deployment
This is a static front-end template. It does not include a backend, authentication service, database, Docker configuration, or cloud hosting configuration. Choose a host that permits the intended commercial use and configure the domain and HTTPS there.
