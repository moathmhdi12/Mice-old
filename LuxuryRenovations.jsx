import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const hallmarks = [
  "Bespoke joinery and custom cabinetry",
  "Premium natural stone — marble, Calacatta, travertine",
  "European appliance suites (Miele, Gaggenau, V-Zug)",
  "Smart home integration and automated lighting",
  "Freestanding baths and steam shower systems",
  "Imported large-format tile and stone flooring",
  "Interior designer collaboration available",
  "Dedicated senior project manager throughout",
];

const finishes = [
  { label: "Benchtops", value: "Calacatta Gold, Statuario Marble, book-matched stone" },
  { label: "Cabinetry", value: "Painted lacquer, fluted oak, and custom veneer profiles" },
  { label: "Tapware", value: "Brodware, Astra Walker, and Fantini collections" },
  { label: "Appliances", value: "Miele, Gaggenau, Sub-Zero, and Wolf" },
  { label: "Tiles", value: "Large-format porcelain, natural limestone, and travertine" },
  { label: "Lighting", value: "Architectural recessed, pendant, and automated dimming systems" },
];

export default function LuxuryRenovations() {
  usePageMeta({
    title: "Luxury Home Renovations Sydney | Premium Design & Build | MIC NSW",
    description: "High-end luxury home renovations in Sydney designed for modern and premium living spaces. Bespoke joinery, imported stone, European appliances. MIC NSW Licence 393630C.",
    keywords: "luxury renovation Sydney, luxury kitchen Sydney, high end bathroom renovation Sydney, premium home renovation NSW, bespoke renovation Sydney",
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Premium Living"
        title="Luxury Renovations Sydney"
        description="Bespoke design, premium materials, and flawless execution — for Sydney homeowners who demand the very best."
      />

      {/* Hero content */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">The MIC NSW Difference</p>
              <h2 className="text-3xl font-semibold text-anthracite tracking-tight mb-6">
                Where Craftsmanship Meets Precision
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our luxury renovation division is designed for clients who want more than a standard renovation. We work with the finest materials available in Australia and internationally — paired with tradespeople who have honed their craft over decades. Every detail is considered, every finish is deliberate.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From a single prestige kitchen to a complete luxury estate transformation, MIC NSW delivers projects that consistently exceed expectations and stand apart in Sydney's most discerning property market.
              </p>
              <ul className="space-y-3">
                {hallmarks.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-sandstone mt-1 shrink-0" />
                    <span className="text-sm text-anthracite/80">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&q=80"
                alt="Luxury renovation Sydney"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="py-20 lg:py-28 bg-anthracite">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Material Selection</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              Premium Finishes & Specifications
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
            {finishes.map((f) => (
              <div key={f.label} className="bg-anthracite p-8">
                <p className="text-sandstone text-xs font-semibold tracking-widest uppercase mb-2">{f.label}</p>
                <p className="text-white/70 text-sm leading-relaxed">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Ready to Begin</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-anthracite tracking-tight mb-6">
            Request a Luxury Renovation Consultation
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Our luxury projects begin with a private, no-obligation consultation at your property. We'll discuss your vision, review the space, and present a tailored proposal — at no cost to you.
          </p>
          <Link to="/contact">
            <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-8 h-12 text-sm font-semibold tracking-wide">
              Book a Private Consultation <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}