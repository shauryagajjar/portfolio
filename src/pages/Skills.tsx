import { motion } from "framer-motion";
import { Globe, Cpu, Brain } from "lucide-react";
import SkillCard from "@/components/SkillCard";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";
import SkillProgressBar from "@/components/ui/SkillProgressBar";
import CircularProgress from "@/components/ui/CircularProgress";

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

            <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerDelay={0.15}>
              {coreDomains.map((domain, index) => (
                <StaggerItem key={domain.title}>
                  <SkillCard
                    icon={domain.icon}
                    title={domain.title}
                    description={domain.description}
                    index={index}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Languages & Tools - Progress Bars */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                Languages & Tools
              </h2>
            </SectionReveal>

            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              {languagesTools.map((skill, index) => (
                <SkillProgressBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Circular Progress View */}
        <section className="section-padding pt-0">
          <div className="max-w-5xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
                Proficiency Overview
              </h2>
            </SectionReveal>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {languagesTools.map((skill, index) => (
                <CircularProgress
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  index={index}
                />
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
                  <StaggerContainer className="flex flex-wrap gap-3" staggerDelay={0.1} delayChildren={0.2}>
                    {["React Ecosystem", "Python for AI", "API Development", "System Design"].map((topic) => (
                      <StaggerItem key={topic} type="scale">
                        <motion.span
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium cursor-default"
                        >
                          {topic}
                        </motion.span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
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
