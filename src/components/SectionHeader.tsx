import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  titleStart: string;
  titleItalic: string;
  subtext: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function SectionHeader({
  eyebrow,
  titleStart,
  titleItalic,
  subtext,
  ctaLabel,
  ctaHref,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            {eyebrow}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl text-text-primary leading-[1.05] tracking-tight mb-4">
          {titleStart}{" "}
          <span className="font-display italic">{titleItalic}</span>
        </h2>
        <p className="text-sm md:text-base text-muted max-w-md">{subtext}</p>
      </div>

      {ctaLabel && ctaHref && (
        <a
          href={ctaHref}
          className="hidden md:inline-flex items-center gap-2 relative rounded-full text-sm px-6 py-3 border border-stroke bg-surface/40 text-text-primary hover:border-transparent transition-all gradient-ring"
        >
          {ctaLabel}
          <span>→</span>
        </a>
      )}
    </motion.div>
  );
}
