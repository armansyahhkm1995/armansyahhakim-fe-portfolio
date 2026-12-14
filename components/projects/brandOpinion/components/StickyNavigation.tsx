"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "01 Context" },
  { id: "friction", label: "02 Complication" },
  { id: "mitigation", label: "03 Mitigation" },
  { id: "mechanism", label: "04 Forks & Decisions" },
  { id: "output", label: "05 Craft & Prototype" },
  { id: "impact", label: "06 Status" },
] as const;

type NavSectionId = (typeof NAV_ITEMS)[number]["id"];

const NAV_HEIGHT = 58;

export default function StickyNavigation() {
  const [activeSection, setActiveSection] = useState<NavSectionId>(
    NAV_ITEMS[0].id,
  );
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ id }) =>
      document.getElementById(id),
    ).filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        const currentSection = visibleSections[0];
        if (currentSection) {
          setActiveSection(currentSection.target.id as NavSectionId);
        }
      },
      {
        root: null,
        rootMargin: `-${NAV_HEIGHT}px 0px -55% 0px`,
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId: number | null = null;

    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress =
        scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, currentProgress)));
      frameId = null;
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToSection = (id: NavSectionId) => {
    const section = document.getElementById(id);
    if (!section) return;
    const targetPosition =
      section.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top: targetPosition, behavior: "smooth" });
    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <nav
      aria-label="Case study navigation"
      className="fixed inset-x-0 top-0 z-50 w-full bg-[var(--cs-color-bg)]"
    >
      <div className="mx-auto flex h-[58px] max-w-[1440px] items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--cs-color-text-primary)] transition-opacity hover:opacity-70"
        >
          ← Brand Opinion
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`cursor-pointer font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  isActive
                    ? "font-semibold text-[var(--cs-color-accent)]"
                    : "text-[var(--cs-color-text-muted)] hover:text-[var(--cs-color-text-primary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="font-mono text-xs uppercase tracking-wider text-[var(--cs-color-text-primary)] md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle section menu"
        >
          {menuOpen ? "Close" : "Sections"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--cs-color-border)] bg-[var(--cs-color-bg)] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left font-mono text-xs uppercase tracking-wider text-[var(--cs-color-text-secondary)]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[var(--cs-color-border)]"
      >
        <div
          className="h-full bg-[var(--cs-color-accent)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </nav>
  );
}
