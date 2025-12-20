import { motion } from "framer-motion";

interface GlowingOrbProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "primary" | "accent" | "mixed";
  className?: string;
  delay?: number;
}

const sizes = {
  sm: "w-32 h-32",
  md: "w-64 h-64",
  lg: "w-96 h-96",
  xl: "w-[500px] h-[500px]",
};

const colors = {
  primary: "bg-primary/20",
  accent: "bg-accent/20",
  mixed: "bg-gradient-to-br from-primary/20 to-accent/20",
};

const GlowingOrb = ({ 
  size = "md", 
  color = "primary", 
  className = "",
  delay = 0 
}: GlowingOrbProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`
        absolute rounded-full blur-3xl pointer-events-none
        ${sizes[size]}
        ${colors[color]}
        ${className}
      `}
    />
  );
};

export default GlowingOrb;
