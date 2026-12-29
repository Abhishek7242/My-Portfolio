import { motion } from "framer-motion";
import { Projects, ProjectsIntro } from "../components/projects";
import { useScrollReveal } from "../hooks/useScrollReveal";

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

export function ProjectsPage() {
  useScrollReveal();

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <ProjectsIntro />
      <Projects />
    </motion.div>
  );
}
