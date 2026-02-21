import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

const nameText = "Shaurya Gajjar";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.3 },
  },
};

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2400;
    const interval = 20;
    const step = 100 / (duration / interval);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return next;
      });
    }, interval);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Gradient mesh background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-40"
          style={{
            background: "radial-gradient(circle at 20% 30%, hsl(var(--foreground) / 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 70%, hsl(var(--foreground) / 0.08) 0%, transparent 50%)",
          }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Name */}
        <motion.div
          className="flex flex-wrap justify-center font-display text-4xl sm:text-5xl md:text-7xl font-bold text-foreground"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ perspective: 800 }}
        >
          {nameText.split("").map((char, i) => (
            <motion.span
              key={i}
              variants={letterVariants}
              className="inline-block origin-bottom"
              style={{ transformStyle: "preserve-3d" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>

        {/* Progress bar with gradient */}
        <div className="mt-10 w-72 sm:w-96 relative">
          <div className="h-[2px] rounded-full bg-muted/50 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, hsl(var(--foreground) / 0.3), hsl(var(--foreground)))",
              }}
            />
          </div>
          {/* Glow dot at progress tip */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-foreground"
            style={{
              left: `${progress}%`,
              boxShadow: "0 0 12px hsl(var(--foreground) / 0.4)",
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>

        {/* Percentage */}
        <motion.span
          className="mt-4 text-xs font-mono text-muted-foreground tracking-[0.3em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {Math.round(progress).toString().padStart(3, "0")}
        </motion.span>

        {/* Tagline */}
        <motion.p
          className="mt-8 text-muted-foreground text-xs tracking-[0.4em] uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Student · Builder · Developer
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Preloader;
