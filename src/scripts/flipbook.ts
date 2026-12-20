// Flipbook behaviour shared by every book (see layouts/Book.astro).
import { PageFlip } from "page-flip";

const root = document.documentElement;
const mode = root.dataset.mode;
const params = new URLSearchParams(location.search);
const pages = Array.from(document.querySelectorAll<HTMLElement>(".page"));
const total = pages.length;
const hashPage = () => {
  const m = location.hash.match(/page-(\d+)/);
  return m ? Math.min(total, Math.max(1, Number(m[1]))) : 1;
};
const setHash = (n: number) => history.replaceState(null, "", `${location.search}#page-${n}`);

// Save as PDF: print the stacked pages, one per A4 landscape sheet.
document.querySelectorAll("[data-print]").forEach((b) =>
  b.addEventListener("click", () => {
    if (mode === "pdf") window.print();
    else location.href = `?view=pdf&print=1${location.hash}`;
  }),
);

// Page-turn sound: a short burst of filtered noise, made in the browser (no audio file).
let soundOn = localStorage.getItem("pi-sound") !== "off";
let ctx: AudioContext | null = null;
const rustle = () => {
  if (!soundOn) return;
  ctx ??= new AudioContext();
  const len = Math.floor(ctx.sampleRate * 0.45);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    const t = i / len;
    d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.6)), 2) * (1 - t) * 0.6;
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass"; band.frequency.value = 2400; band.Q.value = 0.6;
  const gain = ctx.createGain();
  gain.gain.value = 0.5;
  src.connect(band).connect(gain).connect(ctx.destination);
  src.start();
};

// Sound needs a user gesture before it may play: wake it on the first click.
const wake = () => { ctx ??= new AudioContext(); ctx.resume(); };
addEventListener("pointerdown", wake, { once: true });

