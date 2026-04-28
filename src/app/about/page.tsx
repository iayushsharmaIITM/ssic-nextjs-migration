import type { Metadata } from "next";
import Link from "next/link";
/* eslint-disable @next/next/no-img-element */
import SiteShell from "@/components/SiteShell";
import "./about.css";
import AboutCounters from "./AboutCounters";

export const metadata: Metadata = {
  title: "About Us – Sri Sai Inter College",
};

export default function AboutPage() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="about-hero">
        <div className="hero-content-wrap">
          <div className="hero-badge">🏫 Our Story &amp; Legacy</div>
          <h1>
            Shaping Toppers <br />
            <span>Building Futures</span>
          </h1>
          <p>
            For over a decade, Sri Sai Inter College has been nurturing young minds with values,
            rigour, and care — from foundational schooling to IIT-JEE &amp; NEET excellence.
          </p>
          <Link href="/#admission" className="btn btn-primary" style={{ fontSize: 15, padding: "14px 34px" }}>
            <i className="fas fa-user-plus"></i> Apply for Admission
          </Link>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="vm-section" id="vision">
        <div className="container" style={{ maxWidth: 1100 }}>
          <div data-reveal>
            <span className="section-label">Our Purpose</span>
            <h2 className="section-title">
              Vision &amp; <span>Mission</span>
            </h2>
            <div className="divider-line"></div>
            <p className="section-sub">
              Everything we do is guided by a clear purpose — to empower every student to reach
              their highest potential, morally and academically.
            </p>
          </div>
          <div className="vm-grid">
            <div className="vm-card" data-reveal>
              <div className="vm-icon"><i className="fas fa-eye"></i></div>
              <h3>Our Vision</h3>
              <p style={{ fontWeight: "bold" }}>
                To be a nationally recognised centre of academic excellence, where every student,
                regardless of background, is equipped to compete at the highest level, lead with
                integrity, and build a future without limits.
              </p>
              <p style={{ marginTop: 14 }}>
                We envision an institution where board toppers and IIT/NEET selections are not
                exceptions; they are the standard. Where disciplined minds meet compassionate
                hearts, and where every child who walks through our doors leaves as a confident,
                capable, and nationally competitive individual.
              </p>
            </div>
            <div className="vm-card mission" data-reveal>
              <div className="vm-icon"><i className="fas fa-bullseye"></i></div>
              <h3>Our Mission</h3>
              <p style={{ fontWeight: "bold" }}>
                To nurture each student with the care of a teacher and the commitment of a mentor —
                delivering excellence in both board education and competitive preparation, so that
                quality learning is never a privilege, but a promise.
              </p>
              <p style={{ marginTop: 14, marginBottom: 10 }}>We are committed to:</p>
              <ul
                style={{
                  listStyle: "none",
                  paddingLeft: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  fontSize: 15,
                  color: "var(--muted)",
                  lineHeight: 1.8,
                }}
              >
                {[
                  "Making premium education accessible to students from all walks of life",
                  "Providing personal attention and mentoring at every stage of learning",
                  "Maintaining the highest academic standards through experienced, dedicated faculty",
                  "Nurturing not just scholars, but responsible and driven human beings",
                ].map((item) => (
                  <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ fontSize: 10, flexShrink: 0, marginTop: 6 }}>●</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE + AFFILIATIONS */}
      <section style={{ background: "#fff", padding: "90px 0", overflow: "hidden" }}>
        <div className="container">
          <div
            data-reveal
            className="about-inline-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 48,
              alignItems: "start",
              marginBottom: 80,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <img
                src="/img/primary wing.jpeg"
                alt="Sri Sai Inter College Campus"
                style={{
                  width: "100%",
                  borderRadius: 20,
                  aspectRatio: "4/3",
                  objectFit: "cover",
                  display: "block",
                  boxShadow: "0 16px 48px rgba(0,0,0,.1)",
                }}
              />
            </div>
            <div style={{ minWidth: 0 }}>
              <span className="section-label">Our Story</span>
              <h2 className="section-title" style={{ marginBottom: 16 }}>
                Building Bright Futures<br />for{" "}
                <span>Tomorrow&apos;s Leaders</span>
              </h2>
              <div className="divider-line"></div>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.8, marginTop: 16, marginBottom: 14 }}>
                Sri Sai Inter College was founded on a simple but powerful belief, that every
                student, regardless of where they come from, deserves a chance to reach their
                highest potential.
              </p>
              <p style={{ fontSize: 15, color: "#666", lineHeight: 1.8, marginBottom: 24 }}>
                From Class 6 to Class 12 under the UP Board, to IIT-JEE and NEET preparation at
                the highest level, both our branches exist under one mission: teach well, care
                deeply, and never give up on a student. Over 18 years, that commitment has produced
                board toppers, national selections, and thousands of young people who left these
                halls more confident, more capable, and more ready for the world than when they
                arrived..
              </p>
              <div
                className="features-inline-grid"
                style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
              >
                {[
                  "UP Board Affiliated (6–12)",
                  "IIT-JEE & NEET Wing",
                  "Primary to Secondary",
                  "Experienced Faculty",
                  "Smart Classrooms & Labs",
                  "Regular PTMs & Counselling",
                ].map((item) => (
                  <div
                    key={item}
                    style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: "#333" }}
                  >
                    <i className="fas fa-check-circle" style={{ color: "#A3332D" }}></i> {item}
                  </div>
                ))}
              </div>
              <Link
                href="/#branches"
                className="btn btn-red"
                style={{ marginTop: 24, display: "inline-flex", alignItems: "center", gap: 8 }}
              >
                <i className="fas fa-arrow-right"></i> Explore Our Branches
              </Link>
            </div>
          </div>

          {/* Affiliations heading */}
          <div data-reveal style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="section-label">Our Affiliations</span>
            <h2 className="section-title">
              Two Affiliations, <span>One Standard</span> of Excellence
            </h2>
            <div className="divider-line" style={{ margin: "14px auto 0" }}></div>
            <p
              style={{
                maxWidth: 680,
                margin: "20px auto 0",
                fontSize: 14.5,
                color: "#555",
                lineHeight: 1.75,
              }}
            >
              Sri Sai Inter College is proud to be affiliated with two of the most respected
              educational boards — bringing globally recognised standards and nationally proven
              results together under one institution.
            </p>
          </div>

          <div className="branches-inline-grid">
            {/* UP Board */}
            <div
              data-reveal
              className="affil-card"
              style={{
                background: "linear-gradient(135deg,#A3332D,#7a2420)",
                borderRadius: 18,
                padding: "28px 26px",
                color: "#fff",
                boxShadow: "0 10px 32px rgba(163,51,45,.22)",
              }}
            >
              <div style={{ marginBottom: 20 }}>
                <div style={{ background: "#fff", borderRadius: 12, padding: "10px 16px", display: "inline-block" }}>
                  <img
                    src="/img/upmsp.png"
                    alt="UPMSP Logo"
                    style={{ height: 44, display: "block", objectFit: "contain" }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,.15)",
                  borderRadius: 20,
                  padding: "4px 14px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                UP Board Affiliation · Since 2006
              </div>
              <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 19, fontWeight: 900, marginBottom: 6 }}>
                Madhyamik Shiksha Parishad
              </h3>
              <p style={{ fontSize: 13, opacity: 0.75, marginBottom: 16, fontStyle: "italic" }}>
                Uttar Pradesh, India
              </p>
              <p style={{ fontSize: 14, opacity: 0.85, lineHeight: 1.7, marginBottom: 20 }}>
                Affiliated since our founding year, we follow the UP Board curriculum that sets
                national standards for rigorous academics, character building, and holistic
                development from middle school to higher secondary.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {["Classes 6–8", "Classes 9–10", "Classes 11–12"].map((b) => (
                  <span
                    key={b}
                    style={{
                      background: "rgba(255,255,255,.2)",
                      borderRadius: 20,
                      padding: "4px 12px",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {b}
                  </span>
                ))}
                <span
                  style={{
                    background: "rgba(249,202,36,.3)",
                    borderRadius: 20,
                    padding: "4px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Science Stream
                </span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Recognised by Madhyamik Shiksha Parishad, U.P. — one of India's largest education boards.",
                  "Consistent board-topper results with district & state rank holders every year.",
                  "Strong foundation in English medium with equal focus on other languages.",
                ].map((t) => (
                  <li key={t} style={{ display: "flex", gap: 10, fontSize: 13.5, opacity: 0.9 }}>
                    <i className="fas fa-star" style={{ color: "#f9ca24", flexShrink: 0, marginTop: 2 }}></i>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cambridge */}
            <div
              data-reveal
              className="affil-card"
              style={{
                background: "linear-gradient(135deg,#1a3a6b,#0d2240)",
                borderRadius: 18,
                padding: "28px 26px",
                color: "#fff",
                boxShadow: "0 10px 32px rgba(26,58,107,.22)",
              }}
            >
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    padding: "10px 16px",
                    display: "inline-flex",
                    alignItems: "center",
                    maxWidth: 180,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="/img/Cambridge.png"
                    alt="Cambridge Logo"
                    style={{
                      height: 44,
                      width: "100%",
                      maxWidth: 160,
                      display: "block",
                      objectFit: "contain",
                      objectPosition: "left center",
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,.15)",
                  borderRadius: 20,
                  padding: "4px 14px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".8px",
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                Cambridge Primary · Since 2024
              </div>
              <h3 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: 19, fontWeight: 900, marginBottom: 6 }}>
                Cambridge Primary Programme
              </h3>
              <p style={{ fontSize: 13, opacity: 0.75, marginBottom: 16, fontStyle: "italic" }}>
                Internationally Benchmarked · Global Curriculum
              </p>
              <p style={{ fontSize: 14, opacity: 0.85, lineHeight: 1.7, marginBottom: 20 }}>
                A landmark step in 2024 — we became an affiliated Cambridge Primary centre,
                bringing an internationally recognised, inquiry-based curriculum to our youngest
                learners and opening doors to global academic pathways.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                <span
                  style={{
                    background: "rgba(255,255,255,.2)",
                    borderRadius: 20,
                    padding: "4px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Classes Nursery–5
                </span>
                {["Internationally Benchmarked", "Global Curriculum"].map((b) => (
                  <span
                    key={b}
                    style={{
                      background: "rgba(249,202,36,.3)",
                      borderRadius: 20,
                      padding: "4px 12px",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  "Affiliated with Cambridge University Press & Assessment — trusted in 160+ countries.",
                  "Inquiry-led, skills-first learning that nurtures critical thinking from an early age.",
                  "Seamless pathway — global primary foundation complementing strong UP Board secondary track.",
                ].map((t) => (
                  <li key={t} style={{ display: "flex", gap: 10, fontSize: 13.5, opacity: 0.9 }}>
                    <i className="fas fa-globe" style={{ color: "#f9ca24", flexShrink: 0, marginTop: 2 }}></i>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="timeline-section">
        <div className="container">
          <div data-reveal style={{ textAlign: "center" }}>
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">
              The <span>Story</span> So Far
            </h2>
            <div className="divider-line" style={{ margin: "14px auto 0" }}></div>
            <p className="section-sub" style={{ margin: "12px auto 0" }}>
              From humble beginnings to a premier multi-branch institution — here is how Sri Sai
              Inter College has grown.
            </p>
          </div>
          <div className="timeline-wrap">
            {[
              {
                year: "2006 — Founding Year",
                title: "🏫 The Foundation Stone",
                body: "In 2006, with a deep belief that every child deserves quality education, Sri Sai Inter College opened its doors in Lakhpedabagh, Barabanki. It began as a single wing, modest in size, but uncompromising in purpose. Teach well, care deeply, and never give up on a student.",
              },
              {
                year: "2011 — Landmark Moment",
                title: "🏆 Rank 1 in Uttar Pradesh",
                body: "Five years of dedication produced a historic result. Gyan Prakash Verma secured Rank 1 in the entire UP Board examination — proof that a school in Barabanki could compete with anyone, anywhere.",
              },
              {
                year: "2021 — New Chapter",
                title: "⚛️ The IIT/NEET Premium Wing",
                body: "Fifteen years of trust earned, Sri Sai launched a dedicated IIT-JEE and NEET preparation wing at a brand new campus — expert faculty, a structured program, and a dream that had grown bigger.",
              },
              {
                year: "2023 — Digital Era",
                title: "💻 A Modern Learning Experience",
                body: "Sri Sai introduced smart classrooms and digital learning tools across both branches, modernising the experience while keeping the personal attention and mentoring that have always defined the institution.",
              },
              {
                year: "Today & Beyond",
                title: "🚀 Growing Stronger Every Year",
                body: "Today, Sri Sai stands as a multi-branch institution with over 50 IIT/NEET selections, a growing family of board toppers, and thousands of students whose lives have been shaped within these walls. The best chapters are still being written.",
              },
            ].map((item) => (
              <div className="tl-item" data-reveal key={item.year}>
                <div className="tl-dot"></div>
                <div className="tl-card">
                  <span className="tl-year">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-header" data-reveal>
            <span className="section-label">Success in Numbers</span>
            <h2 className="section-title">
              Our <span>Achievements</span> Speak
            </h2>
            <div className="divider-line"></div>
          </div>
          <div className="stats-grid">
            <div className="stat-card" data-reveal>
              <div className="stat-icon"><i className="fas fa-user-graduate"></i></div>
              <div className="stat-num" data-target="10000" data-suffix="+">0</div>
              <div className="stat-label">Students Taught</div>
            </div>
            <div className="stat-card" data-reveal>
              <div className="stat-icon"><i className="fas fa-chalkboard-teacher"></i></div>
              <div className="stat-num" data-target="200" data-suffix="+">0</div>
              <div className="stat-label">Expert Faculty</div>
            </div>
            <div className="stat-card" data-reveal>
              <div className="stat-icon"><i className="fas fa-trophy"></i></div>
              <div className="stat-num" data-target="100" data-suffix="+">0</div>
              <div className="stat-label">Toppers Listed</div>
            </div>
            <div className="stat-card" data-reveal>
              <div className="stat-icon"><i className="fas fa-calendar-check"></i></div>
              <div className="stat-num" id="yearsExcellence" data-suffix="+">0</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="container">
          <div data-reveal style={{ textAlign: "center" }}>
            <span className="section-label">What We Stand For</span>
            <h2 className="section-title">
              Our Core <span>Values</span>
            </h2>
            <div className="divider-line" style={{ margin: "14px auto 0" }}></div>
            <p className="section-sub" style={{ margin: "12px auto 0" }}>
              These principles are the backbone of everything we teach, practise, and believe in
              at Sri Sai Inter College.
            </p>
          </div>
          <div className="values-grid">
            {[
              { icon: "fa-star", title: "Excellence", body: "We set high standards and push every student to discover and exceed their own limits, academically and personally. At Sri Sai, ordinary effort is the starting point, not the ceiling." },
              { icon: "fa-user-graduate", title: "Mentorship", body: "Every teacher here is more than an instructor — they are a guide, a motivator, and sometimes, the person who believes in a student before the student believes in themselves." },
              { icon: "fa-heart", title: "Compassion", body: "We foster a culture of empathy, where teachers care for students as individuals, not just roll numbers. Every child's struggle is seen, and every child's progress is celebrated." },
              { icon: "fa-balance-scale", title: "Integrity", body: "Honesty, transparency, and ethical conduct are non-negotiable in the classroom, the exam hall, and beyond. We believe character is built long before a result is declared." },
              { icon: "fa-map-marker-alt", title: "Rootedness", body: "We are proud of where we come from. Our students carry the values of their families and communities as they compete and win nationally." },
              { icon: "fa-shield-alt", title: "Discipline", body: "Structure, punctuality, and respect for process are not rules imposed from outside — they are habits built from within, because consistency separates good students from great ones." },
            ].map((v) => (
              <div className="val-card" data-reveal key={v.title}>
                <div className="val-icon"><i className={`fas ${v.icon}`}></i></div>
                <h4>{v.title}</h4>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CO-FOUNDERS */}
      <section className="founders-section">
        <div className="container">
          <div data-reveal style={{ textAlign: "center" }}>
            <span className="section-label">The People Behind It All</span>
            <h2 className="section-title">
              Our <span>Founders</span>
            </h2>
            <div className="divider-line" style={{ margin: "14px auto 0" }}></div>
            <p className="section-sub" style={{ margin: "12px auto 0" }}>
              Sri Sai Inter College was built on the vision, sacrifice, and relentless dedication
              of two individuals who believed that quality education can transform lives.
            </p>
          </div>
          <div className="founders-grid">
            <div className="founder-card" data-reveal>
              <div className="founder-img-frame">
                <img src="/img/Surendra Sir.jpeg" alt="Mr Surendra Verma" />
              </div>
              <div className="founder-name">Mr Surendra Verma</div>
              <div className="founder-role">Founder &amp; Director</div>
              <div className="founder-divider"></div>
              <blockquote>
                &quot;A classroom should feel like a challenge and a comfort at the same time —
                that is where real learning happens.&quot;
              </blockquote>
              <p>
                With over 25 years of experience in education and an M.Sc., Mr Surendra Verma is
                the academic engine behind Sri Sai Inter College. His passion for teaching is not
                something he carries into the classroom — it is something students feel the moment
                he walks in. Today, he leads the IIT-JEE and NEET wing with the same energy and
                conviction he brought to the very first batch in 2006. For him, every selection is
                personal.
              </p>
              <div className="founder-quals">
                <span>M.Sc.</span>
                <span>25+ Years Experience</span>
              </div>
            </div>

            <div className="founder-card" data-reveal>
              <div className="founder-img-frame">
                <img src="/img/Navneet sir 2.jpeg" alt="Mr Navneet Tiwari" />
                <i className="fas fa-user-tie"></i>
              </div>
              <div className="founder-name">Mr Navneet Tiwari</div>
              <div className="founder-role">Founder &amp; Director</div>
              <div className="founder-divider"></div>
              <blockquote>
                &quot;Every student understands, you just have to find the right way to explain. I
                have never met a child who cannot learn.&quot;
              </blockquote>
              <p>
                Before Sri Sai Inter College, Mr Navneet Tiwari and Mr Surendra Verma ran NSD
                Classes, one of the most respected coaching centres in the region. With an M.Sc.
                and 25+ years of teaching behind him, Mr Tiwari built Sri Sai on one enduring
                truth: the students who need a teacher the most are rarely the ones at the top of
                the class. His style is simple, detailed, and deeply patient — he breaks down
                every concept until every student in the room has understood it, not just the
                brightest few.
              </p>
              <div className="founder-quals">
                <span>M.Sc.</span>
                <span>25+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutCounters />
    </SiteShell>
  );
}
