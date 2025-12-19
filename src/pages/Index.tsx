import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import SectionReveal from "@/components/ui/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import PageTransition from "@/components/layout/PageTransition";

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
        <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
        
        {/* Subtle dot pattern */}
        <div 
          className="absolute inset-0 opacity-[0.4]" 
          style={{
            backgroundImage: `radial-gradient(hsl(var(--muted-foreground) / 0.15) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }} 
        />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Sparkles size={16} className="animate-pulse" />
              Student · Builder · Developer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8 leading-[1.1] tracking-tight"
          >
            Hi, I'm{" "}
            <span className="text-gradient">Shaurya Gajjar</span>
          </motion.h1>

          <div className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-foreground/80 mb-8 leading-relaxed">
            <AnimatedText
              text="I build practical tech products that turn ideas into real-world solutions."
              delay={0.4}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Student developer building real projects across web development, AI concepts, and robotics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl btn-primary font-semibold text-base"
            >
              View Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-secondary text-foreground font-semibold border border-border hover:border-primary/30 hover:bg-secondary/80 transition-all duration-300"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="section-padding bg-gradient-to-b from-background to-secondary/30">
        <div className="max-w-6xl mx-auto">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
              <div>
                <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-3 block">
                  Featured Work
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  Recent Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="hidden md:inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 font-medium"
              >
                View all projects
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
            <div className="mt-12 text-center md:hidden">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-primary font-semibold"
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-border p-10 md:p-14 text-center">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-primary/10 rounded-full blur-[80px]" />
              
              <div className="relative z-10">
                <h2 className="font-display text-2xl md:text-4xl font-bold text-foreground mb-5">
                  Let's Build Something Together
                </h2>
                <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-lg">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl btn-primary font-semibold"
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