# Roundwise

[Browse the file guide](FILES.md)

**Interview practice for ten engineering roles** · 150 questions · 10 PDF previews

A support assistant quotes the right policy but gives the wrong return window. Would you retrain it? In the AI Engineer set, the first answer starts with the policy version and purchase date. The follow-up removes the date and asks you to reconsider.

## Try a practice round

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Open [Roundwise locally](http://127.0.0.1:8000/).

1. Pick AI Engineer and answer the first question before reading the suggested response.
2. Explain what evidence would change your answer. Compare it with the follow-up reply.
3. Open the PDF preview, then switch roles and confirm the preview changes too.

## How the site fits together

[app.js](app.js) connects the catalog to [practice.js](practice.js) and the [preview files](previews/). Each role has 15 prompts with an answer, follow-up and reply. [reader.js](reader.js) uses the bundled PDF.js assets. Keep the worker, fonts and licenses together when hosting.

## Release checks

Serve the site over HTTP so browser modules can load. Check every role on a narrow screen and confirm its preview opens. [checkout.js](checkout.js) ships with empty product IDs. Paid checkout is disabled. The repository includes previews only. Verify fulfillment separately before offering purchases.
