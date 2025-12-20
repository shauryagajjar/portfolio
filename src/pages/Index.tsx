import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import PageTransition from "@/components/layout/PageTransition";
import GlowingOrb from "@/components/ui/GlowingOrb";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { useRef } from "react";

const featuredProjects = [
  {
    title: "Budget Buddy",
    description: "A student-focused budgeting platform with interactive tools for financial literacy and money management.",
    tags: ["Web App", "Finance", "Education"],
    link: "#",
  },
  {
    title: "Crypto Basics",
    description: "Beginner-friendly platform explaining cryptocurrency and blockchain in simple, structured language.",
    tags: ["Education", "Crypto", "Web"],
    link: "#",
  },
  {
    title: "Managing Waste",
    description: "Educational website focused on sustainability and responsible environmental practices.",
    tags: ["School Project", "Environment", "Education"],
    link: "https://managingwaste.vercel.app",
  },
];

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <PageTransition>
      {/* Hero Section */}
      <motion.section 
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated background orbs */}
        <GlowingOrb size="xl" color="primary" className="top-1/4 -left-32" delay={0} />
        <GlowingOrb size="lg" color="accent" className="bottom-1/4 -right-20" delay={1} />
        <GlowingOrb size="md" color="mixed" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0.5} />
        
        {/* Animated grid pattern */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.02 }}
          transition={{ duration: 2 }}
          className="absolute inset-0" 
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/80" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium backdrop-blur-sm">
              <Sparkles size={14} className="animate-pulse" />
              Student · Builder · Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-foreground mb-6 leading-tight tracking-tight"
          >
            <span className="text-gradient-animated">Shaurya Gajjar</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-foreground/90 mb-6 leading-relaxed max-w-3xl mx-auto"
          >
            I build practical tech products that turn ideas into{" "}
            <span className="text-gradient font-semibold">real-world solutions.</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Student developer building real projects across web development, AI concepts, and robotics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticButton>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium transition-all duration-500 hover:shadow-[0_0_40px_-5px_hsl(var(--primary)/0.6)] hover:scale-105"
              >
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-medium border border-border transition-all duration-500 hover:bg-secondary/80 hover:border-primary/30 hover:scale-105"
              >
                Contact Me
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
            <ChevronDown size={20} className="animate-bounce-subtle" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Featured Projects Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-primary text-sm font-medium uppercase tracking-widest mb-2 block">
                  Featured Work
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  Recent Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="hidden md:inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                View all
                <ArrowRight size={16} />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={project.tags}
                link={project.link}
                index={index}
              />
            ))}
          </div>

          <SectionReveal delay={0.3}>
            <div className="mt-10 text-center md:hidden">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-primary font-medium"
              >
                View all projects
                <ArrowRight size={16} />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <SectionReveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-secondary to-accent/10 border border-border/50 p-8 md:p-12 text-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/20 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Let's Build Something Together
                </h2>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300"
                >
                  Get in Touch
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
};

export default Index;
