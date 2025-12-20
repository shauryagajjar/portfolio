import { motion } from "framer-motion";
import { Globe, Cpu, Brain, FileCode, Terminal } from "lucide-react";
import SkillCard from "@/components/SkillCard";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";

const coreDomains = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Building responsive, user-friendly websites and web applications with modern frameworks and tools.",
  },
  {
    icon: Cpu,
    title: "Robotics",
    description: "Experimenting with hardware, Raspberry Pi, and IoT projects to understand physical computing.",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Exploring AI concepts and early-stage implementations to understand machine learning fundamentals.",
  },
];

const languagesTools = [
  { name: "HTML", level: "Intermediate" },
  { name: "CSS", level: "Intermediate" },
  { name: "JavaScript", level: "Learning" },
  { name: "Python", level: "Learning" },
  { name: "TypeScript", level: "Learning" },
  { name: "React", level: "Learning" },
  { name: "Tailwind CSS", level: "Intermediate" },
  { name: "Git", level: "Intermediate" },
];

const Skills = () => {
  return (
    <PageTransition>
      <div className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
                Skills
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Technical areas I'm{" "}
                <span className="text-gradient">exploring & building</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                As a student developer, I'm constantly learning and expanding my skillset through hands-on projects.
              </p>
            </SectionReveal>
          </div>
        </section>

        {/* Core Domains */}
        <section className="section-padding pt-0">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                Core Domains
              </h2>
            </SectionReveal>

            <div className="grid md:grid-cols-3 gap-6">
              {coreDomains.map((domain, index) => (
                <SkillCard
                  key={domain.title}
                  icon={domain.icon}
                  title={domain.title}
                  description={domain.description}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Languages & Tools */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                Languages & Tools
              </h2>
            </SectionReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languagesTools.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative overflow-hidden p-6 rounded-xl bg-gradient-to-br from-secondary/60 to-card border border-border/50 hover:border-primary/30 transition-all duration-300 text-center"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {skill.name}
                    </h3>
                    <span className="text-xs text-muted-foreground">
                      {skill.level}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Journey */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-secondary to-accent/5 border border-border/50 p-8 md:p-12">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                    Always Learning
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Technology evolves rapidly, and so do I. I'm currently deepening my knowledge in:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["React Ecosystem", "Python for AI", "API Development", "System Design"].map((topic, index) => (
                      <motion.span
                        key={topic}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                      >
                        {topic}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Skills;
