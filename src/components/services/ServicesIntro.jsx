import "./ServicesIntro.css";

export function ServicesIntro() {
  return (
    <section className="services-intro">
      <div className="container services-intro__container">
        <span className="services-intro__subtitle reveal">What I Do</span>
        <h1 className="services-intro__title reveal reveal-delay-1">
          Digital Solutions
        </h1>
        <p className="services-intro__description reveal reveal-delay-2">
          From concept to deployment, I provide comprehensive web development services tailored to bring your ideas to life and drive your business forward.
        </p>
      </div>
    </section>
  );
}
