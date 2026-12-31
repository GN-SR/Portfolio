"use client";

import { useRef } from "react";

export default function MobileNav({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close(focus = true) {
    const details = menu.current;
    if (!details?.open || details.dataset.closing) return;
    if (focus) details.querySelector("summary")?.focus({preventScroll:true});
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { details.open = false; return; }
    details.dataset.closing = "true";
    const animation = details.querySelector("nav")!.animate(
      [{opacity:1, transform:"none"}, {opacity:0, transform:"translateY(-10px)"}],
      {duration:180, easing:"ease-in", fill:"forwards"});
    const done = () => { details.open = false; delete details.dataset.closing; animation.cancel(); };
    animation.finished.then(done, done);
  }

  return <details ref={menu}
    onKeyDown={event => { if (event.key === "Escape") close(); }}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        close(false);
      }
    }}
    onClick={event => {
      const target = event.target as Element;
      if (target.closest("summary") && menu.current?.open) { event.preventDefault(); close(); }
      else if (target.closest("a")) close();
    }}>
    <summary>
      <span className="expand">Menu</span><span className="collapse-label">Close</span>
      <span className="sr-only"> navigation</span><i aria-hidden="true" />
    </summary>
    {children}
  </details>;
}
