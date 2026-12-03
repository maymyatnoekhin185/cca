/* Carpet Court micro site prototype: routing, mobile menu, reviews carousel, booking placeholder. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const mobile = window.matchMedia("(max-width: 1023px)");

  /* ---------- Routing (#/, #/about, #/areas, #/work) ---------- */
  const PAGES = { "": "home", about: "about", areas: "areas", work: "work" };
  const TITLES = { home: "Home", about: "About us", areas: "Areas we service", work: "Our work" };
  function route() {
    const key = (location.hash.replace(/^#\/?/, "").split("?")[0] || "");
    const page = PAGES[key] || "home";
    const view = page === "home" ? "home" : "soon";
    $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
    $$("[data-nav]").forEach(a => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${TITLES[page]}: Carpet Court Nelson Bay`;
    closeMenu(false);
    if (route.ran) { window.scrollTo(0, 0); $("#app").focus({ preventScroll: true }); }
    route.ran = true;
    updateCarousel();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Mobile menu ---------- */
  const hdr = $("#ms-hdr"), menu = $("#ms-menu"), menuBtn = $("#ms-menu-btn"), scrim = $("#ms-scrim");
  function openMenu() {
    menu.hidden = false; scrim.hidden = false; hdr.classList.add("is-open");
    menuBtn.setAttribute("aria-expanded", "true"); menuBtn.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }
  function closeMenu(focusBtn) {
    if (menu.hidden) return;
    menu.hidden = true; scrim.hidden = true; hdr.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    if (focusBtn) menuBtn.focus();
  }
  menuBtn.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu(true)));
  scrim.addEventListener("click", () => closeMenu(true));
  mobile.addEventListener("change", e => { if (!e.matches) closeMenu(false); });

  /* ---------- Booking placeholder ---------- */
  const modal = $("#book-modal");
  let lastFocus = null;
  function openBook() {
    closeMenu(false);
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal__close", modal).focus();
  }
  function closeBook() {
    modal.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", e => { if (e.target === modal) closeBook(); });
  modal.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = $$("button, a[href]", modal); const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-action]");
    if (!t) return;
    if (t.dataset.action === "book") { e.preventDefault(); openBook(); }
    if (t.dataset.action === "close-book") closeBook();
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeBook(); else closeMenu(true);
  });

  /* ---------- Reviews carousel (arrows + dots; swipe on touch) ---------- */
  const track = $("#reviews"), dots = $("#reviews-dots");
  const btns = $$("[data-carousel-btns='reviews'] .round-btn");
  function pages() {
    const card = track.firstElementChild; if (!card) return 1;
    const step = card.getBoundingClientRect().width + 24;
    const visible = Math.max(1, Math.round((track.clientWidth + 24) / step));
    return Math.max(1, track.children.length - visible + 1);
  }
  function updateCarousel() {
    if (!track || !track.offsetParent) return;
    const max = track.scrollWidth - track.clientWidth;
    btns[0].disabled = track.scrollLeft <= 2;
    btns[1].disabled = track.scrollLeft >= max - 2;
    const n = pages();
    if (dots.children.length !== n) dots.innerHTML = "<span></span>".repeat(n);
    const i = max > 0 ? Math.round((track.scrollLeft / max) * (n - 1)) : 0;
    Array.from(dots.children).forEach((d, k) => d.classList.toggle("on", k === i));
    dots.style.visibility = n > 1 ? "visible" : "hidden";
  }
  btns.forEach(b => b.addEventListener("click", () => {
    const card = track.children[1] || track.firstElementChild;
    track.scrollBy({ left: Number(b.dataset.dir) * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  }));
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(updateCarousel); }, { passive: true });
  window.addEventListener("resize", updateCarousel);

  route();
})();
