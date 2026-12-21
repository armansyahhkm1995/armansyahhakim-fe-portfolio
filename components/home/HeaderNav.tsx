"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/#transformations", label: "Projects" },
  { href: "/cro", label: "CRO Projects" },
  { href: "/articles", label: "Articles" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const cvUrl = "/Armansyah-Hakim-Resume.pdf";

export function HeaderNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-[var(--home-paper)]/90 px-6 backdrop-blur-md transition-colors md:px-12">
      <div className="mx-auto flex h-16 w-full max-w-350 items-center justify-between">
        {/* Identity */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 transition-opacity hover:opacity-80"
          aria-label="Armansyah Hakim Portfolio Homepage"
        >
          <span className="font-display text-xl tracking-tight sm:text-2xl">
            Armansyah Hakim
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-xs tracking-[0.1em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-85"
            aria-label="Resume / CV (opens in new tab)"
          >
            <span>Resume / CV</span>
            <span
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="font-mono text-xs">
              {mobileMenuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-border bg-[var(--home-paper)] px-6 py-6 lg:hidden animate-in fade-in slide-in-from-top-2 duration-200"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}