import { personalInfo } from "../../data/portfolio";
import "./Contact.css";

export function Contact() {
  const whatsappNumber = personalInfo.phone.replace(/\D/g, "");

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__card reveal reveal-delay-2">
            <p className="contact__card-text contact__desc">
              Want a quick reply? Reach out directly via email or WhatsApp.
            </p>

            <div className="contact__card-grid">
              <div className="contact__card-item">
                <span className="contact__card-icon">✉</span>
                <div>
                  <p className="contact__card-item-label">Email</p>
                  <a href={`mailto:${personalInfo.email}`}>
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <div className="contact__card-item">
                <span className="contact__card-icon">💬</span>
                <div>
                  <p className="contact__card-item-label">WhatsApp</p>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
