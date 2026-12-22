---
title: "dossier-filigrane: watermark a PDF for each recipient"
excerpt: "Makes a separate watermarked copy of a PDF for each person you send it to, visibly and in the pixel noise, so a leaked copy can be traced. It runs on your device and uploads nothing. [Open it](https://jlexternal.github.io/dossier-filigrane/) · [Code](https://github.com/jlexternal/dossier-filigrane)"
collection: portfolio
date: 2026-12-21
link: https://jlexternal.github.io/dossier-filigrane/
---

Makes a separate watermarked copy of a PDF for each person you send it to. If a copy leaks, it can tell you whose it was.

I wrote it to send a French rental application (a *dossier de location*) while DossierFacile, the state service that watermarks them, was down. A rental dossier holds ID cards, tax notices and proof of income, and it goes to people you've never met. It isn't affiliated with DossierFacile.

Each copy gets two marks:

1. **A visible one:** diagonal text across every page, naming the recipient, the purpose and the date.
2. **A hidden one:** a code in the pixel noise, different for every recipient, that survives JPEG compression, rescaling, cropping and screenshots.

Neither mark is foolproof: anyone motivated enough can remove both. The visible one discourages casual misuse, and the hidden one helps trace a leak by someone who didn't try to hide it.

It works in the browser with nothing to install, or from the command line, and everything stays on your device.

- [Open dossier-filigrane](https://jlexternal.github.io/dossier-filigrane/)
- [Code on GitHub](https://github.com/jlexternal/dossier-filigrane)
