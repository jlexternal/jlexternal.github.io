// "View through vstf": shows this post as vstf (/vstf-web/) lays it out, with
// each phrase on its own line, indented under the word it belongs to, in place of
// the post itself. vstf is on this site, so its worker and drawing code are used
// as they are, and the post never leaves the browser. "Open in vstf" hands the
// post to the full tool instead, through localStorage (vstf.handoff).
//
// vstf reads a light Markdown, which its own paste.js makes from HTML. Before that,
// the maths that MathJax drew is put back into a form vstf can show: inline maths
// as plain Unicode text, so that sentences stay whole, and displayed equations as
// SVG pictures, drawn by a second MathJax in a hidden frame.

const MATHJAX_SVG = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js";
// vstf takes only web addresses for images, as the Python vstf does, so equations go
// in under this address and their pictures are put in once they are drawn.
const PLACEHOLDER = location.origin + "/vstf-equation/";

// --- TeX to plain text, for inline maths ---

const SYMBOLS = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ",
  eta: "η", theta: "θ", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π",
  rho: "ρ", sigma: "σ", tau: "τ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Pi: "Π", Sigma: "Σ", Phi: "Φ",
  Psi: "Ψ", Omega: "Ω", sum: "Σ", prod: "∏", int: "∫", pm: "±", mp: "∓", times: "×",
  cdot: "·", ge: "≥", geq: "≥", le: "≤", leq: "≤", neq: "≠", ne: "≠", approx: "≈",
  equiv: "≡", propto: "∝", sim: "∼", in: "∈", notin: "∉", subset: "⊂", subseteq: "⊆",
  to: "→", rightarrow: "→", leftarrow: "←", mapsto: "↦", infty: "∞", partial: "∂",
  nabla: "∇", dots: "…", ldots: "…", cdots: "⋯", vert: "|", lvert: "|", rvert: "|",
  Vert: "‖", lVert: "‖", rVert: "‖", langle: "⟨", rangle: "⟩", star: "⋆", top: "ᵀ",
  perp: "⊥", circ: "∘", ast: "∗", prime: "′", forall: "∀", exists: "∃", emptyset: "∅",
  ",": " ", ";": " ", ":": " ", "!": "", " ": " ", quad: " ", qquad: "  ",
  "{": "{", "}": "}", "%": "%", "_": "_", "&": "&", "#": "#", "$": "$",
};
const FUNCTIONS = new Set(["cos", "sin", "tan", "arccos", "arcsin", "arctan", "log", "ln",
  "exp", "max", "min", "arg", "det", "tr", "dim", "rank"]);
const SUP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷",
  "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", n: "ⁿ", i: "ⁱ",
  k: "ᵏ", T: "ᵀ", "ᵀ": "ᵀ", "⋆": "*", "∗": "*", "′": "′", "−": "⁻" };
const SUB = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇",
  "8": "₈", "9": "₉", "+": "₊", "-": "₋", "=": "₌", "(": "₍", ")": "₎", i: "ᵢ", j: "ⱼ",
  k: "ₖ", n: "ₙ", m: "ₘ", a: "ₐ", e: "ₑ", o: "ₒ", x: "ₓ", r: "ᵣ", u: "ᵤ", v: "ᵥ" };

