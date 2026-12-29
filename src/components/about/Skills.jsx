import { useEffect, useRef } from "react";
import { technicalSkills, professionalSkills } from "../../data/portfolio";
import "./Skills.css";

function SkillBar({ name, level, delay = 0 }) {
  const barRef = useRef(null);

  useEffect(() => {
    const el = barRef.current;
    const target = el?.parentElement;
    if (!el || !target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.setProperty("--level", `${level}%`);
          el.classList.add("skill-bar--animated");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div className="skill-bar reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="skill-bar__header">
        <span>{name}</span>
        <span className="skill-bar__pct">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div ref={barRef} className="skill-bar__fill" />
      </div>
    </div>
  );
}

function CircularSkill({ name, level, delay = 0 }) {
  const circleRef = useRef(null);
  const circumference = 2 * Math.PI * 42;

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.strokeDashoffset = `${circumference - (level / 100) * circumference}`;
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el.closest(".circular-skill"));
    return () => observer.disconnect();
  }, [level, circumference]);

  return (
    <div className="circular-skill reveal" style={{ transitionDelay: `${delay}ms` }}>
      <svg viewBox="0 0 100 100">
        <circle className="circular-skill__bg" cx="50" cy="50" r="42" />
        <circle
          ref={circleRef}
          className="circular-skill__fill"
          cx="50"
          cy="50"
          r="42"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <div className="circular-skill__label">
        <span className="circular-skill__pct">{level}%</span>
        <span className="circular-skill__name">{name}</span>
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="skills__header reveal">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills__grid">
          <div className="skills__technical reveal">
            <h3 className="skills__group-title">Technical Skills</h3>
            {technicalSkills.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 60} />
            ))}
          </div>

          <div className="skills__professional reveal reveal-delay-2">
            <h3 className="skills__group-title">Professional Skills</h3>
            <div className="skills__circles">
              {professionalSkills.map((skill, i) => (
                <CircularSkill key={skill.name} {...skill} delay={i * 100} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
