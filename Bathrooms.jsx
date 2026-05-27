import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const bathroomPackages = [
  {
    tier: "01",
    name: "Essential Bathroom",
    price: "$12,000",
    features: ["Vanity replacement", "New tapware & fixtures", "Tile refreshing", "Lighting upgrade", "Painting & sealing"],
  },
  {
    tier: "02",
    name: "Premium Bathroom",
    price: "$22,000",
    features: ["Custom vanity unit", "Floor-to-ceiling tiling", "Frameless glass shower", "Premium fixtures", "Heated towel rails"],
  },
  {
    tier: "03",
    name: "Luxury Bathroom",
    price: "$40,000",
    features: ["Bespoke stone finishes", "Freestanding bathtub", "Underfloor heating", "Smart fixtures", "Complete redesign"],
  },
];

export default function Bathrooms() {
  usePageMeta({
    title: "Bathroom Renovation Sydney | Modern Bathroom Specialists | MIC NSW",
    description: "Luxury bathroom renovations in Sydney with waterproofing, tiling, and high-end finishes. Specialists on the Northern Beaches and across Greater Sydney. Fixed-price quotes.",
    keywords: "bathroom renovation Sydney, bathroom renovation Northern Beaches, luxury bathroom Sydney, waterproofing bathroom NSW, MIC NSW bathroom",
  });
  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Our Services"
        title="Bathroom Renovations"
        description="Transform your bathroom into a sanctuary with premium materials and expert craftsmanship."
      />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                Expert Craftsmanship
              </p>
              <h2 className="text-3xl font-semibold text-anthracite tracking-tight mb-6">
                Bathrooms Designed For Comfort
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our bathroom renovations combine functionality with luxury. From waterproofing to final styling, every detail is handled by licensed professionals who take pride in their craft.
              </p>
              <ul className="space-y-4">
                {["Full waterproofing & compliance certification", "Premium tiling and stone work", "Custom vanities and cabinetry", "Professional plumbing throughout", "Project managed from start to finish"].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-sandstone mt-1 shrink-0" />
                    <span className="text-sm text-anthracite/80">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://media.base44.com/images/public/6a109ce14107bcd49881234c/a6e624c54_generated_2bb21207.png"
                alt="Luxury bathroom renovation Sydney"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bathroom Packages */}
      <section className="py-24 lg:py-32 bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Transparent Pricing</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-anthracite tracking-tight">
              Bathroom Renovation Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bathroomPackages.map((pkg, index) => (
              <div
                key={pkg.tier}
                className={`relative flex flex-col p-8 lg:p-10 border bg-white transition-all duration-300 ${
                  index === 1 ? "border-sandstone shadow-xl" : "border-border/60 hover:border-sandstone/40 hover:shadow-lg"
                }`}
              >
                {index === 1 && <div className="absolute top-0 left-0 right-0 h-1 bg-sandstone" />}
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sandstone mb-6">
                  {index === 1 ? "MOST POPULAR " : ""}TIER {pkg.tier}
                </span>
                <h3 className="text-2xl font-semibold text-anthracite">{pkg.name}</h3>
                <p className="text-sandstone text-lg font-semibold mt-2">Starting from {pkg.price}</p>
                <ul className="mt-8 space-y-3 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-sandstone mt-0.5 shrink-0" />
                      <span className="text-sm text-anthracite/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-8">
                  <Button className={`w-full rounded-none h-12 text-sm font-semibold tracking-wide ${
                    index === 1 ? "bg-sandstone hover:bg-sandstone/90 text-anthracite" : "bg-anthracite hover:bg-anthracite/90 text-white"
                  }`}>
                    Get a Free Quote
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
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