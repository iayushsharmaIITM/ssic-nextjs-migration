/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import "./entrance.css";

interface Selection {
  id: number;
  name: string;
  exam: string;
  college?: string;
  course?: string;
  batch?: string;
  rank?: string;
  quote?: string;
  photo?: string;
  type?: string;
}

export default function EntranceClient({
  jeeData,
  neetData,
}: {
  jeeData: Selection[];
  neetData: Selection[];
}) {
  const [tab, setTab] = useState<"jee" | "neet">("jee");
  const [search, setSearch] = useState("");

  const data = tab === "jee" ? jeeData : neetData;
  const filtered = data.filter(
    (x) =>
      !search ||
      x.name.toLowerCase().includes(search) ||
      (x.college || "").toLowerCase().includes(search) ||
      (x.exam || "").toLowerCase().includes(search)
  );

  return (
    <>
      {/* HERO */}
      <div className="et-page-hero">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="et-hero-tag">⚛️ Selections</div>
          <h1>
            Entrance Exam <span>Selections</span>
          </h1>
          <p>
            Our students have cracked India&apos;s toughest entrance exams.
            Here&apos;s our wall of pride.
          </p>
          <div className="et-hero-badges">
            <div className="et-hb">
              <div className="et-hb-num">{jeeData.length}+</div>
              <div className="et-hb-lbl">JEE Selections</div>
            </div>
            <div className="et-hb">
              <div className="et-hb-num">{neetData.length}+</div>
              <div className="et-hb-lbl">NEET Selections</div>
            </div>
            <div className="et-hb">
              <div className="et-hb-num">
                {jeeData.length + neetData.length}+
              </div>
              <div className="et-hb-lbl">Total Selections</div>
            </div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="et-exam-tabs">
        <div className="container et-tabs-inner">
          <div className="et-tab-btns">
            <button
              className={`et-exam-tab ${tab === "jee" ? "active" : ""}`}
              onClick={() => setTab("jee")}
            >
              <i className="fas fa-atom"></i> IIT-JEE
            </button>
            <button
              className={`et-exam-tab ${tab === "neet" ? "active" : ""}`}
              onClick={() => setTab("neet")}
            >
              <i className="fas fa-heartbeat"></i> NEET
            </button>
          </div>
          <div className="et-tab-right">
            <div className="et-search-box">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search selections..."
                value={search}
                onChange={(e) => setSearch(e.target.value.toLowerCase())}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <section className="et-main-section">
        <div className="container">
          <div className="et-section-head">
            <div>
              <h2>
                {tab === "jee" ? "IIT-JEE" : "NEET"}{" "}
                <span>Selections</span>
              </h2>
            </div>
            <span className="et-count-pill">
              {filtered.length} Selections
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="et-empty">
              <i className="fas fa-flask"></i>
              <p>No selections found.</p>
            </div>
          ) : (
            <div className="et-sel-grid">
              {filtered.map((s, i) => {
                const isJee = tab === "jee";
                return (
                  <div
                    key={s.id}
                    className="et-sel-card"
                    style={{ animationDelay: `${i * 0.06}s` }}
                  >
                    <div
                      className={`et-sel-bar ${isJee ? "et-jee-bar" : "et-neet-bar"}`}
                    ></div>
                    <div className="et-sel-inner">
                      <div
                        className={`et-sel-rank ${isJee ? "et-jee-r" : "et-neet-r"}`}
                      >
                        {i + 1}
                      </div>
                      <div style={{ position: "relative", width: 90, margin: "0 auto 14px" }}>
                        <div
                          className={`et-sel-photo ${!isJee ? "et-neet-p" : ""}`}
                        >
                          {s.photo ? (
                            <img src={s.photo} alt={s.name} />
                          ) : (
                            <i className="fas fa-user-graduate"></i>
                          )}
                        </div>
                      </div>
                      <div className="et-sel-name">{s.name}</div>
                      <div
                        className={`et-sel-exam ${isJee ? "et-jee-c" : "et-neet-c"}`}
                      >
                        {s.exam}
                      </div>
                      <div className="et-sel-dest">{s.college || ""}</div>
                      {s.course && (
                        <div className="et-sel-dest" style={{ fontSize: 12, color: "#aaa" }}>
                          {s.course}
                        </div>
                      )}
                      <div className="et-sel-batch">
                        Batch {s.batch || "—"}
                      </div>
                      {s.rank && (
                        <span
                          className={`et-sel-badge ${isJee ? "et-jee-badge" : "et-neet-badge"}`}
                        >
                          {s.rank}
                        </span>
                      )}
                      {s.quote && (
                        <div
                          className={`et-sel-quote ${!isJee ? "et-neet-q" : ""}`}
                        >
                          &ldquo;{s.quote}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
