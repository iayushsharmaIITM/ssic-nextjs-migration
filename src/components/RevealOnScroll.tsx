"use client";

import { useEffect } from "react";

export default function RevealOnScroll() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 },
    );

    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => observer.observe(el));

    const counterObserver = new IntersectionObserver(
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
              const suffix = el.dataset.suffix ?? "+";
              el.textContent = count.toLocaleString() + suffix;
              if (count >= target) {
                el.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
              }
            }, 30);
          }
        });
      },
      { threshold: 0.5 },
    );

    document
      .querySelectorAll<HTMLElement>(".stat-num[data-target]")
      .forEach((el) => counterObserver.observe(el));

    return () => {
      observer.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  return null;
}
