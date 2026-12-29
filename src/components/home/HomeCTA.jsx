import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import "./HomeCTA.css";

export function HomeCTA() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="home-cta-section" id="contact-cta">
      <div className="home-cta-container">
        <motion.div
          className="home-cta-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="home-cta-glow" aria-hidden="true" />
          <span className="home-cta-badge">
            <Mail size={14} /> Available for new opportunities
          </span>
          <h2 className="home-cta-title">
            Have a project in mind? Let&apos;s build it.
          </h2>
          <p className="home-cta-desc">
            Whether you need a full-stack web application, a browser extension,
            or an interactive product launch, I&apos;d love to hear what
            you&apos;re working on.
          </p>

          <div className="home-cta-quick-reply">
            <p className="home-cta-quick-label">
              Want a quick reply? Reach out directly via email or WhatsApp.
            </p>
            <div className="home-cta-contact-rows">
              <a href="mailto:vabhishak45@gmail.com" className="home-cta-contact-row">
                <span className="home-cta-row-icon">
                  <Mail size={18} />
                </span>
                <span className="home-cta-row-text">
                  <span className="home-cta-row-title">Email</span>
                  <span className="home-cta-row-value">vabhishak45@gmail.com</span>
                </span>
              </a>
              <a
                href="https://wa.me/9816417242"
                target="_blank"
                rel="noopener noreferrer"
                className="home-cta-contact-row"
              >
                <span className="home-cta-row-icon">
                  <MessageCircle size={18} />
                </span>
                <span className="home-cta-row-text">
                  <span className="home-cta-row-title">WhatsApp</span>
                  <span className="home-cta-row-value">+91 98164 17242</span>
                </span>
              </a>
            </div>
          </div>

          <div className="home-cta-actions">
            <a
              href="#contact"
              className="home-cta-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
            >
              Start a Conversation <ArrowRight size={18} />
            </a>
            <a
              href="#about"
              className="home-cta-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("about");
              }}
            >
              More About Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
