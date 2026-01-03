import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import SectionReveal from "@/components/ui/SectionReveal";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";
import kochiCertificate from "@/assets/kochi-certificate.jpeg";
import robofestCertificate from "@/assets/robofest-certificate.jpeg";

const experiences = [
  {
    event: "Malaysia Entrepreneurship Bootcamp",
    location: "Malaysia",
    date: "Month, Year",
    description:
      "Participated in an international entrepreneurship bootcamp focused on innovation, startups, and business strategy. Learned idea validation, teamwork, pitching fundamentals, and how to approach real-world problems with a business mindset.",
    images: [],
  },
  {
    event: "Kochi Entrepreneurship Bootcamp",
    location: "Kochi, India",
    date: "Month, Year",
    description:
      "Took part in an entrepreneurship bootcamp centered on problem identification, solution development, and presentation skills. Strengthened communication, critical thinking, and confidence in presenting ideas.",
    images: [kochiCertificate],
  },
  {
    event: "Robofest",
    location: "Gujarat, India",
    date: "Month, Year",
    description:
      "Competed in a robotics competition focused on autonomous robot challenges. Worked on lane following and obstacle avoidance, developing strong logical thinking, programming skills, and teamwork under competitive conditions.",
    images: [robofestCertificate],
  },
];

const Experience = () => {
  return (
    <PageTransition>
      <section className="min-h-screen pt-32 pb-20 px-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <SectionReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6"
              >
                <Briefcase className="w-8 h-8 text-primary" />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4"
              >
                Experience
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-muted-foreground text-lg max-w-2xl mx-auto"
              >
                Key events and programs that have shaped my professional journey.
              </motion.p>
            </div>
          </SectionReveal>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line with gradient */}
            <motion.div 
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20 md:-translate-x-1/2 hidden md:block origin-top" 
            />

            <StaggerContainer staggerDelay={0.2} delayChildren={0.3}>
              {experiences.map((exp, index) => (
                <StaggerItem key={index} type="fade">
                  <motion.div
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className={`relative mb-12 md:mb-16 ${
                      index % 2 === 0 ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                    }`}
                  >
                    {/* Timeline Dot with pulse animation */}
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.2, type: "spring" }}
                      className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-primary border-4 border-background md:-translate-x-1/2 hidden md:block"
                    >
                      <span className="absolute inset-0 w-full h-full bg-primary rounded-full animate-ping opacity-20" />
                    </motion.div>

                    {/* Card */}
                    <motion.div 
                      whileHover={{ y: -5, scale: 1.01 }}
                      transition={{ duration: 0.3 }}
                      className="card-glass rounded-2xl p-6 md:p-8 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                    >
                      {/* Event Name */}
                      <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-4">
                        {exp.event}
                      </h3>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 mb-4">
                        <motion.div 
                          whileHover={{ x: 3 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>{exp.location}</span>
                        </motion.div>
                        <motion.div 
                          whileHover={{ x: 3 }}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{exp.date}</span>
                        </motion.div>
                      </div>

                      {/* Description */}
                      <p className="text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Images */}
                      {exp.images && exp.images.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-3">
                          {exp.images.map((img, imgIndex) => (
                            <motion.img
                              key={imgIndex}
                              src={img}
                              alt={`${exp.event} certificate ${imgIndex + 1}`}
                              className="rounded-lg w-full max-w-sm object-cover border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                              initial={{ opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 }}
                              whileHover={{ scale: 1.03, rotate: 1 }}
                              onClick={() => window.open(img, '_blank')}
                            />
                          ))}
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Experience;
