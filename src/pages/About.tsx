import { motion } from "framer-motion";
import { Code, Lightbulb, Rocket, Wrench } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";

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
              <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 block">
                About Me
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-10 leading-[1.1] tracking-tight">
                Student developer with a passion for{" "}
                <span className="text-gradient">building real things</span>
              </h1>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm Shaurya Gajjar, a school student and self-driven tech builder who enjoys learning by building real projects. Rather than focusing solely on theory, I prefer getting my hands dirty with actual code and hardware.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My journey in technology spans across web development, robotics, and early-stage AI concepts. I'm currently at a student level, balancing my studies while actively working on projects that challenge me to grow.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I design and build websites, work on student-focused educational tech projects, and experiment with hardware using platforms like Raspberry Pi. For me, the most exciting part of technology is turning abstract ideas into working products.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Values/Approach Section */}
        <section className="section-padding bg-gradient-to-b from-background to-secondary/30">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <div className="text-center mb-16">
                <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 block">
                  My Approach
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  How I Work & Learn
                </h2>
              </div>
            </SectionReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-500"
                >
                  <div className="mb-5 p-3 w-fit rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <value.icon size={24} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Learning Method Section */}
        <section className="section-padding">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <div className="relative overflow-hidden rounded-3xl bg-card border border-border p-10 md:p-14">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full blur-[80px]" />
                
                <div className="relative z-10">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
                    How I Learn
                  </h2>
                  <ul className="space-y-5">
                    {[
                      "Project-based learning — I learn best by building actual projects",
                      "Experimenting and iterating — Failure is part of the process",
                      "Improving UI/UX through feedback — Every critique makes me better",
                      "Building real things instead of only studying concepts",
                    ].map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="flex items-start gap-4"
                      >
                        <span className="mt-2.5 w-2 h-2 rounded-full bg-primary shrink-0" />
                        <span className="text-muted-foreground text-lg">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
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