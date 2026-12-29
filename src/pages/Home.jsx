import { useEffect } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  Hero,
  StatsMarquee,
  FeaturedWork,
  Capabilities,
  ExperienceTimeline,
  HomeCTA,
} from "../components/home";
import { About, Skills } from "../components/about";
import { Services } from "../components/services";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5,
};

export function Home() {
  useScrollReveal();

  useEffect(() => {
    document.querySelectorAll(".hero .reveal").forEach((el) => {
      el.classList.add("revealed");
    });
  }, []);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div id="home">
        <Hero />
      </div>
      <StatsMarquee />
      <div id="about">
        <About />
        <Skills />
      </div>
      <div id="services">
        <Capabilities />
        <Services />
      </div>
      <div id="projects">
        <FeaturedWork />
      </div>
      <ExperienceTimeline />
      <div id="contact">
        <HomeCTA />
      </div>
    </motion.div>
  );
}
