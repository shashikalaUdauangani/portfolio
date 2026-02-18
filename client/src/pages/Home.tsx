import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  Code, 
  Database, 
  Layout, 
  Smartphone,
  Terminal,
  Cpu,
  Mail,
  Phone,
  Github,
  Linkedin,
  Search,
  Palette,
  Globe,
  GitBranch,
  BarChart,
  Briefcase,
  GraduationCap
} from "lucide-react";

const skills = [
  { name: "Java", icon: Code, color: "text-red-600", category: "Languages" },
  { name: "PHP", icon: Terminal, color: "text-indigo-600", category: "Languages" },
  { name: "HTML/CSS", icon: Layout, color: "text-orange-500", category: "Languages" },
  { name: "JavaScript", icon: Cpu, color: "text-yellow-400", category: "Languages" },
  { name: "WordPress", icon: Globe, color: "text-blue-500", category: "Platforms" },
  { name: "OpenCart", icon: Smartphone, color: "text-blue-400", category: "Platforms" },
  { name: "SEO Optimization", icon: Search, color: "text-green-500", category: "Specialties" },
  { name: "Responsive Design", icon: Smartphone, color: "text-purple-500", category: "Specialties" },
  { name: "Git", icon: GitBranch, color: "text-orange-600", category: "Tools" },
  { name: "Google Analytics", icon: BarChart, color: "text-yellow-600", category: "Tools" },
  { name: "Canva", icon: Palette, color: "text-blue-400", category: "Tools" },
];

const projects = [
  {
    title: "E-Commerce Website",
    description: "Fully functional online store built with OpenCart, featuring a secure payment gateway and optimized for high performance. Achieved 35% improvement in site speed.",
    tags: ["OpenCart", "PHP", "MySQL", "E-commerce"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80"
  },
  {
    title: "Business Website",
    description: "Responsive events company website built on WordPress. Focused on conversion optimization, resulting in a 40% improvement in lead generation.",
    tags: ["WordPress", "SEO", "Responsive Design"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1454165833767-13a6ad07c4f6?w=800&q=80"
  },
  {
    title: "SEO Optimization Project",
    description: "Strategic SEO campaign that boosted Google ranking from page 5 to page 1 in just 3 months through comprehensive on-page SEO and content strategy.",
    tags: ["SEO", "Content Strategy", "Google Analytics"],
    demoUrl: "#",
    repoUrl: "#",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80"
  }
];

const experience = [
  {
    role: "Social Media Manager",
    company: "Digitus Holding (PVT) Ltd",
    period: "Jan 2026 – Present",
    description: "Managing digital presence and social media strategies."
  },
  {
    role: "Cloud Platform Coordinator",
    company: "Colombo Conferences (PVT) LTD",
    period: "2025 – Present",
    description: "Maintaining WordPress/OpenCart sites, coordinating Zoom & Microsoft Teams sessions."
  },
  {
    role: "Marketing Assistant Intern",
    company: "Jadetimes Media LLC (Remote, USA)",
    period: "Jul – Dec 2025",
    description: "Content updates, keyword research, on-page SEO, resulting in +25% traffic growth."
  },
  {
    role: "Marketing Assistant",
    company: "Re-Marketing (PVT) LTD",
    period: "2023 – 2024",
    description: "Assisted in marketing campaigns and client relations."
  }
];

const education = [
  {
    degree: "BSc Software Engineering",
    school: "Java Institute for Advanced Technology",
    period: "2022 – Present",
  },
  {
    degree: "Higher National Diploma in Event Management (NVQ Level 6-2)",
    school: "University College of Rathmalana",
    period: "2022 – Present",
  },
  {
    degree: "GCE Advanced Level (Mathematics Stream)",
    school: "R/Child Jesus National School",
    period: "2022",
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
                🚀 Junior Software Developer
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight font-heading">
                Hi, I'm <br />
                <span className="text-gradient">Shashikala Udayangani</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                A dedicated Junior Software Developer from Colombo, Sri Lanka. I specialize in building modern, responsive web applications and optimizing digital presence through SEO and strategic platforms.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-start text-sm text-muted-foreground">
                <a href="mailto:Udayangani.sh2000@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4" /> Udayangani.sh2000@gmail.com
                </a>
                <a href="tel:+94729807120" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" /> +94 72 980 7120
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <ScrollLink to="contact" smooth={true} duration={800}>
                  <Button size="lg" className="w-full sm:w-auto rounded-full shadow-lg shadow-primary/25">
                    Get in Touch
                  </Button>
                </ScrollLink>
                <div className="flex gap-4">
                  <a href="https://github.com/shashikalaUdauangani" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary/10 rounded-full hover:bg-primary/20 transition-colors">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://linkedin.com/in/shashikala-udayangani-1013b8247" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary/10 rounded-full hover:bg-primary/20 transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative"
            >
              <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full opacity-20 blur-2xl animate-pulse" />
                <div className="absolute inset-4 bg-card rounded-full border-4 border-background shadow-2xl overflow-hidden">
                   <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" 
                    alt="Shashikala Udayangani" 
                    className="w-full h-full object-cover"
                   />
                </div>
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
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">About Me</h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Results-oriented Junior Software Developer with a strong foundation in Java and web technologies. Experienced in maintaining E-commerce platforms (WordPress, OpenCart) and driving digital growth through SEO and social media strategies.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <p><span className="font-bold text-foreground">Languages:</span> Sinhala (Native), English (Intermediate)</p>
                  <p><span className="font-bold text-foreground">Leadership:</span> Former School Association President & Secretary</p>
                </div>
                <div className="space-y-2">
                  <p><span className="font-bold text-foreground">Location:</span> Colombo, Sri Lanka</p>
                  <p><span className="font-bold text-foreground">Interests:</span> Market Research, Digital Content Creation</p>
                </div>
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-8 font-heading">Skills & Expertise</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 bg-card rounded-xl border border-border flex flex-col items-center gap-2 text-center hover-elevate"
                  >
                    <skill.icon className={`w-6 h-6 ${skill.color}`} />
                    <span className="text-xs font-semibold">{skill.name}</span>
                    <span className="text-[10px] text-muted-foreground">{skill.category}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Professional Experience</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 p-6 bg-card rounded-2xl border border-border shadow-sm hover-elevate"
              >
                <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <span className="text-sm font-medium px-3 py-1 bg-secondary/10 rounded-full text-primary">{exp.period}</span>
                  </div>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Featured Projects</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Education</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          <div className="max-w-3xl mx-auto space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">{edu.degree}</h3>
                  <p className="text-muted-foreground">{edu.school}</p>
                  <p className="text-sm text-primary font-medium">{edu.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">Get in Touch</h2>
                <p className="text-lg text-muted-foreground">
                  I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="text-primary" />
                  <span>Udayangani.sh2000@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-primary" />
                  <span>+94 72 980 7120</span>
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
