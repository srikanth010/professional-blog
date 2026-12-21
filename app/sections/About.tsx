"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useReducedMotion } from "@/app/hooks/useReducedMotion";

type TileKey = "aem" | "work" | "location" | "mindset" | "default";

const COMPANIES: Record<
  TileKey,
  { src: string; name: string; caption: string }
> = {
  aem: {
    src: "/assets/wyndham.png",
    name: "Wyndham Hotels & Resorts",
    caption: "AEM as a Cloud Service, 50+ brand locales",
  },
  work: {
    src: "/assets/maark.png",
    name: "MAARK",
    caption: "Agency work across several clients",
  },
  location: {
    src: "/assets/ewb.png",
    name: "East West Bank",
    caption: "Banking sites on AEM 6.5",
  },
  mindset: {
    src: "/assets/cisco.png",
    name: "Cisco",
    caption: "Site migrations on cisco.com",
  },
  default: {
    src: "/assets/skillvoice.png",
    name: "SkillVoice",
    caption: "Where it started",
  },
};

const tile =
  "rounded-lg border border-card-border bg-card p-5 transition-colors duration-200 hover:border-accent/50 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

// Logos sit on white because several are dark marks that disappear on the dark page.
function LogoSurface({
  src,
  alt,
  className = "",
  imgClassName = "max-h-full max-w-full",
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-md bg-[#f4f2ec] p-5 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={600}
        height={600}
        className={`h-auto w-auto object-contain ${imgClassName}`}
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}

export function About() {
  const [activeTile, setActiveTile] = useState<TileKey | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const current = COMPANIES[activeTile ?? "default"];

  const interactiveProps = (key: TileKey) => ({
    onMouseEnter: () => setActiveTile(key),
    onMouseLeave: () => setActiveTile(null),
    onFocus: () => setActiveTile(key),
    onBlur: () => setActiveTile(null),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActiveTile(activeTile === key ? null : key);
      }
    },
    tabIndex: 0,
    role: "button" as const,
  });

  return (
    <section id="about" className="section scroll-mt-20 pb-24">
      <h2 className="mb-8 border-t border-card-border pt-10 font-serif text-3xl sm:text-4xl">
        About
      </h2>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-[9rem_auto_9rem]">
        {/* Name tile, mobile only */}
        <article className="rounded-lg border border-card-border bg-card p-5 md:hidden">
          <h3 className="font-serif text-2xl leading-tight">Srikanth Kanteti</h3>
          <p className="mt-2 text-xs text-muted">Sr. AEM Tech Lead at Wyndham</p>
        </article>

        {/* Logo tile, mobile only */}
        <article className="overflow-hidden rounded-lg border border-card-border md:hidden">
          <LogoSurface
            src={current.src}
            alt={current.name}
            className="aspect-square h-full w-full"
            imgClassName="max-h-[70%] max-w-[80%]"
          />
        </article>

        {/* Name tile, desktop */}
        <article className="hidden flex-col justify-center rounded-lg border border-card-border bg-card p-6 md:flex">
          <h3 className="font-serif text-3xl leading-tight">Srikanth Kanteti</h3>
          <p className="mt-2 font-mono text-xs text-muted">
            Sr. AEM Tech Lead at Wyndham
          </p>
        </article>

        <article
          {...interactiveProps("aem")}
          className={`${tile} col-span-2 row-span-1`}
        >
          <h3 className="font-semibold">AEM</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Most of my career has been AEM as a Cloud Service: MSM and Live
            Copy across 50+ locales, Dispatcher caching, OSGi services, and
            authoring setups that global teams can actually work with.
          </p>
        </article>

        <article
          {...interactiveProps("work")}
          className={`${tile} col-span-1 row-span-2 md:col-start-3 md:row-start-2`}
        >
          <h3 className="font-semibold">Outside AEM</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            I build small tools with React, Next.js and GraphQL, mostly to save
            content teams time. Lately I&apos;ve been trying LLMs and MCP on
            side projects, including the chat at the top of this page.
          </p>
          <p className="mt-4 font-mono text-xs text-muted">
            React · TypeScript · GraphQL · LLMs · MCP
          </p>
        </article>

        <article
          {...interactiveProps("location")}
          className={`${tile} col-span-1 row-span-1 h-full min-h-36 overflow-hidden p-0`}
        >
          <LogoSurface
            src={COMPANIES.location.src}
            alt={COMPANIES.location.name}
            className="h-full w-full"
            imgClassName="max-h-[60%] w-full max-w-[88%]"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </article>

        <article
          {...interactiveProps("mindset")}
          className={`${tile} col-span-1 row-span-2 md:col-start-1 md:row-start-2`}
        >
          <h3 className="font-semibold">How I work</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            I&apos;d rather ship steady, boring releases than clever ones. A lot
            of my work has been moving teams from older AEM versions to AEMaaCS
            without making life harder for editors or engineers.
          </p>
          <LogoSurface
            src={COMPANIES.mindset.src}
            alt={COMPANIES.mindset.name}
            className="mt-4 h-28 w-full"
            imgClassName="max-h-full w-full max-w-[80%]"
          />
        </article>

        {/* Center logo, swaps with the hovered tile; desktop only */}
        <article className="relative col-start-2 row-start-2 hidden aspect-square overflow-hidden rounded-lg border border-card-border bg-card md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className="absolute inset-0 flex flex-col p-3"
            >
              <LogoSurface
                src={current.src}
                alt={current.name}
                className="min-h-0 flex-1"
                imgClassName="max-h-[70%] max-w-[80%]"
                sizes="(min-width: 768px) 33vw"
                priority
              />
              <div className="px-1 pt-3 text-center">
                <p className="text-xs font-semibold leading-tight">{current.name}</p>
                <p className="mt-0.5 text-[11px] leading-tight text-muted">
                  {current.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </section>
  );
}
