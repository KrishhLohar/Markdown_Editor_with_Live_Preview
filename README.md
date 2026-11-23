# Markdown Studio

Working implementation of portfolio Project 5. React/TypeScript frontend with local draft storage.

## Install and run

Use Node 24.15+ (24.x) or Node 26+. Exact dependency versions are pinned in `package-lock.json`.

```sh
npm ci
npm test
npm run build
npm start
```

Open http://127.0.0.1:8085. `Ctrl-C` stops the server. `./run.sh` builds and starts the application and can use the locally supplied Node runtime in this workspace. Development: `npm run dev`. Do not start two instances on the same port. Install/build needs internet; the built application works locally without external services.

## Features and use

Write in the Markdown source field and view sanitized HTML as you type. GFM tables, lists, headings, links and fenced code are supported. Choose Write, Split or Preview layout. Use Bold/Italic toolbar actions or Ctrl/Cmd+B/I on a selection. Ctrl/Cmd+S exports the exact Markdown as `my-draft.md`.

Drafts autosave after 350 ms to this browser's localStorage at `markdown-studio:draft:v1`. Refresh restores the saved content, including an empty draft. A visible warning explains storage failures; editing/export remain available. Import `.md`, `.markdown` or `.txt` up to 2 MB; confirm replacement in the page. Example and Clear also require confirmation. Export a backup before replacing anything important.

Marked parses Markdown and DOMPurify sanitizes the HTML. Preview strips scripts, event handlers, forms, styles, embedded media, SVG and unsafe links. Remote images are blocked for privacy. Links allow HTTP/HTTPS/mailto/fragments and use noopener/noreferrer. No document is uploaded. Storage is per browser and origin: localhost and 127.0.0.1 have separate drafts. Single draft only; no accounts or cloud sync. Clearing browser storage loses that stored copy. Multiple tabs are not a collaborative editing mechanism.

## Verification and maintenance

`npm test` runs focused unit/integration tests; `npm run build` checks TypeScript and produces `dist/`. The completion report records browser demonstrations and limits, rather than claiming all possible browsers/platforms are proven. CI configuration is prepared; no remote CI or GitHub publication is claimed before an actual run. No license has been selected for owner code. Third-party dependencies retain their own licenses. Do not commit node_modules, drafts, private data or runtime logs.

## Actual frontend

![Verified browser preview](docs/preview.jpg)
