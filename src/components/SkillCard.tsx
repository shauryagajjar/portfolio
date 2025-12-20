import { motion } from "framer-motion";
import TiltCard from "./ui/TiltCard";
import { LucideIcon } from "lucide-react";

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

const SkillCard = ({ icon: Icon, title, description, index }: SkillCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      <TiltCard>
        <motion.div 
          whileHover={{ y: -6 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-card border border-border/50 p-6 transition-all duration-500 hover:border-primary/40 hover:shadow-[0_8px_40px_-15px_hsl(var(--primary)/0.3)]"
        >
          {/* Icon glow effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute -top-10 -right-10 w-40 h-40 bg-primary/15 rounded-full blur-3xl" 
          />
          
          {/* Bottom gradient line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary origin-left"
          />
          
          <div className="relative z-10">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="mb-4 p-3 w-fit rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-400"
            >
              <Icon size={24} />
            </motion.div>
            
            <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            
            <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground/70 transition-colors duration-300">
              {description}
            </p>
          </div>
        </motion.div>
      </TiltCard>
    </motion.div>
  );
};

export default SkillCard;
