"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Perks", href: "#perks" },
  { label: "Who Can Apply", href: "#who" },
  { label: "Timeline", href: "#timeline" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md py-3" : "bg-background py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between gap-6">
        <a href="#home" className="font-bold text-lg tracking-tight">
          FAN<span className="text-red">FEST</span> 2026
        </a>

        <nav className="hidden md:flex items-center gap-8 ml-auto mr-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#apply"
          className="hidden md:inline-flex items-center justify-center rounded-full bg-red px-6 py-2.5 text-sm font-bold text-white hover:bg-red-dim transition-colors"
        >
          Apply Now
        </a>

        <button
          className="md:hidden p-2 -mr-2"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="md:hidden mt-4 border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-2 flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 border-b border-border text-sm font-medium text-muted hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setMenuOpen(false)}
              className="my-4 inline-flex items-center justify-center rounded-full bg-red px-6 py-3 text-sm font-bold text-white"
            >
              Apply Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
