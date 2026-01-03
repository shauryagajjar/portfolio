import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
import { 
  staggerItemVariants, 
  staggerItemFadeVariants, 
  staggerItemScaleVariants,
  staggerItemSlideVariants 
} from "./StaggerContainer";

type AnimationType = "default" | "fade" | "scale" | "slide";

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  type?: AnimationType;
  customVariants?: Variants;
}

const getVariants = (type: AnimationType): Variants => {
  switch (type) {
    case "fade":
      return staggerItemFadeVariants;
    case "scale":
      return staggerItemScaleVariants;
    case "slide":
      return staggerItemSlideVariants;
    default:
      return staggerItemVariants;
  }
};

const StaggerItem = ({ 
  children, 
  className = "",
  type = "default",
  customVariants,
}: StaggerItemProps) => {
  return (
    <motion.div
      variants={customVariants || getVariants(type)}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default StaggerItem;
