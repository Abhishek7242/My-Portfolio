import "./AboutIntro.css";
import { FaCode, FaPaintBrush, FaRocket, FaArrowRight } from "react-icons/fa";

const features = [
  {
    icon: <FaCode />,
    title: "Clean Code",
    text: "Scalable, maintainable and production-ready development.",
  },
  {
    icon: <FaPaintBrush />,
    title: "Creative Design",
    text: "Modern UI/UX focused on user experience and aesthetics.",
  },
  {
    icon: <FaRocket />,
    title: "High Performance",
    text: "Fast, responsive and SEO-friendly web applications.",
  },
];

export default function AboutIntro() {
  return (
    <section className="aboutIntro">
      <div className="aboutContainer">
        {/* Left Content */}
        <div className="aboutContent">
          <span className="sectionTag">ABOUT ME</span>

          <h1 className="aboutTitle">
            Turning Ideas Into
            <span> Digital Experiences.</span>
          </h1>

          <p className="aboutDescription">
            I'm a passionate Full Stack Developer focused on building modern,
            scalable and visually stunning digital products. I combine clean
            code, thoughtful design and performance optimization to deliver
            experiences users genuinely enjoy.
          </p>

          <div className="featureGrid">
            {features.map((item, index) => (
              <div className="featureCard" key={index}>
                <div className="featureIcon">{item.icon}</div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="aboutButton">
            Let's Work Together
            <FaArrowRight />
          </button>
        </div>

        {/* Right Side */}

        <div className="aboutImage">
          <div className="imageCard">
            <img src="/Profile_Image.png" alt="Developer" />

            <div className="floatingCard">
              <div className="statusDot"></div>

              <div>
                <h4>Available for Projects</h4>
                <p>Open for freelance & collaborations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
