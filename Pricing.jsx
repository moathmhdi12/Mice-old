import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";

const packages = {
  kitchen: [
    {
      tier: "Standard",
      price: "$15,000 – $25,000",
      timeline: "3–4 weeks",
      badge: null,
      features: ["Flat-pack or semi-custom cabinetry", "Laminate or engineered stone benchtop", "Standard tapware & sink", "Tile splashback", "Basic lighting package", "Licensed plumber & electrician"],
    },
    {
      tier: "Premium",
      price: "$25,000 – $45,000",
      timeline: "4–5 weeks",
      badge: "Most Popular",
      features: ["Custom-made cabinetry & joinery", "40mm stone or marble benchtop", "Designer tapware & undermount sink", "Feature splashback", "Pendant & recessed lighting", "Integrated appliances", "Project manager assigned"],
    },
    {
      tier: "Luxury",
      price: "$45,000+",
      timeline: "5–8 weeks",
      badge: "Premium",
      features: ["Fully bespoke joinery & cabinetry", "Premium stone (marble, Calacatta)", "European appliance suite (Miele/Gaggenau)", "Butler's pantry option", "Full smart-home integration", "Interior designer consultation", "Dedicated project manager"],
    },
  ],
  bathroom: [
    {
      tier: "Standard",
      price: "$10,000 – $18,000",
      timeline: "2–3 weeks",
      badge: null,
      features: ["Full waterproofing & compliance", "Floor & wall tiling", "Vanity & mirror", "Shower screen & tapware", "Toilet suite", "Licensed plumber & electrician"],
    },
    {
      tier: "Premium",
      price: "$18,000 – $35,000",
      timeline: "3–4 weeks",
      badge: "Most Popular",
      features: ["Large-format porcelain tiling", "Frameless glass shower", "Freestanding bath option", "Designer vanity & tapware", "Heated flooring", "Integrated lighting", "Project manager assigned"],
    },
    {
      tier: "Luxury",
      price: "$35,000+",
      timeline: "4–6 weeks",
      badge: "Premium",
      features: ["Full bespoke design", "Natural stone tiling", "Dual vanity & freestanding bath", "Smart shower & heated floors", "Steam room option", "Custom joinery & niches", "Dedicated project manager"],
    },
  ],
};

export default function Pricing() {
  usePageMeta({
    title: "Renovation Pricing Sydney — Kitchen & Bathroom Packages | MIC NSW",
    description: "Transparent, fixed-price kitchen and bathroom renovation packages in Sydney. Standard, Premium and Luxury tiers from $10,000. No hidden costs. Get a free quote.",
    keywords: "kitchen renovation cost Sydney, bathroom renovation price Sydney, renovation packages NSW, fixed price renovation, MIC NSW pricing",
  });
  const [tab, setTab] = useState("kitchen");
  const current = packages[tab];

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Transparent Pricing"
        title="Our Packages"
        description="Fixed-price packages with no hidden costs. Choose the tier that suits your vision and budget."
      />

      <section className="py-20 lg:py-28 bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Tab switcher */}
          <div className="flex items-center justify-center gap-3 mb-14">
            {["kitchen", "bathroom"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-8 py-3 text-sm font-semibold tracking-wide transition-all duration-200"
                style={{
                  border: "1.5px solid",
                  borderColor: tab === t ? "#121417" : "#E5E5E5",
                  background: tab === t ? "#121417" : "white",
                  color: tab === t ? "white" : "#121417",
                }}
              >
                {t === "kitchen" ? "Kitchen" : "Bathroom"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {current.map((pkg) => (
              <div
                key={pkg.tier}
                className={`relative bg-white border p-8 flex flex-col ${pkg.badge === "Most Popular" ? "border-sandstone shadow-xl" : "border-border/60"}`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sandstone text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1">
                    {pkg.badge}
                  </span>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-anthracite mb-1">{pkg.tier}</h3>
                  <p className="text-2xl font-bold text-sandstone">{pkg.price}</p>
                  <p className="text-xs text-muted-foreground mt-1">Est. timeline: {pkg.timeline}</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-anthracite/70">
                      <CheckCircle2 className="w-4 h-4 text-sandstone shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <Button className={`w-full rounded-none h-11 text-sm font-semibold tracking-wide ${pkg.badge === "Most Popular" ? "bg-sandstone hover:bg-sandstone/90 text-white" : "bg-anthracite hover:bg-anthracite/90 text-white"}`}>
                    Get a Quote <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-10">
            All prices are indicative. Final pricing provided in your free, fixed-price quote. Licence No. 393630C · ABN 51 665 533 282
          </p>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}