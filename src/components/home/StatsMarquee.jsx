import { motion } from "framer-motion";
import "./StatsMarquee.css";

const yearsExperience = Math.max(1, new Date().getFullYear() - 2023);

const STATS = [
  { value: `${yearsExperience}+`, label: "Years Experience" },
  { value: "5+", label: "Projects Shipped" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "10+", label: "Core Technologies" },
];

const TECH_STACK = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "ReactJS",
  "NodeJS",
  "ExpressJS",
  "PHP",
  "Laravel",
  "MongoDB",
  "MySQL",
];

export function StatsMarquee() {
  return (
    <section className="stats-marquee-section" aria-label="Highlights and tech stack">
      <div className="stats-container">
        <div className="stats-grid">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="marquee-wrapper" aria-hidden="true">
          <div className="marquee-track">
            {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
              <span key={`${tech}-${i}`} className="marquee-pill">
                <span className="marquee-dot" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
