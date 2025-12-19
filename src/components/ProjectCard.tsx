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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <TiltCard>
        <div
          onClick={onClick}
          className="group relative overflow-hidden rounded-2xl bg-card border border-border p-6 cursor-pointer transition-all duration-500 hover:border-primary/40 hover:shadow-lg"
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                {title}
              </h3>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-foreground/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300">
              <span>View details</span>
              <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;