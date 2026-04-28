/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLUListElement>(null);
  const hamRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const t = e.target as Node;
      if (
        navRef.current &&
        hamRef.current &&
        !navRef.current.contains(t) &&
        !hamRef.current.contains(t)
      ) {
        setNavOpen(false);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function onNavClick(e: React.MouseEvent<HTMLUListElement>) {
    const t = e.target as HTMLElement;
    const link = t.closest("a");
    if (!link) return;
    if (link.parentElement?.classList.contains("dropdown")) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        link.parentElement.classList.toggle("open");
      }
      return;
    }
    setNavOpen(false);
  }

  const isActive = (href: string) => pathname === href;

  return (
    <header id="top">
      <div className="container header-inner">
        <div className="logo-area">
          <img className="logo-img" src="/img/Logo.png" alt="SSIC Logo" />
          <div className="logo-text">
            <h1>Sri Sai Inter College</h1>
            <p>Committed to Excellence in Education</p>
            <span className="tagline">✦ Shaping Futures Since 2006 ✦</span>
          </div>
        </div>
        <nav>
          <ul
            className={`nav-links${navOpen ? " open" : ""}`}
            id="navLinks"
            ref={navRef}
            onClick={onNavClick}
          >
            <li>
              <Link href="/" className={isActive("/") ? "active" : ""}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={isActive("/about") ? "active" : ""}>
                About
              </Link>
            </li>
            <li className="dropdown">
              <Link href="/faculty">
                Faculty <i className="fas fa-chevron-down" style={{ fontSize: 10 }}></i>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link href="/faculty">
                    <i className="fas fa-user-shield"></i> Administration
                  </Link>
                </li>
                <li>
                  <Link href="/faculty">
                    <i className="fas fa-chalkboard-teacher"></i> UP Board Faculty
                  </Link>
                </li>
                <li>
                  <Link href="/faculty">
                    <i className="fas fa-graduation-cap"></i> IIT/NEET Faculty
                  </Link>
                </li>
              </ul>
            </li>
            <li className="dropdown">
              <a href="javascript:void(0)" style={{ cursor: "default" }}>
                Our Stars <i className="fas fa-chevron-down" style={{ fontSize: 10 }}></i>
              </a>
              <ul className="dropdown-menu">
                <li>
                  <Link href="/toppers">
                    <i className="fas fa-trophy"></i> UP Board Toppers
                  </Link>
                </li>
                <li>
                  <Link href="/entrance-toppers">
                    <i className="fas fa-atom"></i> IIT-JEE / NEET Toppers
                  </Link>
                </li>
                <li>
                  <Link href="/alumni">
                    <i className="fas fa-user-graduate"></i> Notable Alumni
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="/gallery" className={isActive("/gallery") ? "active" : ""}>
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/#admission">Admission</Link>
            </li>
            <li>
              <Link href="/blog" className={isActive("/blog") ? "active" : ""}>
                Student Diaries
              </Link>
            </li>
            <li>
              <Link href="/contact" className={isActive("/contact") ? "active" : ""}>
                Contact Us
              </Link>
            </li>
          </ul>
          <div
            className="hamburger"
            id="hamburger"
            ref={hamRef}
            onClick={() => setNavOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </div>
    </header>
  );
}
