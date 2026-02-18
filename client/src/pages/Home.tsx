import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Code, 
  Database, 
  Layout, 
  Smartphone,
  Terminal,
  Cpu
} from "lucide-react";

// Data
const skills = [
  { name: "React", icon: Code, color: "text-blue-500" },
  { name: "JavaScript", icon: Terminal, color: "text-yellow-400" },
  { name: "Tailwind CSS", icon: Layout, color: "text-cyan-400" },
  { name: "Replit", icon: Cpu, color: "text-orange-500" },
  { name: "Firebase", icon: Database, color: "text-yellow-500" },
  { name: "Responsive Design", icon: Smartphone, color: "text-purple-500" },
];

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online stores featuring real-time data visualization, inventory management, and sales reporting using Recharts and TanStack Query.",
    tags: ["React", "TypeScript", "Tailwind", "Recharts"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" // analytics dashboard
  },
  {
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates, drag-and-drop kanban boards, and team workspaces. Built with WebSocket integration for instant synchronization.",
    tags: ["React", "Firebase", "DnD Kit", "Authentication"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80" // productivity app
  },
  {
    title: "Travel Planner",
    description: "AI-powered travel itinerary generator that creates personalized trip plans based on user preferences. Integrates with maps and weather APIs for a seamless planning experience.",
    tags: ["React", "OpenAI API", "Google Maps", "Zustand"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80" // travel scenic
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-20 left-[10%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex-1 text-center md:text-left"
            >
              <div className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                🚀 Available for freelance work
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Hi, I'm <br />
                <span className="text-gradient">Shashikala</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                A passionate React & JavaScript Developer from Sri Lanka crafting beautiful, high-performance web experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <ScrollLink to="contact" smooth={true} duration={800}>
                  <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1">
                    Hire Me <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </ScrollLink>
                <ScrollLink to="projects" smooth={true} duration={800}>
                  <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-lg rounded-full border-2 hover:bg-secondary/10">
                    View Projects
                  </Button>
                </ScrollLink>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative"
            >
              <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-2xl animate-pulse" />
                <div className="absolute inset-4 bg-card rounded-full border-4 border-background shadow-2xl overflow-hidden">
                   {/* Placeholder for Profile Image */}
                   <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" 
                    alt="Shashikala" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                   />
                </div>
                
                {/* Floating Badges */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="absolute top-0 right-10 bg-card p-3 rounded-xl shadow-lg border border-border flex items-center gap-2"
                >
                  <Code className="w-6 h-6 text-primary" />
                  <span className="font-bold">React Dev</span>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-10 left-0 bg-card p-3 rounded-xl shadow-lg border border-border flex items-center gap-2"
                >
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-bold">Online</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a dedicated frontend developer with a keen eye for design and a love for clean code. Based in Sri Lanka, I specialize in building modern web applications using React and the latest web technologies.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey started with a curiosity for how things work on the web, which evolved into a career building scalable, user-friendly interfaces. I'm constantly learning and adapting to new tools to deliver the best possible solutions.
              </p>
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-8">My Tech Stack</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.1)" }}
                    className="p-4 bg-card rounded-xl border border-border shadow-sm flex flex-col items-center gap-3 text-center cursor-default transition-colors"
                  >
                    <skill.icon className={`w-8 h-8 ${skill.color}`} />
                    <span className="font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-muted-foreground text-lg">
              A selection of my recent work, featuring complex web applications and modern user interfaces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
                <p className="text-xl text-muted-foreground">
                  Have a project in mind or want to hire me? I'm currently open to new opportunities.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Call Me</p>
                    <p className="font-medium">+94 77 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Layout className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email Me</p>
                    <p className="font-medium">hello@shashikala.dev</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                    <Terminal className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">Colombo, Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
