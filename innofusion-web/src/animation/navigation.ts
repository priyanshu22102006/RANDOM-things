import { ScrollTrigger } from "gsap/ScrollTrigger";

// Cache section positions at refresh time. Updating the active link should
// never measure layout while the user is scrolling.
export function mountNavigation() {
  const anchors = [...document.querySelectorAll<HTMLAnchorElement>("nav a")];
  const sections = [
    "home",
    "hall",
    "tracks",
    "timeline",
    "prizes",
    "grounds",
    "faq",
    "team",
    "sponsors",
  ];
  const targets = sections.map((id) => document.getElementById(id)!);
  const label: Record<string, string> = { hall: "about", grounds: "venue" };
  let current = "";
  let positions: number[] = [];
  let end = Infinity;
  const update = () => {
    const pos = window.scrollY + innerHeight * 0.32;
    let index = 0;
    for (let i = 1; i < positions.length; i++)
      if (pos >= positions[i]) index = i;
    let id = sections[index];
    if (index >= 7 || scrollY >= end - 1) {
      id = location.hash === "#sponsors" ? "sponsors" : "team";
    }
    const key = "#" + (label[id] ?? id);
    if (current === key) return;
    current = key;
    anchors.forEach((a) => {
      if (a.hash === key) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  };
  const measure = () => {
    end = document.documentElement.scrollHeight - innerHeight;
    positions = targets.map(
      (el) => el.getBoundingClientRect().top + window.scrollY,
    );
  };
  const refresh = () => {
    measure();
    update();
  };
  ScrollTrigger.addEventListener("refresh", refresh);
  measure();

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("hashchange", update);
  update();
  const menu = document.querySelector<HTMLDialogElement>("#menu")!;
  const desktop = matchMedia("(min-width:1101px)");
  const dismiss = () => {
    if (desktop.matches) menu.close();
  };
  desktop.addEventListener("change", dismiss);
  const observer = new ResizeObserver(refresh);
  observer.observe(document.body);
  return () => {
    observer.disconnect();
    ScrollTrigger.removeEventListener("refresh", refresh);
    window.removeEventListener("scroll", update);
    window.removeEventListener("hashchange", update);
    desktop.removeEventListener("change", dismiss);
    anchors.forEach((a) => a.removeAttribute("aria-current"));
  };
}
