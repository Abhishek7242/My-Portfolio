import "./ProjectsIntro.css";

export function ProjectsIntro() {
  return (
    <section className="projects-intro">
      <div className="container projects-intro__container">
        <span className="projects-intro__subtitle reveal">Portfolio</span>
        <h1 className="projects-intro__title reveal reveal-delay-1">
          Featured Works
        </h1>
        <p className="projects-intro__description reveal reveal-delay-2">
          A showcase of my recent projects, demonstrating my expertise in front-end architecture, backend systems, and beautiful UI design.
        </p>
      </div>
    </section>
  );
}
