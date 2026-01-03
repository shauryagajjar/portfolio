import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, Phone, ArrowUpRight, Sparkles } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shauryaxgajjar@gmail.com",
      href: "mailto:shauryaxgajjar@gmail.com",
      color: "from-primary to-accent",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 6354332119",
      href: "tel:+916354332119",
      color: "from-accent to-primary",
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/shaurya_gajjar_/", description: "Follow my journey" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/shaurya-gajjar-/", description: "Connect professionally" },
  ];

  return (
    <PageTransition>
      <div className="pt-32 pb-20 min-h-screen">
        {/* Hero Section */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto text-center">
            <SectionReveal>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
              >
                <Sparkles size={14} className="animate-pulse" />
                Available for opportunities
              </motion.div>
            </SectionReveal>
            
            <SectionReveal delay={0.1}>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Let's <span className="text-gradient">connect</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Have a project idea, question, or just want to say hi? I'd love to hear from you.
              </p>
            </SectionReveal>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto">
            {/* Primary Contact Cards */}
            <SectionReveal delay={0.2}>
              <StaggerContainer className="grid md:grid-cols-2 gap-6 mb-12" staggerDelay={0.15}>
                {contactInfo.map((info) => (
                  <StaggerItem key={info.label}>
                    <motion.a
                      href={info.href}
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/80 to-card border border-border/50 p-8 transition-all duration-500 hover:border-primary/50 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.3)] block"
                    >
                      {/* Gradient overlay on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                      
                      {/* Animated border glow */}
                      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 blur-sm" />
                      </div>
                      
                      <div className="relative z-10 flex items-start gap-5">
                        <motion.div
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 0.5 }}
                          className={`p-4 rounded-2xl bg-gradient-to-br ${info.color} text-primary-foreground shadow-lg`}
                        >
                          <info.icon size={28} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1 block">
                            {info.label}
                          </span>
                          <span className="font-display text-sm xs:text-base sm:text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 whitespace-nowrap">
                            {info.value}
                          </span>
                        </div>
                        <ArrowUpRight 
                          size={20} 
                          className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" 
                        />
                      </div>
                    </motion.a>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </SectionReveal>

            {/* Social Links */}
            <SectionReveal delay={0.3}>
              <div className="mb-12">
                <motion.h2 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="font-display text-lg font-semibold text-foreground mb-6 flex items-center gap-3"
                >
                  <motion.span 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="w-8 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full origin-left" 
                  />
                  Connect on Social
                </motion.h2>
                <StaggerContainer className="grid md:grid-cols-2 gap-4" staggerDelay={0.1}>
                  {socialLinks.map((link) => (
                    <StaggerItem key={link.label} type="slide">
                      <motion.a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 8 }}
                        className="group flex items-center gap-4 p-5 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:bg-secondary/80 transition-all duration-300"
                      >
                        <motion.div 
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                        >
                          <link.icon size={22} />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="font-display font-semibold text-foreground">
                            {link.label}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {link.description}
                          </p>
                        </div>
                        <ArrowUpRight 
                          size={18} 
                          className="text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" 
                        />
                      </motion.a>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </SectionReveal>

            {/* Availability Card */}
            <SectionReveal delay={0.4}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.01 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-secondary to-accent/10 border border-primary/20 p-8 md:p-10"
              >
                {/* Animated background elements */}
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" 
                />
                <motion.div 
                  animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" 
                />
                
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <span className="absolute inset-0 w-4 h-4 bg-green-500 rounded-full animate-ping opacity-75" />
                      <span className="relative block w-4 h-4 bg-green-500 rounded-full" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground mb-1">
                        Currently Available
                      </h3>
                      <p className="text-muted-foreground">
                        Open to collaborations, internship opportunities, and interesting projects.
                      </p>
                    </div>
                  </div>
                  
                  <motion.a
                    href="mailto:shauryaxgajjar@gmail.com"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="md:ml-auto px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-primary/25"
                  >
                    <Mail size={18} />
                    Get in Touch
                  </motion.a>
                </div>
              </motion.div>
            </SectionReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;
