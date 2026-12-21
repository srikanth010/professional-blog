import { Github, Linkedin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="section scroll-mt-20 pb-24 pt-12 sm:pt-16">
      <p className="font-mono text-sm text-muted">
        Sr. AEM Tech Lead at Wyndham Hotels &amp; Resorts
      </p>
      <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.1] sm:text-6xl">
        I help big companies move off old AEM setups without breaking things
        for the people who use them.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        I&apos;ve worked on Adobe Experience Manager since 2018: Cisco, an agency,
        a bank, and now hotels. Most of that time went into migrations to AEM
        as a Cloud Service, multi-site setups, and keeping editors happy along
        the way.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href="#contact"
          className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
        >
          Email me
        </a>
        <a
          href="#experience"
          className="text-sm font-medium underline decoration-card-border underline-offset-4 transition-colors hover:decoration-foreground"
        >
          See my experience
        </a>
        <div className="flex items-center gap-4 text-muted">
          <a
            href="https://www.linkedin.com/in/srikanth-kanteti-94100317a/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://github.com/srikanth010"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
