import { useState, useEffect } from "react";
import { navLinks } from "../data/portfolio";
import "./Navbar.css";

const SECTION_MAP = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/projects": "projects",
  "/contact": "contact",
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner container">
        <a
          href="#home"
          className="navbar__logo"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <span className="navbar__logo-accent">A</span>V
        </a>

        <nav className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          {navLinks.map((link) => {
            const targetId = SECTION_MAP[link.path] || "home";
            return (
              <a
                key={link.path}
                href={`#${targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(targetId);
                }}
                className={`navbar__link ${activeSection === targetId ? "navbar__link--active" : ""}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="navbar__cta btn btn-primary"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("contact");
          }}
        >
          Hire Me
        </a>

        <button
          className={`navbar__toggle ${menuOpen ? "navbar__toggle--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
