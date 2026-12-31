"use client";

import {useEffect, useRef} from "react";

export default function SpotlightGrid({children}: {children: React.ReactNode}) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = grid.current!;
    const query = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let latest: PointerEvent;
    function move(event: PointerEvent) {
      latest = event;
      frame ||= requestAnimationFrame(paint);
    }
    function paint() {
      frame = 0;
      const event = latest;
      const card = (event.target as Element).closest("article");
      if (!card || event.pointerType === "touch") return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--x", (event.clientX - bounds.left) + "px");
      card.style.setProperty("--y", (event.clientY - bounds.top) + "px");
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      element.removeEventListener("pointermove", move);
      if (query.matches) element.addEventListener("pointermove", move);
    }
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
      frame = 0;
      element.removeEventListener("pointermove", move);
    };
  }, []);
  return <div ref={grid} className="projects">{children}</div>;
}
