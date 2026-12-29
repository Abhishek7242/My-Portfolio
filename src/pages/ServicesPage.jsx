import { motion } from "framer-motion";
import { Services, ServicesIntro } from "../components/services";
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

export function ServicesPage() {
  useScrollReveal();

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <ServicesIntro />
      <Services />
    </motion.div>
  );
}
