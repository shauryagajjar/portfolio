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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard>
        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/60 to-card border border-border/50 p-6 transition-all duration-500 hover:border-primary/30">
          {/* Icon glow effect */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="mb-4 p-3 w-fit rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
              <Icon size={24} />
            </div>
            
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              {title}
            </h3>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default SkillCard;
