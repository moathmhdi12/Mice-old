import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

const scope = [
  "Structural layout changes and wall removal",
  "Complete kitchen renovation",
  "All bathroom renovations",
  "New flooring throughout — timber, tile, or carpet",
  "Full electrical and plumbing upgrades",
  "Painting, plastering and cornicing",
  "Custom joinery and built-in storage",
  "Outdoor areas, decking, and landscaping",
  "Dedicated project manager from start to finish",
];

const steps = [
  { n: "01", title: "Initial Consultation", desc: "We visit your home, assess the full scope, and discuss your vision, timeline, and budget in detail." },
  { n: "02", title: "Design & Fixed Quote", desc: "A comprehensive fixed-price quote covering every trade and every room — no provisional sums." },
  { n: "03", title: "Approvals & Scheduling", desc: "We handle any required DA or CDC applications and build a detailed project schedule before breaking ground." },
  { n: "04", title: "Construction", desc: "Our licensed trades work sequentially through your home, with your project manager on-site daily." },
  { n: "05", title: "Handover", desc: "Defects inspection, compliance certificates, warranties, and a full walkthrough before final payment." },
];

export default function FullHouseRenovation() {
  usePageMeta({
    title: "Full House Renovation Sydney | Complete Home Transformation | MIC NSW",
    description: "Complete home renovation services in Sydney from planning to construction by licensed builders. Fixed-price, fully managed full house renovations. Get a free quote.",
    keywords: "full house renovation Sydney, complete home renovation NSW, house renovation Sydney, licensed builder Sydney, MIC NSW full renovation",
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Complete Transformations"
        title="Full House Renovation Sydney"
        description="End-to-end home transformations managed by a single dedicated team. One contract, one builder, zero stress."
      />

      {/* Intro */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80"
                alt="Full house renovation Sydney"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">What's Included</p>
              <h2 className="text-3xl font-semibold text-anthracite tracking-tight mb-6">
                Every Room. Every Trade. One Team.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                A full house renovation with MIC NSW means you deal with one point of contact for your entire project. We coordinate all trades — structural, electrical, plumbing, tiling, joinery, painting — on a single fixed-price contract. Whether you're transforming a period terrace in the Inner West or a coastal home on the Northern Beaches, our licensed team delivers premium results on time and on budget.
              </p>
              <ul className="space-y-3">
                {scope.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-sandstone mt-1 shrink-0" />
                    <span className="text-sm text-anthracite/80">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">How It Works</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-anthracite tracking-tight">
              Our Full Renovation Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="bg-white border border-border/60 p-6">
                <span className="text-3xl font-bold text-sandstone/30 block mb-3">{s.n}</span>
                <h3 className="text-base font-semibold text-anthracite mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing guide */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Indicative Pricing</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-anthracite tracking-tight mb-6">
            What Does a Full House Renovation Cost in Sydney?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
            Full house renovation costs in Sydney vary significantly by scope, property size, and finish level. As a general guide: a standard 3-bedroom home renovation ranges from $80,000 to $150,000, while premium or heritage renovations typically range from $150,000 to $400,000+. Every MIC NSW project is priced on a fixed-price basis — contact us for a free, detailed on-site quote.
          </p>
          <Link to="/contact">
            <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-8 h-12 text-sm font-semibold tracking-wide">
              Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}