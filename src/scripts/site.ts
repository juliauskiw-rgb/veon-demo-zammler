// Page behaviour: compact header, mobile menu, bottom call bar, service switcher (tabs) and hero route links.
// Without JS every panel stays visible and every link still works as a plain anchor.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Header: compact state after the first screen line */
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const onScroll = () => header.classList.toggle("is-compact", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Mobile menu */
const menuBtn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (menuBtn && menu) {
  const setOpen = (open: boolean) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
  };
  menuBtn.addEventListener("click", () => setOpen(menuBtn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); menuBtn.focus(); }
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", () => setOpen(false));
}

/* Bottom call bar hides while the contact block is on screen */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const contact = document.getElementById("contact");
if (bar && contact && "IntersectionObserver" in window) {
  new IntersectionObserver((entries) => {
    for (const e of entries) bar.classList.toggle("is-hidden", e.isIntersecting);
  }, { threshold: 0.15 }).observe(contact);
}

/* Service switcher: real tabs with keyboard support and a marker that travels along the route line */
const tabsRoot = document.querySelector<HTMLElement>("[data-tabs]");
if (tabsRoot) {
  const track = tabsRoot.querySelector<HTMLElement>('[role="tablist"]')!;
  const tabs = Array.from(tabsRoot.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")!)!);
  const marker = tabsRoot.querySelector<HTMLElement>("[data-marker]");
  tabsRoot.classList.add("is-ready");

  const placeMarker = (tab: HTMLButtonElement) => {
    if (!marker) return;
    // The marker lives inside the scrolling track, so its offset is measured in track content coordinates.
    const target = tab.querySelector<SVGElement>(".switch__hex") ?? tab;
    const r = target.getBoundingClientRect();
    const tr = track.getBoundingClientRect();
    const left = r.left - tr.left + track.scrollLeft + r.width / 2;
    marker.style.transform = `translateX(${left}px) translateX(-50%)`;
  };

  const select = (index: number, focus = false) => {
    tabs.forEach((t, i) => {
      const on = i === index;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[i];
      if (on) {
        p.hidden = false;
        if (!reduce) {
          p.classList.add("is-entering");
          requestAnimationFrame(() => requestAnimationFrame(() => p.classList.remove("is-entering")));
        }
      } else {
        p.hidden = true;
      }
    });
    const tab = tabs[index];
    placeMarker(tab);
    const tl = tab.offsetLeft; // track is position: relative, so it is the offsetParent
    if (tl < track.scrollLeft || tl + tab.offsetWidth > track.scrollLeft + track.clientWidth) {
      track.scrollTo({ left: Math.max(0, tl - 20), behavior: reduce ? "auto" : "smooth" });
    }
    if (focus) tab.focus();
  };

  const initial = Math.max(0, panels.findIndex((p) => `#${p.id}` === location.hash));
  select(initial);

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const last = tabs.length - 1;
      let next = -1;
      if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
      else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = last;
      if (next >= 0) { e.preventDefault(); select(next, true); }
    });
  });

  window.addEventListener("resize", () => {
    const active = tabs.find((t) => t.getAttribute("aria-selected") === "true");
    if (active) placeMarker(active);
  });
  document.fonts?.ready.then(() => {
    const active = tabs.find((t) => t.getAttribute("aria-selected") === "true");
    if (active) placeMarker(active);
  });

  /* Hero route nodes open their task in the switcher */
  document.querySelectorAll<HTMLAnchorElement>("[data-tab-target]").forEach((a) => {
    a.addEventListener("click", (e) => {
      const idx = panels.findIndex((p) => p.id === a.dataset.tabTarget);
      if (idx < 0) return;
      e.preventDefault();
      select(idx);
      document.getElementById("services")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${a.dataset.tabTarget}`);
      tabs[idx].focus({ preventScroll: true });
    });
  });
}
