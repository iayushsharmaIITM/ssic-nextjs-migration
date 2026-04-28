/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import "./toppers.css";

interface Topper {
  id: number;
  name: string;
  score: string;
  class?: string;
  cls?: string;
  year: string;
  father?: string;
  subject?: string;
  quote?: string;
  photo?: string;
}

function getRankClass(i: number) {
  if (i === 0) return "rank-gold";
  if (i === 1) return "rank-silver";
  if (i === 2) return "rank-bronze";
  return "rank-blue";
}

export default function ToppersClient({
  initialToppers,
}: {
  initialToppers: Topper[];
}) {
  const [yFilter, setYFilter] = useState("all");
  const [cFilter, setCFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = initialToppers.filter((t) => {
    const ym = yFilter === "all" || t.year === yFilter;
    const tClass = t.class || t.cls || "";
    const cm =
      cFilter === "all" ||
      (cFilter === "10" && tClass.includes("10")) ||
      (cFilter === "12" && tClass.includes("12"));
    const sm =
      !search ||
      (t.name || "").toLowerCase().includes(search) ||
      (t.score || "").includes(search) ||
      tClass.toLowerCase().includes(search);
    return ym && cm && sm;
  });

  const years = ["all", "2025-26", "2024-25", "2023-24", "2022-23"];

  return (
    <>
      {/* HERO */}
      <div className="tp-page-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="tp-section-tag tp-tag-white">🏆 Hall of Fame</div>
          <h1 style={{ color: "#fff" }}>
            Our <span>Star Toppers</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,.88)" }}>
            Celebrating the brilliant minds who have made Sri Sai Inter College
            proud with outstanding Board results.
          </p>
          <div className="tp-hero-stats">
            <div className="tp-hero-stat">
              <div className="tp-hero-stat-num">{initialToppers.length}+</div>
              <div className="tp-hero-stat-label">Toppers Listed</div>
            </div>
            <div className="tp-hero-stat">
              <div className="tp-hero-stat-num">97%+</div>
              <div className="tp-hero-stat-label">Best Score</div>
            </div>
            <div className="tp-hero-stat">
              <div className="tp-hero-stat-num">10+</div>
              <div className="tp-hero-stat-label">Years of Results</div>
            </div>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="tp-filters-bar">
        <div className="container tp-filters-inner">
          <div className="tp-filter-group">
            <span className="tp-filter-label">Year:</span>
            {years.map((y) => (
              <button
                key={y}
                className={`tp-yt-btn ${yFilter === y ? "active" : ""}`}
                onClick={() => setYFilter(y)}
              >
                {y === "all" ? "All Years" : y}
              </button>
            ))}
          </div>
          <div className="tp-filter-group">
            <span className="tp-filter-label">Class:</span>
            {["all", "10", "12"].map((c) => (
              <button
                key={c}
                className={`tp-yt-btn ${cFilter === c ? "active" : ""}`}
                onClick={() => setCFilter(c)}
              >
                {c === "all" ? "All" : `Class ${c}`}
              </button>
            ))}
            <div className="tp-search-box">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search toppers..."
                value={search}
                onChange={(e) => setSearch(e.target.value.toLowerCase())}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <section style={{ padding: "56px 0" }}>
        <div className="container">
          <div className="tp-section-head">
            <div>
              <h2 className="tp-section-title">
                Board <span>Toppers</span>
              </h2>
              <p className="tp-section-sub">
                UP Board Class 10 &amp; 12 Achievers
              </p>
            </div>
            <span className="tp-count-badge">{filtered.length} Toppers</span>
          </div>

          {filtered.length === 0 ? (
            <div className="tp-empty">
              <i className="fas fa-trophy"></i>
              <p>No toppers found.</p>
            </div>
          ) : (
            <div className="tp-toppers-grid">
              {filtered.map((t, i) => (
                <div
                  key={t.id}
                  className="tp-topper-card"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className="tp-card-ribbon"></div>
                  <div className={`tp-card-rank ${getRankClass(i)}`}>
                    {i + 1}
                  </div>
                  <div className="tp-card-body">
                    <div className="tp-topper-photo-wrap">
                      <div className="tp-topper-photo">
                        {t.photo ? (
                          <img src={t.photo} alt={t.name} />
                        ) : (
                          <i className="fas fa-user"></i>
                        )}
                      </div>
                    </div>
                    <div className="tp-topper-name">{t.name}</div>
                    <div className="tp-topper-score">{t.score}</div>
                    <div className="tp-topper-class">{t.class || t.cls}</div>
                    {t.subject && (
                      <div className="tp-topper-subject">
                        <i className="fas fa-star"></i> {t.subject}
                      </div>
                    )}
                    <div className="tp-topper-year">{t.year}</div>
                    {t.quote && (
                      <div className="tp-topper-quote">
                        &ldquo;{t.quote}&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
