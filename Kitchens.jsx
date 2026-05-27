import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import PricingSection from "@/components/home/PricingSection";
import CTASection from "@/components/home/CTASection";
import { Check } from "lucide-react";

const features = [
  "Custom cabinetry designed and built to your specifications",
  "Premium stone, marble, and engineered benchtops",
  "Professional plumbing and electrical work included",
  "Designer lighting and splashback installation",
  "Full project management from concept to completion",
  "Licensed and insured tradespeople on every project",
];

export default function Kitchens() {
  usePageMeta({
    title: "Kitchen Renovation Sydney | Modern & Luxury Kitchen Design | MIC NSW",
    description: "Custom kitchen renovation services in Sydney with modern design, premium finishes, and expert installation. Fixed-price quotes. Licence 393630C.",
    keywords: "kitchen renovation Sydney, custom kitchen Sydney, luxury kitchen renovation NSW, kitchen designer Sydney, MIC NSW kitchen",
  });
  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Our Services"
        title="Kitchen Renovations"
        description="From cosmetic refreshes to complete luxury redesigns, we deliver stunning kitchens tailored to Sydney homes."
      />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://media.base44.com/images/public/6a109ce14107bcd49881234c/f05f210f4_generated_5f156c09.png"
                alt="Luxury kitchen renovation Sydney"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                What We Deliver
              </p>
              <h2 className="text-3xl font-semibold text-anthracite tracking-tight mb-6">
                Complete Kitchen Solutions
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Every kitchen renovation is managed end-to-end by our licensed team. We handle design, demolition, construction, and finishing — delivering a space that transforms how you live.
              </p>
              <ul className="space-y-4">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-sandstone mt-1 shrink-0" />
                    <span className="text-sm text-anthracite/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}