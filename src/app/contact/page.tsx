import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us - Sri Sai Inter College",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-header reveal">
            <div className="section-tag">Get in Touch</div>
            <h2 className="section-title">
              Contact <span>Us</span>
            </h2>
            <div className="section-line"></div>
            <p className="section-subtitle">
              Have questions? We&apos;re here to help. Reach out to us anytime.
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal-left">
              <h3>
                We&apos;re Always Happy<br />to Hear from You
              </h3>
              <p>
                Whether you have questions about admissions, courses, fees, or anything else — our
                team is ready to guide you every step of the way.
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h4>SSIC (Lakhperabagh Branch)</h4>
                    <p>
                      Sri Sai Inter College Lakhperabagh Barabanki, <br /> [Lakhpedabagh,
                      Barabanki, Uttar Pradesh 225001]
                    </p>
                    <a
                      href="https://maps.app.goo.gl/rvZWVcDLSrqohvLs8"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div
                    className="contact-icon"
                    style={{ background: "#f0f4ff", color: "var(--blue-accent)" }}
                  >
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h4>SSIC (Barel Branch)</h4>
                    <p>
                      Sri Sai Inter College A Premium School For IIT-JEE/NEET Preparation,<br />
                      [W57V+G5G, Near Shanti Palace Barel, Canal Road, Lakhpedabagh, Barabanki,
                      Uttar Pradesh 225001]
                    </p>
                    <a
                      href="https://maps.app.goo.gl/JFk2i8EvN7dKEb4h7"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>
                      <a href="tel:8874667588">+91 88746 67588</a> <br />
                      <a href="tel:9936816482" className="tb-second">
                        +91 99368 16482
                      </a>
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fab fa-whatsapp" style={{ color: "#25d366" }}></i>
                  </div>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>
                      +91 88746 67588<br />
                      Send us a message anytime!
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>
                      <a href="mailto:ssic.nsd@gmail.com">ssic.nsd@gmail.com</a>
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <h4>Working Hours</h4>
                    <p>
                      Monday–Saturday: 8:00 AM – 4:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              <div className="contact-socials">
                <a
                  href="https://www.facebook.com/ssicbbk/"
                  className="social-btn social-fb"
                  title="Facebook"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=918874667588"
                  className="social-btn social-wa"
                  title="WhatsApp"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>
                <a
                  href="https://www.youtube.com/channel/UCuLTaJ0ACXHzSwBVmHsy6vQ"
                  className="social-btn social-yt"
                  title="YouTube"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a
                  href="https://www.instagram.com/srisaiintercollege/"
                  className="social-btn social-ig"
                  title="Instagram"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>

            <div className="reveal-right">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
