/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";

export default function HomeLightbox() {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState("");
  const [caption, setCaption] = useState("");

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const item = (e.target as HTMLElement).closest(".gallery-item");
      if (!item) return;
      const img = item.querySelector("img");
      const cap = item.closest(".gallery-item-container")?.querySelector(".gallery-caption");
      if (!img) return;
      setSrc(img.getAttribute("src") || "");
      setCaption(cap?.textContent || img.getAttribute("alt") || "");
      setOpen(true);
    }
    document.querySelectorAll<HTMLElement>(".gallery-item").forEach((el) => {
      el.style.cursor = "pointer";
    });
    document.addEventListener("click", onClick);

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  if (!open) return null;
  return (
    <div
      style={{
        display: "flex",
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.92)",
        zIndex: 9999,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <button
        onClick={() => setOpen(false)}
        style={{
          position: "absolute",
          top: 18,
          right: 22,
          background: "none",
          border: "none",
          color: "#fff",
          fontSize: 32,
          cursor: "pointer",
          lineHeight: 1,
        }}
      >
        ✕
      </button>
      <img
        src={src}
        alt={caption}
        style={{
          maxWidth: "90vw",
          maxHeight: "85vh",
          borderRadius: 8,
          boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
          objectFit: "contain",
        }}
      />
      <p style={{ color: "#ccc", marginTop: 12, fontSize: 14, letterSpacing: 0.5 }}>{caption}</p>
    </div>
  );
}
