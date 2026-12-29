import { projects } from "../../data/portfolio";
import "./Projects.css";

export function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="projects__grid">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`project-card reveal reveal-delay-${(i % 3) + 1}`}
            >
              <div
                className="project-card__image"
                style={{ background: project.gradient }}
              >
                <span className="project-card__initial">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
