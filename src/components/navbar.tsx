"use client";

import { useEffect, useState } from "react";
import { Menu, SunMoon, X } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { portfolio } from "@/config/portfolio";

const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { toggleTheme } = useTheme();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ["home", "about", "skills", "projects", "experience", "contact"].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav-shell">
      <nav className="container-shell flex h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="monogram" aria-label="Go to home">BR.</a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const id = link.toLowerCase();
            return (
              <a key={id} href={`#${id}`} className={`nav-link ${active === id ? "nav-link-active" : ""}`}>
                {link}
              </a>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
            <SunMoon size={17} />
          </button>
          <a className="resume-button hidden sm:inline-flex" href={portfolio.resumeUrl} download>Resume</a>
          <button className="icon-button md:hidden" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mobile-menu md:hidden">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
          <a href={portfolio.resumeUrl} download>Download resume</a>
        </div>
      )}
    </header>
  );
}
