/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import HeroSlider from "@/components/home/HeroSlider";
import Ticker from "@/components/home/Ticker";
import NoticesSection from "@/components/home/NoticesSection";
import AdmissionForm from "@/components/home/AdmissionForm";
import HomeLightbox from "@/components/home/HomeLightbox";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSlider />
      <Ticker />

      {/* STATS */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item reveal">
              <div className="stat-icon"><i className="fas fa-users"></i></div>
              <div className="stat-num" data-target="6000">0</div>
              <div className="stat-label">Students Enrolled</div>
            </div>
            <div className="stat-item reveal" style={{ transitionDelay: "0.1s" }}>
              <div className="stat-icon"><i className="fas fa-chalkboard-teacher"></i></div>
              <div className="stat-num" data-target="200">0</div>
              <div className="stat-label">Expert Faculty</div>
            </div>
            <div className="stat-item reveal" style={{ transitionDelay: "0.2s" }}>
              <div className="stat-icon"><i className="fas fa-trophy"></i></div>
              <div className="stat-num" data-target="90">0</div>
              <div className="stat-label">Board Toppers</div>
            </div>
            <div className="stat-item reveal" style={{ transitionDelay: "0.3s" }}>
              <div className="stat-icon"><i className="fas fa-medal"></i></div>
              <div className="stat-num" data-target="99">0</div>
              <div className="stat-label">% Pass Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-tag">Who We Are</div>
            <h2 className="section-title">A Legacy of <span>Educational Excellence</span></h2>
            <div className="section-line"></div>
            <p className="section-subtitle">Two dedicated branches, one unified mission — to provide quality education and shape the future of every student.</p>
          </div>

          <div className="about-grid">
            <div className="about-img-wrap reveal-left">
              <img
                src="/img/academic block.jpeg"
                alt="Sri Sai Inter College Building"
                style={{ width: "100%", borderRadius: 20, aspectRatio: "4/3", objectFit: "cover", display: "block" }}
              />
              <div className="about-deco"></div>
              <div className="about-deco2"></div>
            </div>

            <div className="about-text reveal-right">
              <div className="section-tag" style={{ marginBottom: 12 }}>Our Story</div>
              <h3>Building Bright Futures<br />for Tomorrow&apos;s Leaders</h3>
              <p>Sri Sai Inter College stands as a beacon of educational excellence, offering two distinct yet complementary branches to cater to every student&apos;s academic journey and aspirations.</p>
              <p>With a team of dedicated educators, state-of-the-art infrastructure, and a commitment to holistic development, we have consistently produced outstanding results in both Board exams and competitive entrance tests.</p>

              <div className="about-features">
                <div className="about-feat"><i className="fas fa-check-circle"></i> UP Board Affiliated (6th–12th)</div>
                <div className="about-feat"><i className="fas fa-check-circle"></i> IIT-JEE & NEET Premium School</div>
                <div className="about-feat"><i className="fas fa-check-circle"></i> Primary to Secondary Classes</div>
                <div className="about-feat"><i className="fas fa-check-circle"></i> Experienced & Expert Faculty</div>
                <div className="about-feat"><i className="fas fa-check-circle"></i> Smart Classrooms & Labs</div>
                <div className="about-feat"><i className="fas fa-check-circle"></i> Regular PTMs & Counselling</div>
              </div>

              <Link href="#branches" className="btn btn-red" style={{ marginTop: 8 }}>
                <i className="fas fa-arrow-right"></i> Explore Our Branches
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BRANCHES */}
      <section className="branches" id="branches">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-tag">Our Campuses</div>
            <h2 className="section-title">Two Branches, <span>One Mission</span></h2>
            <div className="section-line"></div>
          </div>
          <div className="branch-cards">
            <div className="branch-card reveal-left" id="branch-upboard">
              <div className="branch-header">
                <div className="branch-deco"></div>
                <div className="branch-deco2"></div>
                <span className="branch-icon">📚</span>
                <h3>Sri Sai Inter College<br /><small style={{ fontSize: 16, opacity: 0.85 }}>UP Board Wing</small></h3>
                <p>Quality education from Class 6 to 12 under UP Board affiliation, with a strong foundation in academics and character building.</p>
              </div>
              <div className="branch-body">
                <div style={{ marginBottom: 16 }}>
                  <span className="branch-badge badge-red">Classes 6–8</span>
                  <span className="branch-badge badge-red">Classes 9–10</span>
                  <span className="branch-badge badge-red">Classes 11–12</span>
                  <span className="branch-badge badge-gold">Science</span>
                </div>
                <ul className="branch-features">
                  <li><i className="fas fa-star"></i><span>Experienced UP Board teachers with proven track record of excellent results.</span></li>
                  <li><i className="fas fa-star"></i><span>Comprehensive curriculum covering all UP Board subjects with practice papers.</span></li>
                  <li><i className="fas fa-star"></i><span>Regular assessments, mock exams, and parent-teacher meetings.</span></li>
                  <li><i className="fas fa-star"></i><span>Well-equipped science labs, library, and computer facilities.</span></li>
                  <li><i className="fas fa-star"></i><span>Co-curricular activities: sports, debates, cultural events and more.</span></li>
                </ul>
                <Link href="/contact" className="btn btn-red" style={{ fontSize: 14, padding: "12px 24px" }}>
                  <i className="fas fa-info-circle"></i> Enquire Now
                </Link>
              </div>
            </div>

            <div className="branch-card reveal-right" id="branch-iit">
              <div className="branch-header">
                <div className="branch-deco"></div>
                <div className="branch-deco2"></div>
                <span className="branch-icon">⚛️</span>
                <h3>Sri Sai Inter College, <br /> (Foundation Classes)<br /><small style={{ fontSize: 16, opacity: 0.85 }}>IIT-JEE / NEET Wing</small></h3>
                <p>Premium School for India&apos;s most competitive entrance exams, with classes from Primary to Secondary level also.</p>
              </div>
              <div className="branch-body">
                <div style={{ marginBottom: 16 }}>
                  <span className="branch-badge badge-blue">Primary Classes</span>
                  <span className="branch-badge badge-blue">Junior Classes</span>
                  <span className="branch-badge badge-blue">Secondary Classes</span>
                  <span className="branch-badge badge-gold">IIT-JEE</span>
                  <span className="branch-badge badge-gold">NEET</span>
                </div>
                <ul className="branch-features">
                  <li><i className="fas fa-atom"></i><span>Expert faculty from IITs and top medical colleges for JEE & NEET.</span></li>
                  <li><i className="fas fa-atom"></i><span>Structured 2-year and crash course programs for JEE Main, Advanced & NEET.</span></li>
                  <li><i className="fas fa-atom"></i><span>Daily practice problems, weekly tests, and All-India mock test series.</span></li>
                  <li><i className="fas fa-atom"></i><span>Doubt-clearing sessions and one-on-one mentoring for every student.</span></li>
                  <li><i className="fas fa-atom"></i><span>Digital study material, video lectures, and online test platform access.</span></li>
                </ul>
                <Link href="/contact" className="btn" style={{ background: "var(--blue-accent)", color: "#fff", fontSize: 14, padding: "12px 24px" }}>
                  <i className="fas fa-info-circle"></i> Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="leadership" id="leadership">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-tag">Our Visionaries</div>
            <h2 className="section-title">Founders & <span>Directors</span></h2>
            <div className="section-line"></div>
            <p className="section-subtitle">The visionary leaders whose dedication and passion have built Sri Sai Inter College into the institution it is today.</p>
          </div>
          <div className="leaders-grid">
            <div className="leader-card reveal-left">
              <img className="leader-img" src="/img/Surendra Sir.jpeg" alt="Mr. Surendra Verma" />
              <div className="leader-info">
                <span className="leader-title">Founder & Director</span>
                <h3>Mr. Surendra Verma</h3>
                <p>A visionary educator with decades of experience in transforming young lives through quality education and unwavering commitment to excellence.</p>
                <div className="leader-quote">&quot;Education is not just about academics — it&apos;s about building character, confidence, and the courage to dream big.&quot;</div>
              </div>
            </div>
            <div className="leader-card reveal-right">
              <img className="leader-img" src="/img/Navneet sir 2.jpeg" alt="Mr. Navneet Tiwari" />
              <div className="leader-info">
                <span className="leader-title">Founder & Director</span>
                <h3>Mr. Navneet Tiwari</h3>
                <p>An inspiring leader dedicated to making premium quality education accessible to all, with a special focus on competitive exam preparation and holistic development.</p>
                <div className="leader-quote">&quot;Every student has the potential to excel. Our role is to ignite that potential and guide them toward their dreams.&quot;</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery" id="gallery">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-tag">Campus Life</div>
            <h2 className="section-title">Our <span>Campus Gallery</span></h2>
            <div className="section-line"></div>
            <p className="section-subtitle">Take a look at our vibrant campus, modern facilities, and memorable moments.</p>
          </div>

          <div className="gallery-grid">
            {[
              { src: "/img/main3.1.jpeg", alt: "Main Campus", caption: "Campus" },
              { src: "/img/Computer lab 1.jpeg", alt: "Facilities", caption: "Infrastructure" },
              { src: "/img/Cultural 2.jpeg", alt: "Events", caption: "Events & Awards" },
              { src: "/img/primary wing.jpeg", alt: "Sports", caption: "Games & Sports" },
              { src: "/img/Topper celeb.jpeg", alt: "Sports", caption: "Facilitation" },
              { src: "/img/Cultural 3.jpeg", alt: "Cultural", caption: "Cultural Programs" },
            ].map((item) => (
              <div className="gallery-item-container" key={item.src}>
                <div className="gallery-item">
                  <img src={item.src} alt={item.alt} className="gallery-img-static" />
                  <div className="gallery-overlay"><i className="fas fa-expand-alt"></i></div>
                </div>
                <div className="gallery-caption">{item.caption}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link
              href="/gallery"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "linear-gradient(135deg, #A3332D, #7a2420)",
                color: "#fff",
                fontFamily: "var(--font-mulish), 'Mulish', sans-serif",
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: 0.5,
                padding: "14px 36px",
                borderRadius: 50,
                textDecoration: "none",
                boxShadow: "0 6px 24px rgba(163,51,45,0.35)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
            >
              <i className="fas fa-images"></i>
              Visit Our Full Gallery
              <i className="fas fa-arrow-right" style={{ fontSize: 12 }}></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ADMISSION */}
      <section className="admission" id="admission">
        <div className="container">
          <div className="admission-inner">
            <div className="reveal-left">
              <h2>Begin Your Journey<br />with SSIC</h2>
              <p>Admission is open for the academic year 2026-27 for both branches. Join thousands of students who have transformed their future with us.</p>
              <div className="admission-steps">
                <div className="step">
                  <div className="step-num">1</div>
                  <div className="step-info">
                    <h4>Fill the Enquiry Form</h4>
                    <p>Submit basic details to get started</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-num">2</div>
                  <div className="step-info">
                    <h4>Counselling Session</h4>
                    <p>Meet our team for guidance and branch selection</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-num">3</div>
                  <div className="step-info">
                    <h4>Entrance / Placement Test</h4>
                    <p>Optional test for scholarship and proper batch placement</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-num">4</div>
                  <div className="step-info">
                    <h4>Confirm Admission</h4>
                    <p>Submit documents and fees to secure your seat</p>
                  </div>
                </div>
              </div>
            </div>

            <AdmissionForm />
          </div>
        </div>
      </section>

      <NoticesSection />

      <HomeLightbox />
    </SiteShell>
  );
}
