import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail, CheckCircle } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto text-center">
            <SectionReveal>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 block">
                Contact
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
                Let's <span className="text-gradient">connect</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Have a project idea, question, or just want to say hi? I'd love to hear from you.
              </p>
            </SectionReveal>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="max-w-5xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <SectionReveal>
                <div className="rounded-2xl bg-card border border-border p-8">
                  <h2 className="font-display text-xl font-semibold text-foreground mb-8">
                    Send a Message
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Name
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.01 }}
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message
                      </label>
                      <motion.textarea
                        whileFocus={{ scale: 1.01 }}
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3.5 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground resize-none"
                        placeholder="Your message..."
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl btn-primary font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : isSubmitted ? (
                        <>
                          <CheckCircle size={18} />
                          Sent!
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </SectionReveal>

              {/* Contact Info */}
              <SectionReveal delay={0.1}>
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                      Other Ways to Connect
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Feel free to reach out through any of these platforms. I'm always open to discussing new projects, creative ideas, or opportunities.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { icon: Github, label: "GitHub", href: "#", description: "Check out my code" },
                      { icon: Linkedin, label: "LinkedIn", href: "#", description: "Let's connect professionally" },
                      { icon: Mail, label: "Email", href: "mailto:contact@shaurya.dev", description: "Direct communication" },
                    ].map((link, index) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-500 group"
                      >
                        <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                          <link.icon size={24} />
                        </div>
                        <div>
                          <h3 className="font-display font-semibold text-foreground">
                            {link.label}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {link.description}
                          </p>
                        </div>
                      </motion.a>
                    ))}
                  </div>

                  {/* Availability */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="font-display font-semibold text-foreground">
                        Currently Available
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Open to collaborations, internship opportunities, and interesting projects.
                    </p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Contact;