import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap gap-2 mb-8"
    >
      {categories.map((category, index) => {
        const isActive = activeCategory === category;
        
        return (
          <motion.button
            key={category}
            onClick={() => onCategoryChange(category)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
              isActive
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary border border-border/50"
            }`}
          >
            {/* Active background */}
            {isActive && (
              <motion.div
                layoutId="activeCategoryBg"
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            
            {/* Text */}
            <span className="relative z-10">{category}</span>
            
            {/* Glow effect for active */}
            {isActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 rounded-full bg-primary/30 blur-md -z-10"
              />
            )}
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default CategoryFilter;