function texToText(tex) {
  let i = 0;
  const peek = () => tex[i];
  function group() { // after "{": up to the matching "}"
    let out = "";
    while (i < tex.length && peek() !== "}") out += atom();
    i += 1;
    return out;
  }
  function arg() { // one argument: a {group}, a command or one character
    while (peek() === " ") i += 1;
    if (peek() === "{") { i += 1; return group(); }
    return atom();
  }
  const wrap = (s) => (/^[\p{L}\p{N}.′]+$/u.test(s) ? s : "(" + s + ")");
  function script(s, table, mark) {
    const chars = [...s];
    if (chars.every((c) => table[c])) return chars.map((c) => table[c]).join("");
    return mark + (chars.length > 1 ? "(" + s + ")" : s);
  }
  function atom() {
    const c = tex[i++];
    if (c === "{") return group();
    if (c === "^") return script(arg(), SUP, "^");
    if (c === "_") return script(arg(), SUB, "_");
    if (c === " " || c === "\n") return ""; // spaces in TeX maths mean nothing
    if (c === ",") return ", ";
    if (c === "~") return " ";
    if (c === "-") return "−";
    if (c !== "\\") return c;
    let name = "";
    if (/[a-zA-Z]/.test(peek())) {
      while (/[a-zA-Z]/.test(peek() ?? "")) name += tex[i++];
      while (peek() === " ") i += 1; // as in TeX, a space after a command is no space
    } else name = tex[i++] ?? "";
    if (name === "frac" || name === "tfrac" || name === "dfrac") {
      const a = arg(), b = arg();
      return wrap(a) + "/" + wrap(b);
    }
    if (name === "sqrt") return "√" + wrap(arg());
    if (["mathrm", "mathit", "mathbf", "mathsf", "text", "textrm", "operatorname", "boldsymbol", "mathcal"].includes(name)) return arg();
    if (["left", "right", "big", "Big", "bigl", "bigr", "Bigl", "Bigr", "displaystyle"].includes(name)) return "";
    if (name === "pmod") return " (mod " + arg() + ")";
    if (name === "bmod" || name === "mod") return " mod ";
    if (name === "hat") return arg() + "\u0302";
    if (name === "bar" || name === "overline") return arg() + "\u0304";
    if (name === "tilde") return arg() + "\u0303";
    if (name === "vec") return arg() + "\u20d7";
    if (FUNCTIONS.has(name)) {
      let scripts = "";
      while (/^\s*[_^]/.test(tex.slice(i))) { while (peek() === " ") i += 1; scripts += atom(); }
      return name + scripts + (/^\s*([(]|\\[lr]?[vV]ert|$)/.test(tex.slice(i)) ? "" : " ");
    }
    return SYMBOLS[name] ?? name;
  }
  let out = "";
  while (i < tex.length) out += atom();
  // Spaces around relations and operators, as they would be printed.
  return out
    .replace(/([\p{L}\p{N}⁰-⁹ᵀ)|‖])−/gu, "$1 − ") // a minus between two terms
    .replace(/([Σ∏∫][ᵢⱼₖₙₘ₀-₉₌]*[⁰-⁹ᵏⁿ]*)(?=[^\s)])/g, "$1 ") // after a sum
    .replace(/\s*([=≤≥≠≈≡∝<>→∈×])\s*/g, " $1 ")
    .replace(/\s+/g, " ")
    .replace(/([(⟨]) /g, "$1").replace(/ ([)⟩,.])/g, "$1")
    .trim();
}

// --- Displayed equations as SVG pictures ---

