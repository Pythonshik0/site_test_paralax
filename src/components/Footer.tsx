import { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";

const HLS_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

const SOCIALS = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "GitHub", href: "#" },
];

const MARQUEE_TEXT = "BUILDING THE FUTURE • ";

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);

  // HLS setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(HLS_SRC);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = HLS_SRC;
    }
    return () => {
      if (hls) hls.destroy();
    };
  }, []);

  // GSAP marquee
  useEffect(() => {
    if (!marqueeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden"
    >
      {/* Flipped background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent" />

      <div className="relative z-10">
        {/* Marquee */}
        <div className="overflow-hidden whitespace-nowrap py-6 mb-12">
          <div
            ref={marqueeRef}
            className="inline-flex font-display italic text-5xl md:text-7xl lg:text-8xl text-text-primary whitespace-nowrap will-change-transform"
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="px-4">
                {MARQUEE_TEXT}
              </span>
            ))}
            {/* duplicate set for seamless loop */}
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={`d-${i}`} className="px-4">
                {MARQUEE_TEXT}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center mb-20 md:mb-28">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-5">
            Let's work together
          </p>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-display italic text-text-primary mb-8 leading-tight">
            Have a project in mind?
          </h3>
          <a
            href="mailto:hello@michaelsmith.com"
            className="relative inline-flex items-center gap-2 rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg hover:bg-bg hover:text-text-primary transition-colors duration-300 hover:scale-105 will-change-transform gradient-ring"
          >
            hello@michaelsmith.com <span>↗</span>
          </a>
        </div>

        {/* Footer bar */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t border-stroke/60">
            <div className="flex flex-wrap items-center gap-5">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs text-muted hover:text-text-primary transition-colors uppercase tracking-[0.2em]"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-muted uppercase tracking-[0.2em]">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-70 animate-pulse-dot" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
              </span>
              Available for projects
            </div>

            <div className="text-xs text-muted/70">
              © 2026 Michael Smith
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
