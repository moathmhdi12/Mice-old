import ProjectCard from "./ProjectCard";

const projects = [
  {
    image: "https://media.base44.com/images/public/6a109ce14107bcd49881234c/a3be26eda_generated_b5f98454.png",
    title: "Mosman Kitchen Renovation",
    category: "Kitchen",
  },
  {
    image: "https://media.base44.com/images/public/6a109ce14107bcd49881234c/637445d5b_generated_569d2479.png",
    title: "Bondi Bathroom Transformation",
    category: "Bathroom",
  },
  {
    image: "https://media.base44.com/images/public/6a109ce14107bcd49881234c/f338e45d1_generated_153c605c.png",
    title: "Neutral Bay Kitchen Redesign",
    category: "Kitchen",
  },
  {
    image: "https://media.base44.com/images/public/6a109ce14107bcd49881234c/9af2b0821_generated_3585a2dc.png",
    title: "Double Bay Ensuite Renovation",
    category: "Bathroom",
  },
];

export default function ProjectsGallery() {
  return (
    <section className="py-24 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Our Portfolio
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-anthracite tracking-tight">
              Recent Renovation Projects
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg text-base">
              High-end renovation projects completed across Sydney.
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}