if (mode === "flip") {
  const book = document.getElementById("book")!;
  const wrap = document.getElementById("book-wrap")!;
  const prev = document.getElementById("prev") as HTMLButtonElement;
  const next = document.getElementById("next") as HTMLButtonElement;
  const bar = document.getElementById("progress")!;
  const thumb = document.getElementById("progress-thumb")!;
  const pf = new PageFlip(book, {
    width: Number(book.dataset.w), height: Number(book.dataset.h), size: "stretch" as any,
    minWidth: 200, maxWidth: 4000, minHeight: 141, maxHeight: 2830,
    showCover: true, usePortrait: false, autoSize: true, swipeDistance: 24,
    maxShadowOpacity: 0.5, flippingTime: 900, drawShadow: true,
    mobileScrollSupport: false, showPageCorners: true, clickEventForward: true,
    startPage: hashPage() - 1,
  } as any);
  pf.loadFromHTML(pages);

  const spreads = Math.ceil((total - 2) / 2) + 2; // cover, inner spreads, back cover
  const show = (i: number) => {
    const last = total - 1;
    const left = i === 0 || i >= last ? i : i % 2 === 1 ? i : i - 1;
    const at = left === 0 ? "cover" : left >= last ? "back" : "open";
    wrap.dataset.at = at;
    setHash(left + 1);
    prev.hidden = at === "cover";
    next.hidden = at === "back";
    const s = left === 0 ? 0 : left >= last ? spreads - 1 : (left + 1) / 2;
    thumb.style.width = `${100 / spreads}%`;
    thumb.style.left = `${(s * 100) / spreads}%`;
    bar.setAttribute("aria-valuenow", String(left + 1));
  };
  pf.on("flip", (e) => { show(Number(e.data)); rustle(); });
  // Hide the centre crease while a page is moving over it.
  pf.on("changeState", (e) => wrap.classList.toggle("turning", e.data !== "read"));
  show(pf.getCurrentPageIndex());
  book.classList.add("ready");

  prev.addEventListener("click", () => pf.flipPrev());
  next.addEventListener("click", () => pf.flipNext());
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") pf.flipNext();
    if (e.key === "ArrowLeft" || e.key === "PageUp") pf.flipPrev();
  });
  bar.addEventListener("click", (e) => {
    const r = bar.getBoundingClientRect();
    const s = Math.min(spreads - 1, Math.floor(((e.clientX - r.left) / r.width) * spreads));
    pf.flip(s === 0 ? 0 : s === spreads - 1 ? total - 1 : s * 2 - 1);
  });

  // Tools
  const zoomBtn = document.getElementById("t-zoom")!;
  zoomBtn.addEventListener("click", () => {
    const on = root.classList.toggle("zoomed");
    zoomBtn.setAttribute("aria-pressed", String(on));
    zoomBtn.dataset.tip = on ? "Zoom out" : "Zoom in";
    requestAnimationFrame(() => { pf.update(); show(pf.getCurrentPageIndex()); });
  });
  document.getElementById("t-full")!.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else root.requestFullscreen?.();
  });
  const fullBtn = document.getElementById("t-full")!;
  document.addEventListener("fullscreenchange", () => { fullBtn.dataset.tip = document.fullscreenElement ? "Exit full screen" : "Full screen"; });
  const soundBtn = document.getElementById("t-sound")!;
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  soundBtn.dataset.tip = soundOn ? "Page sound: on" : "Page sound: off";
  soundBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    localStorage.setItem("pi-sound", soundOn ? "on" : "off");
    soundBtn.setAttribute("aria-pressed", String(soundOn));
    soundBtn.dataset.tip = soundOn ? "Page sound: on" : "Page sound: off";
  });
  // Re-lay the pages whenever the book area changes size, not only on window resize (zoom,
  // full screen, late styles). Otherwise page-flip keeps its old page size and the centre
  // crease no longer lines up with the seam.
  let lastW = wrap.clientWidth;
  new ResizeObserver(() => {
    if (wrap.clientWidth === lastW) return;
    lastW = wrap.clientWidth;
    requestAnimationFrame(() => pf.update());
  }).observe(wrap);

  // Magnifier. The lens holds a copy of the page under the pointer, laid out at ZOOM times
  // the page width. Every size on a page is relative to its width, so the copy re-flows
  // sharp at the larger size; it is not an enlarged picture.
  if (!matchMedia("(pointer: coarse)").matches) {
    const ZOOM = 2;
    const lens = document.getElementById("loupe")!;
    const lensIn = document.getElementById("loupe-in")!;
    const lensBtn = document.getElementById("t-lens")!;
    const TEXT = "h1, h2, h3, p, li, cite, a, .xv, .kg, .status, .chip, .btn, .stat-label";
    const NOT = "img, .tools, .corner, .progress";
    const copies = new Map<HTMLElement, HTMLElement>();
    let lensOn = localStorage.getItem("pi-lens") !== "off";
    let down = false;
    let current: HTMLElement | null = null;
    let frame = 0;
    const copyOf = (page: HTMLElement) => {
      let c = copies.get(page);
      if (!c) {
        c = page.cloneNode(true) as HTMLElement;
        c.removeAttribute("style");
        c.removeAttribute("id");
        c.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
        c.querySelectorAll("[aria-labelledby]").forEach((n) => n.removeAttribute("aria-labelledby"));
        c.querySelectorAll("img").forEach((n) => n.setAttribute("loading", "eager"));
        [...c.classList].forEach((k) => k.startsWith("stf__") && c.classList.remove(k));
        c.classList.add("loupe-page");
        copies.set(page, c);
      }
      return c;
    };
    const hide = () => { lens.classList.remove("on"); };
    const place = (x: number, y: number) => {
      if (!lensOn || down || root.classList.contains("zoomed") || wrap.classList.contains("turning")) return hide();
      const hit = document.elementsFromPoint(x, y);
      const el = hit.find((n) => n.closest(".page") && !n.closest(".loupe")) as HTMLElement | undefined;
      const page = el?.closest<HTMLElement>(".page");
      if (!el || !page || el.closest(NOT) || !el.closest(TEXT)) return hide();
      const r = page.getBoundingClientRect();
      const c = copyOf(page);
      if (current !== c) { lensIn.replaceChildren(c); current = c; }
      const R = lens.offsetWidth / 2;
      c.style.width = `${r.width * ZOOM}px`;
      c.style.height = `${r.height * ZOOM}px`;
      c.style.transform = `translate(${R - (x - r.left) * ZOOM}px, ${R - (y - r.top) * ZOOM}px)`;
      lens.style.transform = `translate(${x - R}px, ${y - R}px)`;
      lens.classList.add("on");
    };
    book.addEventListener("mousemove", (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => place(e.clientX, e.clientY));
    });
    book.addEventListener("mouseleave", hide);
    book.addEventListener("mousedown", () => { down = true; hide(); });
    addEventListener("mouseup", () => { down = false; });
    addEventListener("wheel", hide, { passive: true });
    pf.on("changeState", (e) => { if (e.data !== "read") hide(); });
    addEventListener("resize", hide);
    lensBtn.setAttribute("aria-pressed", String(lensOn));
    lensBtn.dataset.tip = lensOn ? "Magnifier" : "Magnifier (off)";
    lensBtn.addEventListener("click", () => {
      lensOn = !lensOn;
      localStorage.setItem("pi-lens", lensOn ? "on" : "off");
      lensBtn.setAttribute("aria-pressed", String(lensOn));
      lensBtn.dataset.tip = lensOn ? "Magnifier" : "Magnifier (off)";
      if (!lensOn) hide();
    });
  } else {
    document.getElementById("t-lens")!.remove();
  }
} else if (mode === "pdf") {
  const label = document.getElementById("pdf-n")!;
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (en.isIntersecting) {
          const n = pages.indexOf(en.target as HTMLElement) + 1;
          label.textContent = String(n);
          setHash(n);
        }
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  pages.forEach((p) => io.observe(p));
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  if (params.get("print")) window.addEventListener("load", () => setTimeout(() => window.print(), 300));
}

// Switch view when the window crosses the breakpoint, unless the reader chose one.
if (!params.get("view")) {
  const mq = matchMedia("(min-width: 900px) and (min-height: 560px)");
  mq.addEventListener("change", () => location.reload());
}
