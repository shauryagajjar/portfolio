import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: number;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { delay: number; staggerChildren: number }) => ({
    transition: {
      staggerChildren: custom.staggerChildren,
      delayChildren: custom.delay,
    },
  }),
};

const wordVariants: Variants = {
  hidden: {
    y: 50,
    opacity: 0,
    rotateX: -90,
  },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const TextReveal = ({
  children,
  className = "",
  delay = 0,
  staggerChildren = 0.05,
}: TextRevealProps) => {
  const text = typeof children === "string" ? children : "";
  const words = text.split(" ");

  if (!text) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      custom={{ delay, staggerChildren }}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            variants={wordVariants}
            className="inline-block origin-bottom"
            style={{ transformStyle: "preserve-3d" }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default TextReveal;