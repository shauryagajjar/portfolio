import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import SectionReveal from "@/components/ui/SectionReveal";
import PageTransition from "@/components/layout/PageTransition";
import StaggerContainer from "@/components/ui/StaggerContainer";
import StaggerItem from "@/components/ui/StaggerItem";
import CategoryFilter from "@/components/ui/CategoryFilter";

interface Project {
  id: string;
  title: string;
  type: string;
  category: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  learned: string;
  tags: string[];
  link?: string;
  image?: string;
}

const projects: Project[] = [
  {
    id: "budget-buddy",
    title: "Budget Buddy",
    type: "Web Application",
    category: "Web",
    description: "A student-focused budgeting platform with interactive tools for financial literacy and money management.",
    longDescription: "Budget Buddy is a comprehensive web application designed specifically for students to understand and manage their finances. It features interactive tools, notes, and simulations that make learning about money management engaging and practical.",
    problem: "Many students struggle with basic financial literacy and have no practical tools to learn money management in an engaging way.",
    solution: "Created an interactive budgeting platform with student-centric design, featuring simulations, note-taking, and visual tools that make financial concepts accessible.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    learned: "Gained deep understanding of user-centric design principles and the importance of making complex topics accessible through good UX.",
    tags: ["Web App", "Finance", "Education"],
    link: "https://budgetxbuddy.vercel.app",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
  },
  {
    id: "crypto-basics",
    title: "Crypto Basics",
    type: "Educational Web Project",
    category: "Education",
    description: "Beginner-friendly platform explaining cryptocurrency and blockchain in simple, structured language.",
    longDescription: "An educational platform that breaks down complex cryptocurrency and blockchain concepts into digestible, beginner-friendly content. The focus is on clarity and structured learning paths.",
    problem: "Cryptocurrency concepts are often explained with too much jargon, making it inaccessible for beginners.",
    solution: "Built an education-first platform that explains complex ideas in simple language with clear content organization and visual aids.",
    techStack: ["HTML", "CSS", "JavaScript"],
    learned: "Learned how to simplify complex technical topics and organize content for optimal learning progression.",
    tags: ["Education", "Crypto", "Web"],
    link: "https://cryptobasics.vercel.app",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
  },
  {
    id: "managing-waste",
    title: "Managing Waste",
    type: "Educational Website",
    category: "Education",
    description: "A school project website focused on waste management, sustainability, and environmental practices.",
    longDescription: "A comprehensive educational website created as a school project, focusing on waste management awareness, sustainability practices, and responsible environmental behavior.",
    problem: "Lack of accessible, student-friendly resources about waste management and environmental responsibility.",
    solution: "Created a research-based educational website with purpose-driven design that makes environmental awareness engaging for students.",
    techStack: ["HTML", "CSS", "JavaScript"],
    learned: "Understood the importance of research-backed content and how design can drive awareness for important causes.",
    tags: ["School Project", "Environment", "Education"],
    link: "https://managingwaste.vercel.app",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&h=400&fit=crop",
  },
  {
    id: "indus-valley",
    title: "Indus Valley School Project",
    type: "Educational Website",
    category: "Education",
    description: "An interactive school project exploring the ancient Indus Valley Civilization with engaging content and visuals.",
    longDescription: "A comprehensive educational website created as a school project, focusing on the history, culture, and achievements of the ancient Indus Valley Civilization.",
    problem: "Historical topics can be dry and unengaging for students learning about ancient civilizations.",
    solution: "Built an interactive educational website with visually appealing design that makes learning about the Indus Valley Civilization engaging and memorable.",
    techStack: ["HTML", "CSS", "JavaScript"],
    learned: "Learned how to present historical information in an engaging way through good design and content structure.",
    tags: ["School Project", "History", "Education"],
    link: "https://indusvalleyproject.vercel.app/",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&h=400&fit=crop",
  },
  {
    id: "robofest",
    title: "RoboFest 5.0",
    type: "Robotics Project",
    category: "Robotics",
    description: "AI Autonomous Driving Robot built with Raspberry Pi using Python and OpenCV for real-time navigation.",
    longDescription: "Built an autonomous Raspberry Pi–based robot using Python and OpenCV that detects lanes, reads QR/ArUco signs, and makes real-time navigation decisions. Designed and integrated complete hardware–software system including motor control, sensors, and vision processing.",
    problem: "Building an autonomous robot that can navigate in real-time requires integrating complex hardware and software systems.",
    solution: "Developed a complete autonomous driving system with lane detection, sign recognition, and real-time decision making using computer vision and embedded systems.",
    techStack: ["Python", "OpenCV", "Raspberry Pi", "Computer Vision"],
    learned: "Gained hands-on experience with hardware-software integration, computer vision, and real-time embedded systems programming.",
    tags: ["Robotics", "AI", "Hardware"],
    link: undefined,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
  },
];

