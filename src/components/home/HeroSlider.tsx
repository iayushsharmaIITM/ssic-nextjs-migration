"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    bg: "/img/main3.jpeg",
    overlay: "linear-gradient(120deg,rgba(146,43,33,0.85) 0%,rgba(26,58,107,0.7) 100%)",
    title: <>Sri Sai Inter College</>,
    sub: "Nurturing young minds with quality education, strong values, and the foundation to conquer any challenge — from UP Board to IIT-JEE & NEET.",
    btns: (
      <>
        <Link href="#admission" className="btn btn-primary">
          <i className="fas fa-user-plus"></i> Apply for Admission
        </Link>
        <Link href="#branches" className="btn btn-outline">
          <i className="fas fa-building"></i> Our Branches
        </Link>
      </>
    ),
  },
  {
    bg: "/img/academic block.jpeg",
    overlay: "linear-gradient(135deg, rgba(26,58,107,0.8) 0%, rgba(13,34,64,0.6) 100%)",
    title: (
      <>
        IIT-JEE & NEET
        <br />
        Preparation
      </>
    ),
    sub: "Premium School for India's most competitive exams. Expert faculty, structured curriculum, and a proven track record of selections.",
    btns: (
      <>
        <Link href="#branch-iit" className="btn btn-primary">
          <i className="fas fa-atom"></i> Explore IIT Wing
        </Link>
        <Link href="/entrance-toppers" className="btn btn-outline">
          <i className="fas fa-award"></i> View Selections
        </Link>
      </>
    ),
  },
  {
    bg: "/img/Main Campus.jpeg",
    overlay: "linear-gradient(135deg, rgba(125,28,14,0.8) 0%, rgba(192,57,43,0.6) 60%)",
    title: (
      <>
        Quality Education
        <br />
        From Class 6 to 12
      </>
    ),
    sub: "UP Board affiliated curriculum with experienced teachers, modern classrooms, and a focus on building strong academic foundations.",
    btns: (
      <>
        <Link href="#branch-upboard" className="btn btn-primary">
          <i className="fas fa-book"></i> Know More
        </Link>
        <Link href="/toppers" className="btn btn-outline">
          <i className="fas fa-trophy"></i> Board Toppers
        </Link>
      </>
    ),
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="home">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero-slide${i === current ? " active" : ""}`}
          id={`slide-${i}`}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}
        >
          <div
            className="hero-overlay"
            style={{ position: "absolute", inset: 0, background: s.overlay, zIndex: 1 }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `url('${s.bg}') center/cover no-repeat`,
              zIndex: 0,
            }}
          />
          <div
            className="hero-content"
            style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 800, padding: "0 20px" }}
          >
            <h1 className="hero-title">{s.title}</h1>
            <p className="hero-sub">{s.sub}</p>
            <div className="hero-btns">{s.btns}</div>
          </div>
        </div>
      ))}

      <div className="hero-dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === current ? "active" : ""}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      <div className="scroll-indicator">
        <i className="fas fa-chevron-down"></i>
        <span>SCROLL</span>
      </div>
    </section>
  );
}
