import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Sparkles } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";
import FloatingParticles from "@/components/ui/FloatingParticles";
import MagneticButton from "@/components/ui/MagneticButton";
import TextReveal from "@/components/ui/TextReveal";
import GradientBlob from "@/components/ui/GradientBlob";
import ParallaxSection from "@/components/ui/ParallaxSection";

const featuredProjects = [
  {
    title: "Budget Buddy",
    description: "A student-focused budgeting platform with interactive tools for financial literacy and money management.",
    tags: ["Web App", "Finance", "Education"],
    link: "https://budgetxbuddy.vercel.app",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
  },
  {
    title: "Crypto Basics",
    description: "Beginner-friendly platform explaining cryptocurrency and blockchain in simple, structured language.",
    tags: ["Education", "Crypto", "Web"],
    link: "https://cryptobasics.vercel.app",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
  },
  {
    title: "RoboFest 5.0",
    description: "AI Autonomous Driving Robot built with Raspberry Pi using Python and OpenCV for real-time navigation.",
    tags: ["Robotics", "AI", "Hardware"],
    link: undefined as unknown as string,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
  },
];

const Index = () => {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Monochrome gradient background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-hero-glow" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(ellipse at 20% 50%, hsl(var(--foreground) / 0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, hsl(var(--foreground) / 0.04) 0%, transparent 60%)",
            }}
          />
        </div>
        <FloatingParticles count={40} />
        
        <GradientBlob 
          className="top-1/4 left-1/4 opacity-20" 
          color1="hsl(var(--foreground) / 0.08)"
          color2="hsl(var(--foreground) / 0.03)"
          size="500px"
        />
        <GradientBlob 
          className="bottom-1/4 right-1/4 opacity-15" 
          color1="hsl(var(--foreground) / 0.06)"
          color2="hsl(var(--foreground) / 0.02)"
          size="400px"
        />
        
        {/* Animated grid pattern */}
        <motion.div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <motion.span 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(var(--primary) / 0.3)" }}
            >
              <motion.span 
                animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Sparkles size={14} />
              </motion.span>
              Student · Builder · Developer
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-foreground mb-6 leading-tight tracking-tight"
          >
            <TextReveal delay={0.2}>Shaurya Gajjar</TextReveal>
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
            <MagneticButton strength={0.4}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
                >
                  View Projects
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </Link>
              </motion.div>
            </MagneticButton>
            <MagneticButton strength={0.4}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/experience"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
                >
                  <Briefcase size={18} />
                  Experience
                </Link>
              </motion.div>
            </MagneticButton>
            <MagneticButton strength={0.4}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-medium border border-border hover:bg-secondary/80 hover:border-primary/30 transition-all duration-300"
                >
                  Contact Me
                </Link>
              </motion.div>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <ParallaxSection speed={0.2}>
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <div className="flex items-end justify-between mb-12">
                <div>
                  <motion.span 
                    className="text-primary text-sm font-medium uppercase tracking-widest mb-2 block"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    Featured Work
                  </motion.span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                    <TextReveal>Recent Projects</TextReveal>
                  </h2>
                </div>
                <MagneticButton>
                  <Link
                    to="/projects"
                    className="hidden md:inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    View all
                    <motion.span
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      <ArrowRight size={16} />
                    </motion.span>
                  </Link>
                </MagneticButton>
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
                    image={project.image}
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
      </ParallaxSection>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <FloatingParticles count={20} className="opacity-50" />
        <div className="max-w-4xl mx-auto relative z-10">
          <SectionReveal>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-3xl border border-border/30 p-8 md:p-12 text-center"
              style={{
                background: "linear-gradient(135deg, hsl(var(--foreground) / 0.03) 0%, hsl(var(--secondary)) 50%, hsl(var(--foreground) / 0.05) 100%)",
              }}
            >
              <GradientBlob 
                className="top-0 left-1/2 -translate-x-1/2 opacity-40" 
                size="300px"
              />
              
              <div className="relative z-10">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4"
                >
                  <TextReveal>Let's Build Something Together</TextReveal>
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
                <MagneticButton strength={0.5}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-[0_0_30px_-5px_hsl(var(--primary)/0.5)]"
                    >
                      Get in Touch
                      <ArrowRight size={18} />
                    </Link>
                  </motion.div>
                </MagneticButton>
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
};

export default Index;
