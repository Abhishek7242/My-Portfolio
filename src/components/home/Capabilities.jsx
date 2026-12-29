import { motion } from "framer-motion";
import { Code2, Layers, Cpu, Gauge, Puzzle, Smartphone } from "lucide-react";
import "./Capabilities.css";

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    description:
      "Scalable React & TypeScript applications with modular state management, accessible markup, and clean component APIs.",
  },
  {
    icon: Layers,
    title: "UI/UX & Motion Design",
    description:
      "Fluid micro-interactions, responsive design systems, and purposeful Framer Motion choreography that feels effortless.",
  },
  {
    icon: Cpu,
    title: "Full-Stack Systems",
    description:
      "End-to-end APIs, real-time WebSockets, authentication, and relational/analytical databases built for reliability.",
  },
  {
    icon: Gauge,
    title: "Performance & SEO",
    description:
      "Core Web Vitals optimization, code splitting, edge caching, and bundle-size discipline for instant load times.",
  },
  {
    icon: Puzzle,
    title: "Browser Extensions",
    description:
      "Custom Chrome & Edge extensions with Manifest V3, background workers, content scripts, and seamless browser APIs.",
  },
  {
    icon: Smartphone,
    title: "Web & Mobile Apps",
    description:
      "Cross-platform applications and PWAs built for speed, offline support, and native-feeling user experiences.",
  },
];

export function Capabilities() {
  return (
    <section className="capabilities-section" id="capabilities">
      <div className="capabilities-container">
        <div className="capabilities-intro">
          <span className="section-eyebrow">What I Do</span>
          <h2 className="section-heading">Engineering with craft &amp; precision</h2>
          <p className="capabilities-subtitle">
            From early-stage prototypes to production-grade platforms, I bridge design
            intuition with rock-solid software engineering.
          </p>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="capability-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="capability-icon-wrap">
                  <Icon size={22} />
                </div>
                <h3 className="capability-title">{item.title}</h3>
                <p className="capability-desc">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
