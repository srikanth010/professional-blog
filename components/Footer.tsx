import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-card-border py-8">
      <div className="section flex flex-col items-center gap-4 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Srikanth Kanteti</p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/srikanth010"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/srikanth-kanteti-94100317a/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
