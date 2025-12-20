import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import TiltCard from "./ui/TiltCard";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  onClick?: () => void;
  index: number;
}

const ProjectCard = ({ title, description, tags, link, onClick, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      <TiltCard>
        <motion.div
          onClick={onClick}
          whileHover={{ y: -8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/80 to-card border border-border/50 p-6 cursor-pointer transition-all duration-500 hover:border-primary/40 hover:shadow-[0_8px_50px_-15px_hsl(var(--primary)/0.4)]"
        >
          {/* Animated gradient overlay */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" 
          />
          
          {/* Shimmer effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <motion.h3 
                className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300"
              >
                {title}
              </motion.h3>
              {link && (
                <motion.a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={18} />
                </motion.a>
              )}
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6 group-hover:text-foreground/70 transition-colors duration-300">
              {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag, tagIndex) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300"
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            <motion.div 
              className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors duration-300"
            >
              <span>View details</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={16} className="ml-2" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;
