import { motion } from "framer-motion";

interface GradientBlobProps {
  className?: string;
  color1?: string;
  color2?: string;
  size?: string;
  blur?: string;
}

const GradientBlob = ({
  className = "",
  color1 = "hsl(var(--primary) / 0.3)",
  color2 = "hsl(var(--accent) / 0.3)",
  size = "400px",
  blur = "blur-3xl",
}: GradientBlobProps) => {
  return (
    <motion.div
      className={`absolute rounded-full pointer-events-none ${blur} ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color1}, ${color2}, transparent)`,
      }}
      animate={{
        scale: [1, 1.2, 1],
        x: [0, 30, 0],
        y: [0, -20, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

export default GradientBlob;