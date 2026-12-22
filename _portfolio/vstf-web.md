---
title: "vstf: reading sentences by their grammar"
excerpt: "A reading page that lays out English sentences by their grammar, giving each phrase its own line, indented under the word it belongs to. It runs entirely in the browser, so your text is never sent anywhere. [Open it](https://jlexternal.github.io/vstf-web/) · [Code](https://github.com/jlexternal/vstf-web)"
collection: portfolio
date: 2026-12-21
link: https://jlexternal.github.io/vstf-web/
---

A reading page that lays out English sentences by their grammar: each phrase gets its own line, indented under the word it belongs to.

```
We examined
    whether the layout
        of a sentence
```

Paste a text or a web page, or open an EPUB book. It runs entirely in the browser, in plain JavaScript, and the text never leaves your device.

To find the grammar, it uses spaCy's `en_core_web_sm` model, rewritten in JavaScript so that it gives exactly the same words, tags, parse and sentences as spaCy itself. It is right about 90% of the time on which word belongs to which, so some lines break in the wrong place, and it only knows English.

- [Open vstf](https://jlexternal.github.io/vstf-web/)
- [Code on GitHub](https://github.com/jlexternal/vstf-web)
