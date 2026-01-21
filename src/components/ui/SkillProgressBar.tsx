import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SkillProgressBarProps {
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

const levelToColor: Record<string, string> = {
  "Beginner": "from-orange-500 to-orange-400",
  "Learning": "from-blue-500 to-cyan-400",
  "Intermediate": "from-primary to-accent",
  "Advanced": "from-green-500 to-emerald-400",
  "Expert": "from-purple-500 to-pink-400",
};

const SkillProgressBar = ({ name, level, index }: SkillProgressBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const percentage = levelToPercentage[level] || 50;
  const gradientColors = levelToColor[level] || "from-primary to-accent";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-foreground group-hover:text-primary transition-colors">
          {name}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{level}</span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            className="text-sm font-semibold text-primary"
          >
            {percentage}%
          </motion.span>
        </div>
      </div>
      
      <div className="relative h-3 bg-secondary/50 rounded-full overflow-hidden border border-border/30">
        {/* Animated fill */}
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${gradientColors}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ 
            duration: 1, 
            delay: index * 0.1 + 0.2,
            ease: [0.16, 1, 0.3, 1]
          }}
        />
        
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          animate={isInView ? { x: "500%" } : { x: "-100%" }}
          transition={{
            duration: 1.5,
            delay: index * 0.1 + 0.8,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
};

export default SkillProgressBar;
