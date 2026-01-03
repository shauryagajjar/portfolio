import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

const SectionReveal = ({ 
  children, 
  className = "", 
  delay = 0,
  direction = "up",
  distance = 60
}: SectionRevealProps) => {
  const getInitialPosition = () => {
    switch (direction) {
      case "up": return { y: distance, x: 0 };
      case "down": return { y: -distance, x: 0 };
      case "left": return { x: distance, y: 0 };
      case "right": return { x: -distance, y: 0 };
      default: return { y: distance, x: 0 };
    }
  };

  const initial = {
    opacity: 0,
    ...getInitialPosition(),
    scale: 0.95,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ 
        opacity: 1, 
        y: 0, 
        x: 0, 
        scale: 1,
        transition: {
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1] as const,
        }
      }}
      viewport={{ once: true, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SectionReveal;
