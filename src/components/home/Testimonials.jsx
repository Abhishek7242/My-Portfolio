import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import "./Testimonials.css";

const TESTIMONIALS = [
  {
    quote:
      "One of the sharpest frontend engineers I've worked with. Turned a complex analytics spec into a blazing-fast, intuitive product ahead of schedule.",
    author: "Elena Rostova",
    role: "VP of Product, Veloce Cloud",
  },
  {
    quote:
      "Rare combination of deep React expertise and genuine design taste. Our conversion rate jumped 28% after the redesign launched.",
    author: "Marcus Chen",
    role: "Founder, Craftly.io",
  },
  {
    quote:
      "Clean code, clear communication, and zero hand-holding. Delivered our entire component library with full accessibility support.",
    author: "Priya Nair",
    role: "Engineering Manager, FinStack",
  },
];

export function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <span className="section-eyebrow">Kind Words</span>
          <h2 className="section-heading">Trusted by teams &amp; founders</h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.author}
              className="testimonial-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <Quote className="testimonial-quote-icon" size={24} aria-hidden="true" />
              <p className="testimonial-text">&ldquo;{item.quote}&rdquo;</p>
              <footer className="testimonial-footer">
                <span className="testimonial-author">{item.author}</span>
                <span className="testimonial-role">{item.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
