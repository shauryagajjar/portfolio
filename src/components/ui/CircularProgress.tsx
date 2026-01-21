import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface CircularProgressProps {
  name: string;
  level: string;
  index: number;
}

const levelToPercentage: Record<string, number> = {
  "Beginner": 25,
  "Learning": 40,
  "Intermediate": 65,
  "Advanced": 85,
  "Expert": 95,
};

const CircularProgress = ({ name, level, index }: CircularProgressProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const percentage = levelToPercentage[level] || 50;
  const circumference = 2 * Math.PI * 36; // radius = 36
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col items-center p-4"
    >
      <div className="relative w-24 h-24 mb-3">
        <svg
          className="w-full h-full -rotate-90 transform"
          viewBox="0 0 80 80"
        >
          {/* Background circle */}
          <circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="hsl(var(--secondary))"
            strokeWidth="6"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
            transition={{ 
              duration: 1.2, 
              delay: index * 0.1 + 0.2,
              ease: [0.16, 1, 0.3, 1]
            }}
          />
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Percentage text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: index * 0.1 + 0.6 }}
        >
          <span className="text-lg font-bold text-foreground">{percentage}%</span>
        </motion.div>
      </div>
      
      <h3 className="font-display font-semibold text-foreground text-center group-hover:text-primary transition-colors">
        {name}
      </h3>
      <span className="text-xs text-muted-foreground">{level}</span>
    </motion.div>
  );
};

export default CircularProgress;
