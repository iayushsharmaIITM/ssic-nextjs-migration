"use client";

import { useEffect } from "react";

export default function AboutCounters() {
  useEffect(() => {
    const yearsEl = document.getElementById("yearsExcellence");
    if (yearsEl) {
      const founded = 2006;
      const years = new Date().getFullYear() - founded;
      yearsEl.dataset.target = String(years);
    }

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("revealed");
        });
      },
      { threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const counter = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting && !el.dataset.done) {
            el.dataset.done = "true";
            const target = parseInt(el.dataset.target || "0");
            let count = 0;
            const step = Math.max(1, Math.ceil(target / 60));
            const timer = setInterval(() => {
              count = Math.min(count + step, target);
              const suffix = el.dataset.suffix ?? "";
              el.textContent = count.toLocaleString() + suffix;
              if (count >= target) {
                el.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
              }
            }, 30);
          }
        });
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll<HTMLElement>(".stat-num").forEach((el) => counter.observe(el));

    return () => {
      reveal.disconnect();
      counter.disconnect();
    };
  }, []);

  return null;
}
