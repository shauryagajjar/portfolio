import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface GlowingCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

const GlowingCard = ({
  children,
  className = "",
  glowColor = "hsl(var(--primary))",
}: GlowingCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const rotateX = useTransform(y, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      whileHover={{
        boxShadow: `0 0 40px -10px ${glowColor}`,
      }}
      className={`relative transition-shadow duration-300 ${className}`}
    >
      {/* Gradient border effect */}
      <motion.div
        className="absolute -inset-[1px] rounded-[inherit] opacity-0 transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${glowColor}, transparent, ${glowColor})`,
        }}
        whileHover={{ opacity: 0.5 }}
      />
      
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

export default GlowingCard;