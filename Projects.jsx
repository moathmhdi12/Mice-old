import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import LazyImage from "@/components/LazyImage";
import { useState } from "react";

const projects = [
  { type: "kitchen", title: "Mosman Kitchen Transformation", desc: "Custom stone benchtops, integrated Miele appliances and bespoke joinery.", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" },
  { type: "bathroom", title: "Balmoral Ensuite Retreat", desc: "Frameless glass shower, freestanding bath and designer tapware.", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80" },
  { type: "kitchen", title: "Neutral Bay Open-Plan Kitchen", desc: "Waterfall island bench, pendant lighting and soft-close cabinetry.", img: "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?w=800&q=80" },
  { type: "bathroom", title: "Manly Master Bathroom", desc: "Large-format porcelain tiles, heated floors and concealed cistern.", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80" },
  { type: "full_home", title: "Cremorne Full Home Renovation", desc: "Complete structural redesign — kitchen, bathrooms, living and outdoor.", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" },
  { type: "kitchen", title: "Hunters Hill Butler's Pantry", desc: "Scullery with stone benchtops, wine storage and integrated lighting.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" },
  { type: "full_home", title: "Kirribilli Period Home Renewal", desc: "Restoring heritage character with modern finishes throughout.", img: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80" },
  { type: "bathroom", title: "Crows Nest Spa Bathroom", desc: "Dual vanity, brushed nickel accents and hydro in-floor heating.", img: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80" },
];

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Kitchens", value: "kitchen" },
  { label: "Bathrooms", value: "bathroom" },
  { label: "Full Home", value: "full_home" },
];

export default function Projects() {
  usePageMeta({
    title: "Renovation Projects Gallery Sydney | MIC NSW",
    description: "Browse MIC NSW's portfolio of completed kitchen and bathroom renovation projects across Sydney's finest homes. Premium craftsmanship, proven results.",
    keywords: "renovation projects Sydney, kitchen renovation gallery, bathroom renovation portfolio, Sydney home renovation, MIC NSW projects",
  });
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? projects : projects.filter((p) => p.type === active);

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Our Work"
        title="Projects"
        description="A curated selection of completed renovation projects across Sydney's finest homes."
      />

      <section className="bg-white border-b border-border/50 sticky top-16 lg:top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center gap-3 overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className="whitespace-nowrap text-sm font-medium tracking-wide px-5 py-2 transition-all duration-200 flex-shrink-0"
              style={{
                border: "1.5px solid",
                borderColor: active === f.value ? "#121417" : "#E5E5E5",
                background: active === f.value ? "#121417" : "transparent",
                color: active === f.value ? "#FFFFFF" : "#121417",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-blueprint py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((project) => (
              <div key={project.title} className="group relative overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                  <LazyImage src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-semibold tracking-[2px] uppercase text-sandstone">{project.type.replace("_", " ")}</span>
                  <h3 className="text-base font-semibold text-anthracite mt-1 mb-1.5 leading-tight">{project.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}