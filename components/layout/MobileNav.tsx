"use client";

import { useRef } from "react";

export default function MobileNav({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (!menu.current?.open) return;
    menu.current.open = false;
    menu.current.querySelector("summary")?.focus({preventScroll:true});
  }

  return <details ref={menu}
    onKeyDown={event => { if (event.key === "Escape") close(); }}
    onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
        event.currentTarget.open = false;
      }
    }}
    onClick={event => { if ((event.target as Element).closest("a")) close(); }}>
    <summary>
      <span className="expand">Menu</span><span className="collapse-label">Close</span>
      <span className="sr-only"> navigation</span><i aria-hidden="true" />
    </summary>
    {children}
  </details>;
}
