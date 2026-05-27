import { Clock, CheckCircle } from "lucide-react";

const cases = [
  {
    title: "Complete Bathroom Renovation",
    suburb: "Bankstown",
    timeline: "10 Days",
    problem: "Outdated 1990s bathroom with failing waterproofing, cracked tiles and poor lighting.",
    solution: "Full strip-out, new waterproofing certification, premium porcelain tiles and custom vanity.",
    result: "Stunning modern bathroom delivered in 10 days — client listed property for $40K above estimate.",
    tag: "Bathroom",
  },
  {
    title: "Open-Plan Kitchen Renovation",
    suburb: "Parramatta",
    timeline: "3 Weeks",
    problem: "Closed galley kitchen cutting off natural light and family living areas.",
    solution: "Wall removed, custom island bench installed, engineered stone benchtops and Bosch appliances.",
    result: "Completely transformed open-plan living space. Family now entertaining weekly.",
    tag: "Kitchen",
  },
  {
    title: "Full Home Renovation",
    suburb: "Sutherland",
    timeline: "8 Weeks",
    problem: "1970s home needing full interior renovation before sale — 3 bedrooms, 2 bathrooms.",
    solution: "Coordinated kitchen, bathroom, flooring, painting and lighting across entire home.",
    result: "Sold $85K above reserve within 2 weeks of listing.",
    tag: "Full Home",
  },
];

export default function CaseStudies() {
  return (
    <section className="bg-white py-20 lg:py-28 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-anthracite leading-tight">
            Real Projects, <span className="text-sandstone">Real Results</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <div key={c.title} className="border border-border/60 overflow-hidden hover:border-sandstone hover:shadow-lg transition-all duration-300">
              <div className="bg-sandstone px-6 py-4 flex items-center justify-between">
                <span className="text-white text-xs font-bold tracking-widest uppercase">{c.tag}</span>
                <span className="flex items-center gap-1.5 text-white/80 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  {c.timeline}
                </span>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-semibold text-anthracite text-base">{c.title} — {c.suburb}</h3>
                {[
                  { label: "Problem", text: c.problem },
                  { label: "Solution", text: c.solution },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[10px] font-bold tracking-[2px] uppercase text-sandstone mb-1">{item.label}</p>
                    <p className="text-anthracite/65 text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
                <div className="bg-blueprint border border-border/60 rounded-sm p-3 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-sandstone mt-0.5 flex-shrink-0" />
                  <p className="text-anthracite text-sm font-medium leading-relaxed">{c.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}