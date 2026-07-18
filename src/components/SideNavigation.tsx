"use client";

import { useTheme } from "@/components/ThemeProvider";


interface SectionLink {
  id: string;
  label: string;
}


const NAV_SECTIONS: SectionLink[] = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];


export default function SideNavigation() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed right-6 md:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4 items-end">
      {NAV_SECTIONS.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="group flex items-center gap-3 text-on-background-muted hover:text-accent transition-colors duration-200"
        >
          <span className="font-mono text-body-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {section.label}
          </span>
          <span className="w-4 h-4 rounded-full border border-on-background-muted group-hover:bg-accent group-hover:border-accent transition-all duration-200" />
        </a>
      ))}
      
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="group flex items-center gap-3 text-on-background-muted hover:text-accent transition-colors duration-200 mt-2 pt-2 border-t border-border-subtle"
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        <span className="font-mono text-body-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {theme === "light" ? "Dark" : "Light"}
        </span>
        <span className="w-4 h-4 rounded-full border border-on-background-muted group-hover:bg-accent group-hover:border-accent transition-all duration-200">
          {theme === "light" ? (
            <svg className="w-full h-full text-accent" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9c-.44-.06-.9-.1-1.36-.1z"/>
            </svg>
          ) : (
            <svg className="w-full h-full text-accent" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12,2 14.52,5.92 19.07,4.93 18.08,9.48 22,12 18.08,14.52 19.07,19.07 14.52,18.08 12,22 9.48,18.08 4.93,19.07 5.92,14.52 2,12 5.92,9.48 4.93,4.93 9.48,5.92"/>
              <circle cx="12" cy="12" r="6.6"/>
            </svg>
          )}
        </span>
      </button>
    </nav>
  );
}