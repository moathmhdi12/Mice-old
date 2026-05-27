import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ image, title, category }) {
  return (
    <div className="group relative overflow-hidden cursor-pointer">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(to top, rgba(18,20,23,0.7), transparent)" }} />
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
        <p className="text-sandstone text-xs font-semibold tracking-[0.15em] uppercase">{category}</p>
        <div className="flex items-center justify-between mt-1">
          <h3 className="text-white text-lg font-semibold tracking-tight">{title}</h3>
          <ArrowUpRight className="w-5 h-5 text-sandstone" />
        </div>
      </div>
    </div>
  );
}