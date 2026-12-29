import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import forgeAndFiniteImg from "../../assets/projects/forge-and-finite.jpg";
import urlmgImg from "../../assets/projects/urlmg.jpg";
import urlmgExtensionImg from "../../assets/projects/urlmg-extension.jpg";
import urlmgAppImg from "../../assets/projects/urlmg-app.jpg";
import "./FeaturedWork.css";

const FEATURED_PROJECTS = [
  {
    id: "01",
    category: "SaaS Dashboard",
    title: "URLMG Dashboard",
    description:
      "Modern URL management and link analytics dashboard with real-time click tracking, custom short links, and campaign insights.",
    tags: ["React", "TypeScript", "Analytics", "REST API"],
    accent: "#00d4aa",
    url: "https://www.urlmg.com/dashboard",
    image: urlmgImg,
  },
  {
    id: "02",
    category: "Web Platform",
    title: "Forge & Finite",
    description:
      "Sleek, high-performance web presence and product showcase engineered with custom motion, responsive layouts, and modern UI.",
    tags: ["React", "Framer Motion", "CSS", "Performance"],
    accent: "#7c5cff",
    url: "https://www.forgeandfinite.com/",
    image: forgeAndFiniteImg,
  },
  {
    id: "03",
    category: "Chrome Extension",
    title: "URLMG - URL Manager",
    description:
      "5.0★ rated Chrome extension to save, organize, tag, and set reminders for links, tabs, and notes with one-click sync.",
    tags: ["Chrome Extension", "Manifest V3", "JavaScript", "REST API"],
    accent: "#38bdf8",
    url: "https://chromewebstore.google.com/detail/gehgpginpcifffndofjgmnilcgoknodl?utm_source=item-share-cb",
    ctaLabel: "View on Chrome Web Store",
    image: urlmgExtensionImg,
  },
  {
    id: "04",
    category: "Android App",
    title: "URLMG - Link Manager",
    description:
      "Mobile link manager & organizer on Google Play with AI URL security scan, cloud sync, reminders, and team collaboration.",
    tags: ["Android", "Mobile App", "AI Security", "Cloud Sync"],
    accent: "#f59e0b",
    url: "https://play.google.com/store/apps/details?id=com.urlmg.app&pcampaignid=web_share",
    ctaLabel: "Get on Google Play",
    image: urlmgAppImg,
  },
];

export function FeaturedWork() {
  return (
    <section className="featured-work-section" id="featured-work">
      <div className="featured-container">
        <div className="featured-header">
          <div>
            <span className="section-eyebrow">
              <Sparkles size={14} /> Selected Work
            </span>
            <h2 className="section-heading">Featured Projects</h2>
          </div>
        </div>

        <div className="featured-grid">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className="featured-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{ "--card-accent": project.accent }}
            >
              <div className="featured-card-media">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="featured-card-img"
                  loading="lazy"
                />
                <span className="featured-index-badge">{project.id}</span>
              </div>

              <div className="featured-card-body">
                <div className="featured-card-top">
                  <span className="featured-category">{project.category}</span>
                </div>

                <h3 className="featured-title">{project.title}</h3>
                <p className="featured-desc">{project.description}</p>

                <div className="featured-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="featured-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="featured-card-link"
                  >
                    {project.ctaLabel || "Visit Live Site"} <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <Link to="/projects" className="featured-card-link">
                    Explore Case Study <ArrowUpRight size={16} />
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
