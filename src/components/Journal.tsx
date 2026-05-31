import SectionHeader from "./SectionHeader";
import { motion } from "framer-motion";

interface Entry {
  title: string;
  image: string;
  read: string;
  date: string;
}

const ENTRIES: Entry[] = [
  {
    title: "On building calm interfaces in noisy systems",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80",
    read: "4 min read",
    date: "May 12, 2026",
  },
  {
    title: "Motion as a first-class design citizen",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
    read: "6 min read",
    date: "Apr 28, 2026",
  },
  {
    title: "Designing for the in-between states",
    image:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80",
    read: "3 min read",
    date: "Apr 04, 2026",
  },
  {
    title: "A small case for slower software",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=400&q=80",
    read: "5 min read",
    date: "Mar 22, 2026",
  },
];

export default function Journal() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Journal"
          titleStart="Recent"
          titleItalic="thoughts"
          subtext="Short essays and field notes from ongoing work."
          ctaLabel="View all"
          ctaHref="#"
        />

        <div className="flex flex-col gap-4">
          {ENTRIES.map((e, i) => (
            <motion.a
              key={e.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="group flex items-center gap-4 sm:gap-6 p-4 bg-surface/30 hover:bg-surface border border-stroke rounded-[40px] sm:rounded-full transition-colors"
            >
              <img
                src={e.image}
                alt={e.title}
                loading="lazy"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg text-text-primary truncate group-hover:translate-x-1 transition-transform">
                  {e.title}
                </h3>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted">
                  <span>{e.read}</span>
                  <span className="w-1 h-1 rounded-full bg-muted/50" />
                  <span>{e.date}</span>
                </div>
              </div>
              <span className="hidden sm:inline-block text-muted group-hover:text-text-primary transition-colors pr-4">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
