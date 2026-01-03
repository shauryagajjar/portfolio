import { motion } from "framer-motion";
import { Code, Lightbulb, Rocket, Wrench } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";

const values = [
  {
    icon: Code,
    title: "Builder-First",
    description: "I believe in learning by doing. Every project is an opportunity to grow and understand technology deeper.",
  },
  {
    icon: Lightbulb,
    title: "Curious Mind",
    description: "Always exploring new technologies and ideas. From web development to robotics, I enjoy the discovery process.",
  },
  {
    icon: Rocket,
    title: "Practical Focus",
    description: "I prioritize real-world applications over theory alone. Building things that work and solve actual problems.",
  },
  {
    icon: Wrench,
    title: "Continuous Improvement",
    description: "Every project teaches me something new. I iterate, get feedback, and constantly refine my approach.",
  },
];

const About = () => {
  return (
    <PageTransition>
      <div className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
                About Me
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight">
                Student developer with a passion for{" "}
                <span className="text-gradient">building real things</span>
              </h1>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="prose prose-lg prose-invert max-w-none">
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-muted-foreground leading-relaxed mb-6"
                >
                  I'm Shaurya Gajjar, a school student and self-driven tech builder who enjoys learning by building real projects. Rather than focusing solely on theory, I prefer getting my hands dirty with actual code and hardware.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-lg text-muted-foreground leading-relaxed mb-6"
                >
                  My journey in technology spans across web development, robotics, and early-stage AI concepts. I'm currently at a student level, balancing my studies while actively working on projects that challenge me to grow.
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-muted-foreground leading-relaxed"
                >
                  I design and build websites, work on student-focused educational tech projects, and experiment with hardware using platforms like Raspberry Pi. For me, the most exciting part of technology is turning abstract ideas into working products.
                </motion.p>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Values/Approach Section */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <div className="text-center mb-16">
                <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
                  My Approach
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  How I Work & Learn
                </h2>
              </div>
            </SectionReveal>

            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.12}>
              {values.map((value) => (
                <StaggerItem key={value.title}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="group h-full p-6 rounded-2xl bg-gradient-to-br from-secondary/60 to-card border border-border/50 hover:border-primary/30 transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="mb-4 p-3 w-fit rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                    >
                      <value.icon size={24} />
                    </motion.div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Learning Method Section */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/5 via-secondary to-accent/5 border border-border/50 p-8 md:p-12">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                    How I Learn
                  </h2>
                  <StaggerContainer className="space-y-4" staggerDelay={0.12} delayChildren={0.2}>
                    {[
                      "Project-based learning — I learn best by building actual projects",
                      "Experimenting and iterating — Failure is part of the process",
                      "Improving UI/UX through feedback — Every critique makes me better",
                      "Building real things instead of only studying concepts",
                    ].map((item, index) => (
                      <StaggerItem key={index} type="slide">
                        <motion.li
                          whileHover={{ x: 8 }}
                          className="flex items-start gap-3 list-none"
                        >
                          <motion.span 
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                            className="mt-2 w-2 h-2 rounded-full bg-primary shrink-0" 
                          />
                          <span className="text-muted-foreground">{item}</span>
                        </motion.li>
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

export default About;
