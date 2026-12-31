"use client";
import {useEffect} from "react";

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = [...document.querySelectorAll<HTMLElement>("#about,#experience,#work,#contact")];
    const contact = document.querySelector<HTMLElement>("#contact")!;
    const links = document.querySelectorAll("header nav a[href^='#']");
    const lines = [...document.querySelectorAll<HTMLElement>(".company ol")];
    const drawn = lines.map(() => 0);
    let frame = 0;
    function update() {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0));
      let active = "";
      for (const section of sections) if (section.getBoundingClientRect().top <= innerHeight * .35) active = section.id;
      // The final section may never reach the upper part of a tall viewport.
      const bounds = contact.getBoundingClientRect();
      if (max - scrollY < 4 || (bounds.top < innerHeight * .7 && bounds.bottom <= innerHeight)) {
        active = "contact";
      }
      links.forEach(link => {
        if (link.getAttribute("href") === "#" + active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      lines.forEach((line, i) => {
        const box = line.getBoundingClientRect();
        drawn[i] = still.matches ? 1 : Math.max(drawn[i], Math.min(1, (innerHeight * .75 - box.top) / box.height));
        line.style.setProperty("--draw", String(drawn[i]));
      });
    }
    const queue = () => { frame ||= requestAnimationFrame(update); };
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    update();
    addEventListener("scroll", queue, {passive: true});
    addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      still.removeEventListener("change", queue);
    };
  }, []);
  return null;
}
