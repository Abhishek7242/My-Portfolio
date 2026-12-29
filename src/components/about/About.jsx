import { aboutText } from "../../data/portfolio";
import developerPortrait from "../../assets/abhishek-portrait.jpg";
import "./About.css";

export function About() {
  const yearsExperience = Math.max(1, new Date().getFullYear() - 2023);

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__grid">
          <div className="about__visual reveal">
            <div className="about__card">
              <div className="about__avatar">
                <img
                  src={developerPortrait}
                  alt="Abhishek Verma"
                  className="about__avatar-img"
                />
              </div>
              <div className="about__stat">
                <span className="about__stat-num">{yearsExperience}+</span>
                <span className="about__stat-label">Years Experience</span>
              </div>
            </div>
          </div>

          <div className="about__content reveal reveal-delay-2">
            {aboutText.split("\n\n").map((paragraph, i) => (
              <p key={i} className="about__text">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
