/* Shows a footnote's text in a small box: on hover or keyboard focus, or on tap.
   Without this script the numbers still link down to the notes. */
(function () {
  var REF = 'a.footnote[href^="#fn"]';
  var box = null, current = null, hideTimer = 0, lastPointer = "mouse";

  function refFrom(target) {
    return target && target.closest ? target.closest(REF) : null;
  }

  function hide() {
    clearTimeout(hideTimer);
    if (box) box.hidden = true;
    if (current) current.removeAttribute("aria-describedby");
    current = null;
  }

  /* After a tap, browsers also send mouse and focus events; the box should stay until the next tap. */
  function hideSoon() {
    clearTimeout(hideTimer);
    if (lastPointer === "touch") return;
    hideTimer = setTimeout(hide, 200);
  }

  function place(ref) {
    var gap = 8, edge = 12;
    var r = ref.getBoundingClientRect();
    var width = document.documentElement.clientWidth;
    var left = r.left + r.width / 2 - box.offsetWidth / 2;
    left = Math.max(edge, Math.min(left, width - box.offsetWidth - edge));
    var top = r.top - box.offsetHeight - gap;
    if (top < edge) top = r.bottom + gap;
    box.style.left = left + window.pageXOffset + "px";
    box.style.top = top + window.pageYOffset + "px";
  }

  function show(ref) {
    clearTimeout(hideTimer);
    if (ref === current) return;
    var note = document.getElementById(decodeURIComponent(ref.getAttribute("href").slice(1)));
    if (!note) return;
    if (!box) {
      box = document.createElement("div");
      box.className = "footnote-preview";
      box.id = "footnote-preview";
      box.setAttribute("role", "tooltip");
      box.addEventListener("mouseenter", function () { clearTimeout(hideTimer); });
      box.addEventListener("mouseleave", hideSoon);
      document.body.appendChild(box);
    }
    hide();
    var copy = note.cloneNode(true);
    copy.querySelectorAll(".reversefootnote").forEach(function (a) { a.remove(); });
    box.replaceChildren.apply(box, Array.from(copy.childNodes));
    box.hidden = false;
    current = ref;
    ref.setAttribute("aria-describedby", box.id);
    place(ref);
  }

  document.addEventListener("pointerdown", function (e) {
    lastPointer = e.pointerType || "mouse";
    if (current && !refFrom(e.target) && !box.contains(e.target)) hide();
  });
  document.addEventListener("mouseover", function (e) {
    var ref = refFrom(e.target);
    if (ref && lastPointer !== "touch") show(ref);
  });
  document.addEventListener("mouseout", function (e) {
    var ref = refFrom(e.target);
    if (ref && !ref.contains(e.relatedTarget)) hideSoon();
  });
  document.addEventListener("focusin", function (e) {
    var ref = refFrom(e.target);
    if (ref && lastPointer !== "touch" && ref.matches(":focus-visible")) show(ref);
  });
  document.addEventListener("focusout", function (e) {
    if (refFrom(e.target)) hideSoon();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hide();
    lastPointer = "mouse";
  });
  /* On a touch screen, a tap opens or closes the box instead of jumping to the note. */
  document.addEventListener("click", function (e) {
    var ref = refFrom(e.target);
    if (!ref) return;
    if (lastPointer !== "touch") { hide(); return; }
    e.preventDefault();
    e.stopPropagation();
    if (ref === current) hide(); else show(ref);
  }, true);
  /* Phones also fire "resize" when their toolbars slide away, so only a change of width counts. */
  var lastWidth = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; hide(); }
  });
})();
