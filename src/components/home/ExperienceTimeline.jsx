import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import "./ExperienceTimeline.css";

const EXPERIENCES = [
  {
    period: "2023 — Present (3+ Years)",
    role: "Full-Stack Developer",
    company: "Forge & Finite",
    summary:
      "Building and scaling production web applications, custom dashboards, browser extensions, and modern responsive interfaces.",
  },
  {
    period: "2023 — Present",
    role: "Freelance Web & App Developer",
    company: "Independent",
    summary:
      "Delivering end-to-end websites, SaaS tools, and custom browser extensions for clients—from UI/UX design to deployment.",
  },
];

export function ExperienceTimeline() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="experience-header">
          <span className="section-eyebrow">
            <Briefcase size={14} /> Career Journey
          </span>
          <h2 className="section-heading">Experience &amp; Impact</h2>
        </div>

        <div className="timeline-list">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <span className="timeline-period">{exp.period}</span>
                <h3 className="timeline-role">
                  {exp.role} <span className="timeline-company">@ {exp.company}</span>
                </h3>
                <p className="timeline-summary">{exp.summary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
