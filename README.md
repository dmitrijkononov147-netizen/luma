# Luma website

Static bilingual RU/EN landing page and knowledge base for GitHub Pages. No build step, backend, analytics, tracking or external font dependency.

- index.html + style.css + app.js: accessible navigation, local search, guides, changelog, download page.
- content.js: bilingual documentation, identical stable guide IDs in both languages.
- config.js and config.json: public release metadata. Keep both in sync. The current desktop application does not fetch these files.
- assets/: Luma's own artwork and synthetic QA screenshots, no personal data.

Deploy the site files (index.html, style.css, app.js, content.js, config.js, config.json, assets/) to the repository's GitHub Pages branch. Hash-based links work below a project path. Set published to true in both config files only after the public release asset is accessible and its SHA-256 matches. The published flag now reflects the verified v1.0.8 release.

Open index.html directly or serve the folder with any local HTTP static server. The site does not require a third-party CDN.
