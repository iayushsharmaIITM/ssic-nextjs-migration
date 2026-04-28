/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import "./alumni.css";

interface Alumni {
  id: number;
  name: string;
  batch?: string;
  role?: string;
  org?: string;
  location?: string;
  quote?: string;
  photo?: string;
  category?: string;
}

export default function AlumniClient({
  initialAlumni,
}: {
  initialAlumni: Alumni[];
}) {
  const [search, setSearch] = useState("");

  const filtered = initialAlumni.filter(
    (a) =>
      !search ||
      (a.name || "").toLowerCase().includes(search) ||
      (a.org || "").toLowerCase().includes(search) ||
      (a.batch || "").includes(search)
  );

  return (
    <>
      {/* HERO */}
      <div className="al-page-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="al-hero-tag">🎓 Our Pride</div>
          <h1>
            Notable <span>Alumni</span>
          </h1>
          <p>
            Our proud alumni who have gone on to achieve great things and make us
            proud everywhere.
          </p>
          <div className="al-hero-stats">
            <div className="al-hstat">
              <div className="al-hstat-num">{initialAlumni.length}+</div>
              <div className="al-hstat-lbl">Alumni Listed</div>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="al-search-bar">
        <div className="container al-search-inner">
          <div className="al-search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search alumni by name, organization..."
              value={search}
              onChange={(e) => setSearch(e.target.value.toLowerCase())}
            />
          </div>
          <span className="al-count-badge">{filtered.length} Alumni</span>
        </div>
      </div>

      {/* MAIN */}
      <section className="al-main">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="al-empty">
              <i className="fas fa-user-graduate"></i>
              <p>No alumni found.</p>
            </div>
          ) : (
            <div className="al-grid">
              {filtered.map((a, i) => (
                <div
                  key={a.id}
                  className="al-card"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <div className="al-card-bar"></div>
                  <div className="al-card-inner">
                    <div className="al-photo-wrap">
                      <div className="al-photo">
                        {a.photo ? (
                          <img src={a.photo} alt={a.name} />
                        ) : (
                          <i className="fas fa-user-graduate"></i>
                        )}
                      </div>
                    </div>
                    <div className="al-name">{a.name}</div>
                    {a.role && <div className="al-role">{a.role}</div>}
                    {a.org && <div className="al-org">{a.org}</div>}
                    {a.batch && <div className="al-batch">Batch {a.batch}</div>}
                    {a.location && (
                      <div className="al-location">
                        <i className="fas fa-map-marker-alt"></i> {a.location}
                      </div>
                    )}
                    {a.quote && (
                      <div className="al-quote">
                        &ldquo;{a.quote}&rdquo;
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
