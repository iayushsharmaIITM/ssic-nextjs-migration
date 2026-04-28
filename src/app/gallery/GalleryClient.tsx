/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import "./gallery.css";

interface ImageItem {
  public_id: string;
  format: string;
  caption: string;
  category: string;
  badge: string;
  url: string;
}

export default function GalleryClient({
  initialImages,
  tags,
}: {
  initialImages: ImageItem[];
  tags: { key: string; label: string; badge: string }[];
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);

  const filteredImages = initialImages.filter((img) => {
    const matchCat = activeFilter === "all" || img.category === activeFilter;
    const matchSearch =
      !searchQuery ||
      img.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const openLightbox = (idx: number) => {
    setLbIndex(idx);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "ArrowRight") setLbIndex((prev) => (prev + 1) % filteredImages.length);
      if (e.key === "ArrowLeft") setLbIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
      if (e.key === "Escape") {
        setLightboxOpen(false);
        document.body.style.overflow = "";
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, filteredImages.length]);

  return (
    <>
      <section className="gallery-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <Link href="/" className="back-btn">
            <i className="fas fa-arrow-left"></i> Back to Home
          </Link>
          <div className="gallery-hero-tag">📸 Campus Life</div>
          <h1>
            Our <span>Campus Gallery</span>
          </h1>
          <p>Explore our vibrant campus, modern facilities, memorable events, and student achievements.</p>
        </div>
      </section>

      <div className="filter-wrap">
        <div className="filter-inner">
          <span className="filter-label-txt">Filter:</span>
          <button
            className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            ✦ All
          </button>
          {tags.map((tag) => (
            <button
              key={tag.key}
              className={`filter-btn ${activeFilter === tag.key ? "active" : ""}`}
              onClick={() => setActiveFilter(tag.key)}
            >
              {tag.label}
            </button>
          ))}
          <div className="gallery-search">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search photos…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <main className="gallery-main">
        <div className="gallery-count">
          <span>{filteredImages.length}</span> photos
        </div>

        {initialImages.length === 0 ? (
          <div className="gallery-empty" style={{ display: "block" }}>
            <i className="fas fa-exclamation-circle"></i>
            <p>Could not load gallery. Check your cloud name and enable resource listing in Cloudinary settings.</p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="gallery-empty" style={{ display: "block" }}>
            <i className="fas fa-image"></i>
            <p>No photos match your filter.</p>
          </div>
        ) : (
          <div className="masonry-grid">
            {filteredImages.map((img, idx) => (
              <div
                key={img.public_id}
                className="gallery-card"
                onClick={() => openLightbox(idx)}
              >
                <img src={img.url} alt={img.caption} loading="lazy" />
                <div className="card-overlay">
                  <span className="card-caption">{img.caption}</span>
                  <span className="card-zoom-icon">
                    <i className="fas fa-expand-alt"></i>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {lightboxOpen && filteredImages.length > 0 && (
        <div
          className="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button className="lb-close" onClick={closeLightbox}>
            <i className="fas fa-times"></i>
          </button>
          <button className="lb-arrow lb-prev" onClick={() => setLbIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length)}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="lb-arrow lb-next" onClick={() => setLbIndex((prev) => (prev + 1) % filteredImages.length)}>
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="lb-inner">
            <img
              className="lb-media"
              src={filteredImages[lbIndex].url}
              alt={filteredImages[lbIndex].caption}
            />
            <div className="lb-caption">{filteredImages[lbIndex].caption}</div>
            <div className="lb-counter">
              {lbIndex + 1} / {filteredImages.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
