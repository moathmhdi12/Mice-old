import { useState } from "react";
import { UtensilsCrossed, Bath } from "lucide-react";

const processes = {
  kitchen: [
    {
      step: "01",
      title: "Free On-Site Consultation",
      desc: "Our project manager visits your home to assess the existing kitchen, discuss your design preferences, and understand your lifestyle needs. We take detailed measurements and note any structural, plumbing, or electrical considerations that may affect the build.",
    },
    {
      step: "02",
      title: "Design & Fixed-Price Quote",
      desc: "We prepare a detailed design concept and a fully itemised, fixed-price quote covering cabinetry, benchtops, appliances, tiling, plumbing, electrical, and all labour. No provisional sums — every cost is locked in writing before you commit.",
    },
    {
      step: "03",
      title: "Material Selection",
      desc: "Once the quote is approved, we guide you through material and finish selections — cabinetry profiles, stone benchtop slabs, tapware, splashback tiles, and handles. Our team coordinates all supplier orders and confirms lead times before scheduling the build.",
    },
    {
      step: "04",
      title: "Demolition & Preparation",
      desc: "Our team carefully removes the existing kitchen, including cabinetry, benchtops, and appliances. Electrical and plumbing rough-in work is completed at this stage, including any required upgrades to service locations, power circuits, or gas connections.",
    },
    {
      step: "05",
      title: "Cabinetry & Joinery Installation",
      desc: "Custom or semi-custom cabinetry is installed by our specialist joiners, followed by overhead cabinets, pantry units, and any integrated storage solutions. All joinery is levelled, scribed to walls, and inspected before benchtops are templated.",
    },
    {
      step: "06",
      title: "Benchtops, Splashback & Appliances",
      desc: "Stone benchtops are templated on-site after cabinetry is set, then fabricated and installed. Splashback tiling or glass is completed, followed by appliance installation, final plumbing connections (sink, dishwasher, gas), and electrical fit-off.",
    },
    {
      step: "07",
      title: "Final Finishing & Handover",
      desc: "We complete all painting touch-ups, install hardware and lighting, and conduct a thorough defects inspection. You receive a walkthrough of your completed kitchen, all compliance certificates, and warranty documentation before final payment.",
    },
  ],
  bathroom: [
    {
      step: "01",
      title: "Free On-Site Consultation",
      desc: "Our project manager inspects your bathroom, discusses your renovation goals, and assesses existing waterproofing, plumbing, and tile conditions. We identify any structural concerns, drainage limitations, or compliance requirements relevant to your specific space.",
    },
    {
      step: "02",
      title: "Design & Fixed-Price Quote",
      desc: "We prepare a fully itemised fixed-price quote covering demolition, waterproofing, tiling, vanity, shower, bath, tapware, electrical, and all labour. You'll know the exact total cost before signing — no hidden extras, no provisional sums.",
    },
    {
      step: "03",
      title: "Tile & Fixture Selection",
      desc: "We guide you through selecting floor and wall tiles, vanity, shower screen style, tapware, bath (if applicable), toilet suite, and accessories. Selections are confirmed and all materials ordered well in advance to avoid delays during the build.",
    },
    {
      step: "04",
      title: "Demolition & Strip-Out",
      desc: "Existing tiles, fixtures, vanity, and fittings are carefully removed. The space is stripped back to the substrate, and existing waterproofing membranes are fully removed. Plumbing rough-in work is completed, including any relocations to shower, toilet, or vanity positions.",
    },
    {
      step: "05",
      title: "Waterproofing & Compliance",
      desc: "Licensed waterproofing is applied to all wet areas in compliance with Australian Standard AS 3740. This is a critical hold point — waterproofing must cure for the required period before any tiling proceeds. A waterproofing inspection and sign-off is completed at this stage.",
    },
    {
      step: "06",
      title: "Tiling & Screeding",
      desc: "Floor screeding is completed to ensure correct falls to the drain, followed by floor and wall tiling. Large-format tiles, feature walls, niches, and any heated floor elements are installed at this stage. Grouting and silicone sealing complete the tiling phase.",
    },
    {
      step: "07",
      title: "Fixture Installation & Handover",
      desc: "Vanity, shower screen, bath, tapware, toilet, heated towel rail, mirrors, and accessories are installed. Electrical fit-off including lighting, exhaust fans, and any heated floor thermostats is completed. A full defects inspection is conducted before handover with all certificates and warranties provided.",
    },
  ],
};

const tabs = [
  { key: "kitchen", label: "Kitchen Renovation", icon: UtensilsCrossed },
  { key: "bathroom", label: "Bathroom Renovation", icon: Bath },
];

export default function RenovationProcess() {
  const [active, setActive] = useState("kitchen");
  const steps = processes[active];

  return (
    <section className="py-14 sm:py-16 md:py-20 lg:py-24 bg-blueprint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Step by Step</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-anthracite tracking-tight">
            Our Renovation Process
          </h2>
          <p className="text-anthracite/50 text-sm mt-4 max-w-xl mx-auto leading-relaxed">
            A transparent, structured process so you always know what's happening — and what's next.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className="flex items-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200"
                style={{
                  border: "1.5px solid",
                  borderColor: active === t.key ? "#C1A57B" : "rgba(18,20,23,0.15)",
                  background: active === t.key ? "#C1A57B" : "transparent",
                  color: active === t.key ? "#121417" : "rgba(18,20,23,0.6)",
                }}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border/50">
           {steps.map((s, i) => (
             <div key={s.step} className="bg-white p-7 relative">
               {/* Connector dot */}
               <div className="flex items-center gap-3 mb-4">
                 <span className="text-3xl font-bold text-sandstone/30 leading-none">{s.step}</span>
                 {i < steps.length - 1 && (
                   <div className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border" />
                 )}
               </div>
               <h3 className="text-base font-semibold text-anthracite mb-3 leading-snug">{s.title}</h3>
               <p className="text-sm text-anthracite/60 leading-relaxed">{s.desc}</p>
             </div>
           ))}
         </div>
      </div>
    </section>
  );
}