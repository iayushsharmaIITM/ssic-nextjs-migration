/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/img/Logo.png" alt="SSIC Logo" />
            <h3>Sri Sai Inter College</h3>
            <p>
              Eighteen years of results, thousands of students and one unwavering commitment: to
              teach well, care deeply and never give up on a child.
            </p>
            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              <a
                href="https://www.facebook.com/ssicbbk/"
                className="social-btn social-fb"
                style={{ width: 36, height: 36, fontSize: 15 }}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=918874667588"
                className="social-btn social-wa"
                style={{ width: 36, height: 36, fontSize: 15 }}
              >
                <i className="fab fa-whatsapp"></i>
              </a>
              <a
                href="https://www.youtube.com/channel/UCuLTaJ0ACXHzSwBVmHsy6vQ"
                className="social-btn social-yt"
                style={{ width: 36, height: 36, fontSize: 15 }}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-youtube"></i>
              </a>
              <a
                href="https://www.instagram.com/srisaiintercollege/"
                className="social-btn social-ig"
                style={{ width: 36, height: 36, fontSize: 15 }}
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
            <div style={{ marginTop: 28, marginBottom: 14, fontSize: 12, color: "#aaa" }}>
              Developed by &mdash;{" "}
              <a
                href="https://www.linkedin.com/in/gaurav-pratap-singh-515072190/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#f39c12", fontWeight: 500, textDecoration: "none" }}
              >
                Gaurav Pratap Singh
              </a>{" "}
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>(IIT Madras)</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">
                  <i className="fas fa-angle-right"></i> Home
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <i className="fas fa-angle-right"></i> About Us
                </Link>
              </li>
              <li>
                <Link href="/#branches">
                  <i className="fas fa-angle-right"></i> Our Branches
                </Link>
              </li>
              <li>
                <Link href="/gallery">
                  <i className="fas fa-angle-right"></i> Gallery
                </Link>
              </li>
              <li>
                <Link href="/toppers">
                  <i className="fas fa-angle-right"></i> Toppers
                </Link>
              </li>
              <li>
                <Link href="/faculty">
                  <i className="fas fa-angle-right"></i> Faculty
                </Link>
              </li>
              <li>
                <Link href="/#admission">
                  <i className="fas fa-angle-right"></i> Admission
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <i className="fas fa-angle-right"></i> Student Diaries
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <i className="fas fa-angle-right"></i> Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Our Courses</h4>
            <ul className="footer-links">
              <li>
                <Link href="/#branch-upboard">
                  <i className="fas fa-angle-right"></i> Class 6 – 8
                </Link>
              </li>
              <li>
                <Link href="/#branch-upboard">
                  <i className="fas fa-angle-right"></i> Class 9 – 10 (UP Board)
                </Link>
              </li>
              <li>
                <Link href="/#branch-upboard">
                  <i className="fas fa-angle-right"></i> Class 11 – 12 (Science)
                </Link>
              </li>
              <li>
                <Link href="/#branch-iit">
                  <i className="fas fa-angle-right"></i> IIT-JEE Foundation
                </Link>
              </li>
              <li>
                <Link href="/#branch-iit">
                  <i className="fas fa-angle-right"></i> JEE Main & Advanced
                </Link>
              </li>
              <li>
                <Link href="/#branch-iit">
                  <i className="fas fa-angle-right"></i> NEET (UG)
                </Link>
              </li>
              <li>
                <Link href="/#branch-iit">
                  <i className="fas fa-angle-right"></i> Cambridge Primary
                </Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Info</h4>
            <div className="footer-contact-info">
              <div className="fci">
                <i className="fas fa-map-marker-alt"></i>
                <span>UP Board Wing: [Lakhpedabagh, Barabanki, Uttar Pradesh 225001]</span>
              </div>
              <div className="fci">
                <i className="fas fa-map-marker-alt"></i>
                <span>
                  IIT/NEET Wing: [W57V+G5G, Near Shanti Palace Barel, Canal Road, Lakhpedabagh,
                  Barabanki, Uttar Pradesh, 225001]
                </span>
              </div>
              <div className="fci">
                <i className="fas fa-phone-alt"></i>
                <span>
                  <a href="tel:8874667588">+91 88746 67588</a> <br />
                  <a href="tel:9936816482" className="tb-second">+91 99368 16482</a>
                </span>
              </div>
              <div className="fci">
                <i className="fas fa-envelope"></i>
                <span>
                  <a href="mailto:ssic.nsd@gmail.com">ssic.nsd@gmail.com</a>
                </span>
              </div>
              <div className="fci">
                <i className="fas fa-clock"></i>
                <span>Mon–Sat: 8AM – 4PM</span>
              </div>
              <div className="fci">
                <i className="fas fa-envelope"></i>
                <span>
                  <a
                    style={{ fontSize: 15, fontWeight: "bold" }}
                    href="https://docs.google.com/forms/d/e/1FAIpQLSerAgDuJ7B4zRyHt3-WQuWRfjoNBkLYFH0F_WanEKCh5wIpCQ/viewform?usp=publish-editor"
                  >
                    Apply for Jobs
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>
            © 2026 <span>Sri Sai Inter College</span>. All Rights Reserved. | Designed with ❤️ for
            Excellence in Education &nbsp;|&nbsp;{" "}
            <Link
              href="/admin"
              style={{ color: "#555", textDecoration: "none", fontSize: 12 }}
            >
              ⚙️ Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
