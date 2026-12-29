import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./PageIntro.css";

export function PageIntro({ label, title, subtitle, currentPage }) {
  useEffect(() => {
    document.querySelectorAll(".page-intro .reveal").forEach((el) => {
      el.classList.add("revealed");
    });
  }, []);

  return (
    <section className="page-intro" aria-label={`${currentPage} page introduction`}>
      <div className="page-intro__bg">
        <div className="page-intro__grid" aria-hidden="true" />
        <div className="page-intro__orb page-intro__orb--1" aria-hidden="true" />
        <div className="page-intro__orb page-intro__orb--2" aria-hidden="true" />
        <div className="page-intro__orb page-intro__orb--3" aria-hidden="true" />
      </div>

      <div className="page-intro__inner container">
        <nav className="page-intro__breadcrumb reveal" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className="page-intro__breadcrumb-sep" aria-hidden="true">/</span>
          <span className="page-intro__breadcrumb-current">{currentPage}</span>
        </nav>

        <div className="page-intro__content reveal reveal-delay-1">
          <span className="page-intro__label">{label}</span>
          <h1 className="page-intro__title">
            <span className="page-intro__title-bracket">{"{ "}</span>
            {title}
            <span className="page-intro__title-bracket">{" }"}</span>
          </h1>
          {subtitle && <p className="page-intro__subtitle">{subtitle}</p>}
        </div>

        <div className="page-intro__accent reveal reveal-delay-2" aria-hidden="true">
          <span className="page-intro__accent-line" />
          <span className="page-intro__accent-dot" />
        </div>
      </div>
    </section>
  );
}
