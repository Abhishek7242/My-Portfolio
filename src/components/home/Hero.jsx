import { personalInfo } from "../../data/portfolio";
import { AnimatedBackground } from "./AnimatedBackground";
import abhishekPortrait from "../../assets/abhishek-portrait.jpg";
import "./Hero.css";

export function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero">
      <AnimatedBackground />
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="hero__content container">
        <div className="hero__text reveal">
          <p className="hero__greeting">
            Hi, I'm <span className="hero__name">{personalInfo.name}</span>
          </p>
          <h1 className="hero__title">
            <span className="hero__title-bracket">{"{ "}</span>
            {personalInfo.title}
            <span className="hero__title-bracket">{" }"}</span>
          </h1>
          <p className="hero__desc">{personalInfo.intro}</p>
          <div className="hero__actions">
            <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
              View Projects
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo("contact")}>
              Get In Touch
            </button>
          </div>
        </div>

        <div className="hero__visual reveal reveal-delay-2">
          <div className="hero__avatar-ring">
            <div className="hero__avatar">
              <img
                src={abhishekPortrait}
                alt="Abhishek Verma"
                className="hero__avatar-img"
              />
            </div>
          </div>
          <div className="hero__badge hero__badge--1">React</div>
          <div className="hero__badge hero__badge--2">Node.js</div>
          <div className="hero__badge hero__badge--3">MongoDB</div>
        </div>
      </div>

      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