async function drawEquations(texes) {
  if (!texes.length) return [];
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.setAttribute("aria-hidden", "true");
  frame.srcdoc = `<!doctype html><script>window.MathJax = { startup: { typeset: false },
    svg: { fontCache: "none" } };<\/script><script src="${MATHJAX_SVG}"><\/script>`;
  document.body.append(frame);
  try {
    const mj = await new Promise((resolve, reject) => {
      const t0 = Date.now();
      (function wait() {
        const m = frame.contentWindow?.MathJax;
        if (m?.startup?.promise && m.tex2svgPromise) m.startup.promise.then(() => resolve(m), reject);
        else if (Date.now() - t0 > 20000) reject(new Error("the equations could not be drawn"));
        else setTimeout(wait, 100);
      })();
    });
    const pictures = [];
    for (const tex of texes) {
      const svg = (await mj.tex2svgPromise(tex, { display: true })).querySelector("svg");
      // Sizes in ex: an <img> knows no font, so they are set for text of about 19px.
      for (const side of ["width", "height"]) {
        const ex = parseFloat(svg.getAttribute(side));
        if (ex) svg.setAttribute(side, (ex * 9.4).toFixed(1) + "px");
      }
      svg.removeAttribute("style");
      // Dark, always: the blog is always light, whatever the system's setting.
      svg.setAttribute("color", "#1a1a1a");
      svg.insertAdjacentHTML("afterbegin", "<style>svg{color:#1a1a1a}</style>");
      const xml = new XMLSerializer().serializeToString(svg);
      pictures.push("data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(xml))));
    }
    return pictures;
  } finally {
    frame.remove();
  }
}

// --- The post as vstf's Markdown ---

async function postToDoc() {
  const content = document.querySelector(".page__content");
  const title = document.querySelector(".page__title")?.textContent.trim() ?? document.title;
  const mj = window.MathJax;
  if (mj?.startup?.promise) await mj.startup.promise;
  const found = new Map();
  for (const item of mj?.startup?.document?.math ?? []) found.set(item.typesetRoot, item);

  const copy = content.cloneNode(true);
  const originals = [...content.querySelectorAll("mjx-container")];
  const copies = [...copy.querySelectorAll("mjx-container")];
  const displayed = [];
  const inline = [];
  originals.forEach((el, n) => {
    const item = found.get(el);
    const tex = item?.math ?? el.querySelector("mjx-assistive-mml")?.textContent ?? "";
    const display = item ? item.display : el.getAttribute("display") === "true";
    if (display) {
      const img = document.createElement("img");
      img.setAttribute("data-src", PLACEHOLDER + displayed.length); // no src: nothing to load
      img.setAttribute("alt", "");
      displayed.push(tex);
      copies[n].replaceWith(img);
    } else {
      // One made-up word in place of the maths, so the parser sees one noun and
      // never breaks a formula over two lines; it is typeset again once drawn.
      copies[n].replaceWith(document.createTextNode(mathWord(inline.length)));
      inline.push(tex);
    }
  });

  for (const el of copy.querySelectorAll(".vstf-post, pre, script, style, .giscus, .page__share"))
    el.remove();
  for (const img of copy.querySelectorAll("img")) {
    const src = img.getAttribute("src");
    if (src) img.setAttribute("src", new URL(src, location.href).href);
  }
  for (const a of copy.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (href.startsWith("#")) a.removeAttribute("href"); // a part of this post: vstf can't follow it
    else a.setAttribute("href", new URL(href, location.href).href);
  }
  const h1 = document.createElement("h1");
  h1.textContent = title;
  copy.prepend(h1);

  const { htmlToDoc } = await import("/vstf-web/page/paste.js");
  const md = htmlToDoc(copy.innerHTML, true);
  const pictures = await drawEquations(displayed).catch(() => null);
  // For the full tool, which can't be given the pictures: each equation as text.
  // For the full tool, which can't typeset: all the maths as text.
  const asText = md
    .replace(new RegExp("!\\[[^\\]]*\\]\\(" + escape(PLACEHOLDER) + "(\\d+)\\)", "g"), (_, n) => texToText(displayed[n]))
    .replace(MATH_WORD, (w) => texToText(inline[mathIndex(w)]));
  const shown = pictures ? md
    : md.replace(new RegExp("!\\[[^\\]]*\\]\\(" + escape(PLACEHOLDER) + "(\\d+)\\)", "g"), (_, n) => texToText(displayed[n]));
  return { md: shown, asText, pictures, inline, title };
}

// The made-up words: "qmath" and a number in letters (qmatha, qmathb, …).
const MATH_WORD = /\bqmath([a-z]+)\b/g;
function mathWord(n) {
  let w = "";
  do { w = String.fromCharCode(97 + (n % 26)) + w; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return "qmath" + w;
}
function mathIndex(word) {
  let n = 0;
  for (const c of word.slice(5)) n = n * 26 + (c.charCodeAt(0) - 96);
  return n - 1;
}

/** Puts the inline maths back where vstf drew its made-up words, and typesets it. */
async function putMaths(into, inline) {
  const walker = document.createTreeWalker(into, NodeFilter.SHOW_TEXT);
  const found = [];
  for (let t = walker.nextNode(); t; t = walker.nextNode()) if (/qmath[a-z]/.test(t.data)) found.push(t);
  if (!found.length) return;
  for (const t of found) t.data = t.data.replace(MATH_WORD, (w) => "\\(" + inline[mathIndex(w)] + "\\)");
  const mj = window.MathJax;
  // Only where the new maths is: typesetting all of it again would also typeset the
  // MathML that MathJax keeps hidden beside each formula, again and again.
  const where = [...new Set(found.map((t) => t.parentElement).filter(Boolean))];
  if (mj?.typesetPromise) await mj.typesetPromise(where).catch(() => {});
  else for (const t of found) t.data = t.data.replace(/\\\((.*?)\\\)/g, (_, tex) => texToText(tex));
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");

/** Puts the pictures of the equations in, where vstf has drawn their images. */
function putEquations(into, pictures) {
  for (const img of into.querySelectorAll("img")) {
    const src = img.getAttribute("src") ?? "";
    if (!src.startsWith(PLACEHOLDER)) continue;
    img.src = pictures[Number(src.slice(PLACEHOLDER.length))];
    img.alt = "";
    img.removeAttribute("title");
    img.closest("figure")?.classList.add("equation");
  }
}

// --- Laid out in place ---

const VSTF = "/vstf-web/";
const CUES = "number name connector quote aside negation";
const original = document.querySelector(".page__content");
const tabs = document.querySelectorAll(".vstf-post__tab");
const status = document.getElementById("vstf-post-status");
let prepared = null; // the post as vstf's Markdown: {md, title}
let reader = null, worker = null, asked = 0, drawn = null, ready = false;

const say = (text) => { status.textContent = text; };
const megabytes = (n) => (n / 1e6).toFixed(1);

// About how many characters fit on a line of the post's column.
function lineWidth() {
  const size = parseFloat(getComputedStyle(original).fontSize) || 18;
  const width = (reader?.clientWidth || original.clientWidth || 700);
  return Math.max(30, Math.min(72, Math.round(width / (size * 0.52))));
}

async function startWorker() {
  if (worker) return;
  const { Drawing } = await import(VSTF + "page/blocks.js");
  worker = new Worker(VSTF + "page/worker.js", { type: "module" });
  worker.onmessage = ({ data }) => {
    if (data.type === "loading") {
      say(`Downloading the grammar model, ${megabytes(data.done)} of ${megabytes(data.total)} MB. It is kept for the next visit.`);
    } else if (data.type === "ready") {
      ready = true;
      say("Laying out the post…");
    } else if (data.type === "failed") {
      say(`Could not get the grammar model: ${data.reason}.`);
    } else if (data.type === "blocks" && data.id === asked) {
      if (!drawn || drawn.id !== data.id) {
        window.MathJax?.typesetClear?.([reader]);
        drawn = { id: data.id, drawing: new Drawing(reader), width: lineWidth() };
      }
      drawn.drawing.add(data.blocks);
      if (prepared.pictures) putEquations(reader, prepared.pictures);
      putMaths(reader, prepared.inline);
      // vstf shows an image's alt text when it has no caption; the post's captions
      // are paragraphs of their own.
      for (const f of reader.querySelectorAll("figure")) {
        const c = f.querySelector("figcaption"), img = f.querySelector("img");
        if (c && img && c.textContent === img.alt) c.remove();
      }
      say(data.done < data.count ? `Laying out the post… ${data.done} of ${data.count} paragraphs` : "");
    } else if (data.type === "error" && data.id === asked) {
      say("Could not lay out the post: " + data.reason);
    }
  };
  worker.postMessage({ type: "load" });
}

function read() {
  worker.postMessage({ type: "read", id: ++asked, text: prepared.md, width: lineWidth(), mode: "article" });
}

async function show(mode) {
  for (const t of tabs) t.setAttribute("aria-pressed", String(t.dataset.mode === mode));
  if (mode === "original") {
    original.hidden = false;
    if (reader) reader.hidden = true;
    say("");
    return;
  }
  if (!reader) {
    reader = document.createElement("div");
    reader.className = "vstf-reader";
    reader.dataset.cues = CUES;
    original.before(reader);
  }
  reader.hidden = false;
  original.hidden = true;
  if (drawn) return;
  try {
    say(ready ? "Laying out the post…" : "Getting the post ready…");
    prepared ??= await postToDoc();
    await startWorker();
    read();
  } catch (e) {
    say("Could not lay out the post: " + e.message);
  }
}

for (const t of tabs) t.addEventListener("click", () => show(t.dataset.mode));

// A much wider or narrower column: lay it out again, to fit.
let resizing;
window.addEventListener("resize", () => {
  clearTimeout(resizing);
  resizing = setTimeout(() => {
    if (drawn && reader && !reader.hidden && Math.abs(lineWidth() - drawn.width) >= 4) read();
  }, 300);
});

document.getElementById("vstf-post-open")?.addEventListener("click", async (e) => {
  e.preventDefault();
  try {
    prepared ??= await postToDoc();
    localStorage.setItem("vstf.handoff",
      JSON.stringify({ text: prepared.asText, title: prepared.title, back: location.href, at: Date.now() }));
    location.href = VSTF;
  } catch (err) {
    say("Could not open it in vstf: " + err.message);
  }
});

// The (i) note closes on a click elsewhere, or on Escape.
const info = document.querySelector(".vstf-post__info");
document.addEventListener("click", (e) => { if (info?.open && !info.contains(e.target)) info.open = false; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && info?.open) { info.open = false; info.querySelector("summary").focus(); } });

export { texToText };
