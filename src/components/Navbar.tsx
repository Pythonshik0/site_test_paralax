import { useEffect, useState } from "react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Resume", href: "#resume" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/40" : ""
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          className="group relative w-9 h-9 rounded-full flex items-center justify-center"
        >
          <span
            className="absolute inset-0 rounded-full accent-gradient-anim"
            style={{ padding: "1.5px" }}
          >
            <span className="block w-full h-full rounded-full bg-bg" />
          </span>
          <span className="relative font-display italic text-[13px] text-text-primary group-hover:scale-110 transition-transform">
            JA
          </span>
        </a>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        <div className="flex items-center">
          {LINKS.map((l) => {
            const isActive = active === l.label;
            return (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setActive(l.label)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
                  isActive
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <a
          href="#contact"
          className="relative group text-xs sm:text-sm rounded-full"
        >
          <span
            className="absolute pointer-events-none rounded-full accent-gradient-anim opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ inset: "-2px" }}
          />
          <span className="relative inline-flex items-center gap-1 bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-text-primary">
            Say hi <span className="text-[10px]">↗</span>
          </span>
        </a>
      </div>
    </nav>
  );
}
