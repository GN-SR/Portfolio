"use client";

import {useEffect} from "react";

export default function Motion() {
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const progress = document.querySelector<HTMLElement>(".scroll-progress")!;
    const nativeProgress = CSS.supports("animation-timeline: scroll(root block)");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#about,#experience,#work,#contact"));
    const links = document.querySelectorAll("header nav a[href^='#']");
    const lines = Array.from(document.querySelectorAll<HTMLElement>(".company ol"), element =>
      ({element, start:0, height:1, drawn:-1}));
    let thresholds: number[] = [];
    let max = 0;
    let active: string | undefined;
    let frame = 0;
    let dirty = true;

    // Measure only after geometry changes, before any attribute or style writes.
    function measure(y: number) {
      const height = innerHeight;
      max = Math.max(0, document.documentElement.scrollHeight - height);
      thresholds = sections.map(section => {
        const box = section.getBoundingClientRect();
        const start = box.top + y - height * .35;
        if (section.id !== "contact") return start;
        const visible = Math.max(box.top + y - height * .7, box.bottom + y - height);
        return Math.min(start, visible, max - 3);
      });
      for (const line of lines) {
        const box = line.element.getBoundingClientRect();
        line.start = box.top + y - height * .75;
        line.height = Math.max(1, box.height);
      }
      dirty = false;
    }

    function update() {
      frame = 0;
      const y = scrollY;
      if (dirty) measure(y);
      if (!nativeProgress) {
        const ratio = max ? Math.max(0, Math.min(1, y / max)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
      let next = "";
      thresholds.forEach((start,i) => { if (start <= y) next = sections[i].id; });
      if (next !== active) {
        active = next;
        links.forEach(link => {
          if (link.getAttribute("href") === "#" + next) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
      for (const line of lines) {
        if (line.drawn === 1) continue;
        const fraction = still.matches ? 1 : Math.max(0, Math.min(1, (y - line.start) / line.height));
        if (fraction <= line.drawn) continue;
        line.drawn = fraction;
        line.element.style.setProperty("--draw", String(fraction));
      }
    }

    const queue = () => { frame ||= requestAnimationFrame(update); };
    const invalidate = () => { dirty = true; queue(); };
    const resize = new ResizeObserver(invalidate);
    resize.observe(document.body);
    sections.forEach(section => resize.observe(section));
    addEventListener("scroll", queue, {passive:true});
    addEventListener("resize", invalidate);
    still.addEventListener("change", queue);
    queue();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", invalidate);
      still.removeEventListener("change", queue);
    };
  }, []);
  return null;
}
