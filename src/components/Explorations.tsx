import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Item {
  src: string;
  rotate: number;
}

const LEFT: Item[] = [
  {
    src: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=640&q=80",
    rotate: -3,
  },
  {
    src: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&w=640&q=80",
    rotate: 4,
  },
  {
    src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=640&q=80",
    rotate: -2,
  },
];

const RIGHT: Item[] = [
  {
    src: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=640&q=80",
    rotate: 3,
  },
  {
    src: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=640&q=80",
    rotate: -4,
  },
  {
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=640&q=80",
    rotate: 2,
  },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // pin the center text for the whole scroll length
      ScrollTrigger.create({
        trigger: sectionRef.current!,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current!,
        pinSpacing: false,
      });

      // parallax columns
      gsap.fromTo(
        leftColRef.current,
        { y: 200 },
        {
          y: -200,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current!,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rightColRef.current,
        { y: -150 },
        {
          y: 300,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current!,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative min-h-[300vh] bg-bg overflow-hidden"
      >
        {/* Layer 1: pinned center */}
        <div
          ref={contentRef}
          className="absolute inset-x-0 top-0 h-screen flex items-center justify-center z-10 pointer-events-none"
        >
          <div className="text-center max-w-xl px-6">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Explorations
              </span>
              <span className="w-8 h-px bg-stroke" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary mb-5 leading-[1.05]">
              Visual <span className="font-display italic">playground</span>
            </h2>
            <p className="text-sm md:text-base text-muted mb-8">
              Quick experiments and visual studies — the offcuts that don't
              always make it into a project.
            </p>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 relative rounded-full text-sm px-6 py-3 border border-stroke bg-surface/40 text-text-primary hover:border-transparent transition-all gradient-ring"
            >
              See on Dribbble <span>↗</span>
            </a>
          </div>
        </div>

        {/* Layer 2: parallax columns */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-12 pt-[20vh]">
          <div className="grid grid-cols-2 gap-12 md:gap-40">
            <div ref={leftColRef} className="flex flex-col gap-16 md:gap-32">
              {LEFT.map((item, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setLightbox(item.src)}
                  className="block aspect-square max-w-[320px] w-full rounded-2xl overflow-hidden border border-stroke shadow-2xl shadow-black/40 hover:scale-[1.03] transition-transform"
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
            <div
              ref={rightColRef}
              className="flex flex-col gap-16 md:gap-32 mt-32 md:mt-48 items-end"
            >
              {RIGHT.map((item, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setLightbox(item.src)}
                  className="block aspect-square max-w-[320px] w-full rounded-2xl overflow-hidden border border-stroke shadow-2xl shadow-black/40 hover:scale-[1.03] transition-transform"
                  style={{ transform: `rotate(${item.rotate}deg)` }}
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt=""
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
