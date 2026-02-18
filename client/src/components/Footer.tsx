import { Github, Linkedin, ArrowUp } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/5 py-12 border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Shashikala</h3>
            <p className="text-sm text-muted-foreground">
              Built with React, TypeScript & Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-background rounded-full hover:bg-primary hover:text-white transition-all shadow-sm border border-border"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-background rounded-full hover:bg-primary hover:text-white transition-all shadow-sm border border-border"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <ScrollLink
            to="hero"
            smooth={true}
            duration={800}
            className="cursor-pointer group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Back to Top
            <span className="p-2 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
              <ArrowUp className="w-4 h-4" />
            </span>
          </ScrollLink>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          © {currentYear} Shashikala. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