const labProjects = [
  { title: "Raspberry Pi Experiments", description: "Hardware projects and IoT experiments" },
  { title: "Python Scripts", description: "Automation and utility tools" },
  { title: "UI/UX Mockups", description: "Design explorations and prototypes" },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  // Extract unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(projects.map((p) => p.category))];
    return ["All", ...uniqueCategories];
  }, []);

  // Filter projects based on category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageTransition>
      <div className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="section-padding pt-0">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
                My Work
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Projects that demonstrate{" "}
                <span className="text-gradient">learning through building</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Each project represents a step in my journey — from solving real problems to exploring new technologies.
              </p>
            </SectionReveal>
          </div>
        </section>

        {/* Main Projects */}
        <section className="section-padding pt-0">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Featured Projects
              </h2>
            </SectionReveal>

            {/* Category Filter */}
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            {/* Projects Grid with AnimatePresence for filtering */}
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <ProjectCard
                      title={project.title}
                      description={project.description}
                      tags={project.tags}
                      link={project.link}
                      image={project.image}
                      index={index}
                      onClick={() => setSelectedProject(project)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty state */}
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-muted-foreground">No projects found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* Labs Section */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Labs & Experiments
              </h2>
              <p className="text-muted-foreground mb-8">
                Early builds and explorations that show my curiosity and continuous learning.
              </p>
            </SectionReveal>

            <StaggerContainer className="grid md:grid-cols-3 gap-4" staggerDelay={0.12}>
              {labProjects.map((project) => (
                <StaggerItem key={project.title} type="fade">
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <h3 className="font-display font-semibold text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border p-6 md:p-8"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors z-10"
                >
                  <X size={24} />
                </motion.button>

                {/* Modal Image */}
                {selectedProject.image && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative h-48 md:h-64 -mx-6 md:-mx-8 -mt-6 md:-mt-8 mb-6 overflow-hidden rounded-t-2xl"
                  >
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </motion.div>
                )}

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mb-6"
                >
                  <span className="text-primary text-sm font-medium mb-2 block">
                    {selectedProject.type}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {selectedProject.title}
                  </h2>
                  <p className="text-muted-foreground">
                    {selectedProject.longDescription}
                  </p>
                </motion.div>

                <StaggerContainer className="space-y-6" staggerDelay={0.1} delayChildren={0.2}>
                  <StaggerItem type="fade">
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-2">Problem</h3>
                      <p className="text-muted-foreground">{selectedProject.problem}</p>
                    </div>
                  </StaggerItem>

                  <StaggerItem type="fade">
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-2">Solution</h3>
                      <p className="text-muted-foreground">{selectedProject.solution}</p>
                    </div>
                  </StaggerItem>

                  <StaggerItem type="fade">
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-2">Tech Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech, i) => (
                          <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + i * 0.05 }}
                            whileHover={{ scale: 1.1 }}
                            className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </StaggerItem>

                  <StaggerItem type="fade">
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-2">What I Learned</h3>
                      <p className="text-muted-foreground">{selectedProject.learned}</p>
                    </div>
                  </StaggerItem>
                </StaggerContainer>

                {selectedProject.link && selectedProject.link !== "#" && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 pt-6 border-t border-border"
                  >
                    <motion.a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="inline-flex items-center gap-2 text-primary hover:underline"
                    >
                      View Live Project
                      <ExternalLink size={16} />
                    </motion.a>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
};

export default Projects;
