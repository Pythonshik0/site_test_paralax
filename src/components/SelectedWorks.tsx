import SectionHeader from "./SectionHeader";

interface Project {
  title: string;
  image: string;
  span: string;
  aspect: string;
}

const PROJECTS: Project[] = [
  {
    title: "Automotive Motion",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-7",
    aspect: "aspect-[16/11]",
  },
  {
    title: "Urban Architecture",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-5",
    aspect: "aspect-[16/11]",
  },
  {
    title: "Human Perspective",
    image:
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    span: "md:col-span-5",
    aspect: "aspect-[16/11]",
  },
  {
    title: "Brand Identity",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&w=1400&q=80",
    span: "md:col-span-7",
    aspect: "aspect-[16/11]",
  },
];

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          titleStart="Featured"
          titleItalic="projects"
          subtext="A selection of projects I've worked on, from concept to launch."
          ctaLabel="View all work"
          ctaHref="#"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className={`group relative ${p.span} ${p.aspect} bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer`}
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* halftone overlay */}
              <div className="absolute inset-0 halftone opacity-20 mix-blend-multiply pointer-events-none" />

              {/* hover veil */}
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-opacity duration-500" />

              {/* hover label */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 bg-white text-bg text-sm gradient-ring-static">
                  View —{" "}
                  <span className="font-display italic">{p.title}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
