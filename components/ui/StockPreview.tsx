"use client";
import {useEffect, useRef, useState} from "react";
import {pharmacy} from "@/content/portfolio";

export default function StockPreview() {
  const table = useRef<HTMLTableElement>(null);
  const [phase, setPhase] = useState<"final" | "before" | "changed">("final");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false, timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!armed) {
        if (entry.isIntersecting) return observer.disconnect();
        armed = true;
        setPhase("before");
      } else if (entry.intersectionRatio >= .8) {
        observer.disconnect();
        timer = window.setTimeout(() => setPhase("changed"), 1200);
      }
    }, {threshold: [0, .8]});
    observer.observe(table.current!);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);
  return <table ref={table}>
    <caption>Illustrative preview · sample data</caption>
    <thead><tr><th>Item</th><th>Qty</th><th>Status</th></tr></thead>
    <tbody>{pharmacy.rows.map(([name, qty, status], i) => {
      const before = i === 1 && phase === "before";
      return <tr key={name} className={i === 1 && phase !== "final" ? phase : undefined}>
        <th scope="row">{name}</th><td>{before ? 8 : qty}</td><td>{before ? "In stock" : status}</td>
      </tr>;
    })}</tbody>
  </table>;
}
