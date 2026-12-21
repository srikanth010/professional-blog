"use client";

import { useEffect, useState } from "react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = navItems.map((item) => item.href.replace("#", ""));
    const onScroll = () => {
      let current = ids[0];
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = ids[i];
          break;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-card-border bg-background/95">
      <nav className="section flex h-16 items-center justify-between gap-4">
        <a href="#home" className="hidden font-serif text-xl sm:block">
          Srikanth Kanteti
        </a>
        <ul className="flex w-full items-center justify-between gap-1 text-sm sm:w-auto sm:gap-7 sm:text-base">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`block py-3 underline-offset-[6px] transition-colors hover:text-foreground ${
                    isActive ? "text-foreground underline decoration-accent" : "text-muted"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
