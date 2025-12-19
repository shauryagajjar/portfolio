import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center md:items-start gap-2"
          >
            <span className="font-display text-xl font-bold text-foreground">
              Shaurya Gajjar
            </span>
            <span className="text-sm text-muted-foreground">
              Student · Builder · Developer
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex items-center gap-2"
          >
            {[
              { icon: Github, href: "#", label: "GitHub" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Mail, href: "/contact", label: "Email" },
            ].map((social) => (
              <Link
                key={social.label}
                to={social.href}
                className="p-3 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </Link>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary transition-colors duration-300">Home</Link>
            <Link to="/about" className="hover:text-primary transition-colors duration-300">About</Link>
            <Link to="/projects" className="hover:text-primary transition-colors duration-300">Projects</Link>
            <Link to="/skills" className="hover:text-primary transition-colors duration-300">Skills</Link>
            <Link to="/contact" className="hover:text-primary transition-colors duration-300">Contact</Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 pt-8 border-t border-border text-center"
        >
          <p className="text-sm text-muted-foreground">
            Designed & built by <span className="text-gradient font-semibold">Shaurya Gajjar</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;