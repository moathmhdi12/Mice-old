import usePageMeta from "@/hooks/usePageMeta";
import useSchemaMarkup from "@/hooks/useSchemaMarkup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bath, UtensilsCrossed, Home, Building2, Clock, DollarSign, CheckCircle2 } from "lucide-react";
import RenovationProcess from "@/components/services/RenovationProcess";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Kitchen Renovations",
    description: "We design and build custom kitchens tailored to your lifestyle — from sleek modern designs to timeless classic aesthetics. Every kitchen we deliver is built with premium materials and expert craftsmanship.",
    scope: ["Custom cabinetry & joinery", "Stone & engineered benchtops", "Integrated appliances", "Splashback & tiling", "Electrical & plumbing", "Project management end-to-end"],
    timeline: "3–6 weeks",
    priceRange: "From $15,000",
    link: "/kitchen-renovation-sydney",
  },
  {
    icon: Bath,
    title: "Bathroom Renovations",
    description: "From essential refreshes to full luxury spa retreats, our bathroom renovations are completed by licensed tradespeople with full waterproofing certification and compliance.",
    scope: ["Full waterproofing & tiling", "Vanity, shower & bath installation", "Heated flooring", "Frameless glass & fixtures", "Electrical & plumbing", "Ventilation & lighting"],
    timeline: "2–4 weeks",
    priceRange: "From $15,000",
    link: "/bathroom-renovation-sydney",
  },
  {
    icon: Home,
    title: "Full House Renovations",
    description: "Complete end-to-end home transformations managed by a single dedicated team. We handle every aspect of your renovation from structural changes through to final styling.",
    scope: ["Structural & layout changes", "Kitchen & bathroom renovations", "Flooring & painting", "Electrical & plumbing upgrades", "Carpentry & joinery", "Outdoor & landscaping"],
    timeline: "8–16 weeks",
    priceRange: "From $80,000",
    link: "/full-house-renovation",
  },
  {
    icon: Building2,
    title: "Luxury Renovations",
    description: "Bespoke design and premium execution for Sydney's finest homes. Imported stone, European appliances, smart home integration, and meticulous craftsmanship throughout.",
    scope: ["Bespoke joinery & cabinetry", "Natural stone — marble & travertine", "European appliance suites", "Smart home integration", "Interior designer collaboration", "Dedicated senior project manager"],
    timeline: "6–16 weeks",
    priceRange: "From $45,000",
    link: "/luxury-renovations-sydney",
  },
];

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <div className="bg-white border border-gold/15 p-8 lg:p-10 flex flex-col hover:border-gold/40 transition-all">
      <div className="flex items-start gap-5 mb-6">
        <div className="w-14 h-14 flex items-center justify-center bg-navy shrink-0">
          <Icon className="w-7 h-7 text-gold" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-navy mb-1">{service.title}</h3>
          <div className="flex gap-4 text-xs text-navy/45">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{service.timeline}</span>
            <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{service.priceRange}</span>
          </div>
        </div>
      </div>
      <p className="text-navy/60 text-sm leading-relaxed mb-6">{service.description}</p>
      <div className="flex-1">
        <p className="text-xs font-semibold tracking-widest uppercase text-navy/35 mb-3">Scope of Work</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
          {service.scope.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-navy/70">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      {service.link && (
        <Link to={service.link}>
          <Button variant="outline" className="rounded-none border-navy/25 text-navy hover:bg-navy hover:text-white text-sm font-semibold tracking-wide h-10 px-5 transition-all">
            Learn More →
          </Button>
        </Link>
      )}
    </div>
  );
}

export default function Services() {
  usePageMeta({
    title: "Renovation Services Sydney | Kitchens, Bathrooms & Full Home | MIC NSW",
    description: "Explore MIC NSW's full range of renovation services — kitchen, bathroom, full home and luxury renovations across Greater Sydney. Fixed-price, licensed & insured.",
    keywords: "renovation services Sydney, kitchen renovation, bathroom renovation, full home renovation, luxury renovation Sydney, MIC NSW",
  });

  useSchemaMarkup({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://mic-nsw.com.au" },
      { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://mic-nsw.com.au/services" }
    ]
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="What We Do"
        title="Our Services"
        description="Licensed renovation specialists delivering premium quality across kitchens, bathrooms, and full home renovations in Sydney."
      />
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((s) => <ServiceCard key={s.title} service={s} />)}
          </div>
        </div>
      </section>
      <RenovationProcess />
      <CTASection />
      <Footer />
    </div>
  );
}