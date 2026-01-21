import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import TiltCard from "./ui/TiltCard";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
  onClick?: () => void;
  index: number;
}

const ProjectCard = ({ title, description, tags, link, image, onClick, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard>
        <div
          onClick={onClick}
          className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/80 to-card border border-border/50 cursor-pointer transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_40px_-15px_hsl(var(--primary)/0.3)]"
        >
          {/* Image preview */}
          {image && (
            <div className="relative h-48 overflow-hidden">
              <motion.img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
              {/* Shine effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
              />
            </div>
          )}

          {/* Placeholder for projects without images */}
          {!image && (
            <div className="relative h-32 overflow-hidden bg-gradient-to-br from-primary/10 via-secondary to-accent/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl font-display font-bold text-primary/20">
                  {title.charAt(0)}
                </div>
              </div>
              {/* Animated gradient overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/10 to-primary/5"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>
          )}

          {/* Content overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10 p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                {title}
              </h3>
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
              {description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-secondary text-muted-foreground">
                  +{tags.length - 3}
                </span>
              )}
            </div>

            <div className="flex items-center text-sm text-muted-foreground group-hover:text-primary transition-colors">
              <span>View details</span>
              <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;
