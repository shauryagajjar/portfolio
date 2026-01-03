import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";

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
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-hero-glow" />
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" 
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <motion.span 
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 bg-primary rounded-full" 
              />
              Student · Builder · Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-foreground mb-6 leading-tight tracking-tight"
          >
            <span className="text-gradient">Shaurya Gajjar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-foreground/90 mb-6 leading-relaxed max-w-3xl mx-auto"
          >
            I build practical tech products that turn ideas into{" "}
            <span className="text-gradient font-semibold">real-world solutions.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            Student developer building real projects across web development, AI concepts, and robotics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
              >
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/experience"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
              >
                <Briefcase size={18} />
                Experience
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-medium border border-border hover:bg-secondary/80 hover:border-primary/30 transition-all duration-300"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>
        </div>

      </section>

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
              <motion.div whileHover={{ x: 5 }}>
                <Link
                  to="/projects"
                  className="hidden md:inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  View all
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            </div>
          </SectionReveal>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.12}>
            {featuredProjects.map((project, index) => (
              <StaggerItem key={project.title}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  link={project.link}
                  index={index}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>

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
            <motion.div 
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-secondary to-accent/10 border border-border/50 p-8 md:p-12 text-center"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/20 rounded-full blur-3xl" 
              />
              
              <div className="relative z-10">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4"
                >
                  Let's Build Something Together
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="text-muted-foreground mb-8 max-w-lg mx-auto"
                >
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </motion.p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300"
                  >
                    Get in Touch
                    <ArrowRight size={18} />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
};

export default Index;
