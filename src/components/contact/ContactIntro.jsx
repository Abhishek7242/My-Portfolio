import "./ContactIntro.css";

export function ContactIntro() {
  return (
    <section className="contact-intro">
      <div className="container contact-intro__container">
        <span className="contact-intro__subtitle reveal">Get in Touch</span>
        <h1 className="contact-intro__title reveal reveal-delay-1">
          Let's Work <span>Together</span>
        </h1>
        <p className="contact-intro__description reveal reveal-delay-2">
          Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
        </p>
      </div>
    </section>
  );
}
