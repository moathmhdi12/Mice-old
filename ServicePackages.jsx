import usePageMeta from "@/hooks/usePageMeta";
import useSchemaMarkup from "@/hooks/useSchemaMarkup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bath, UtensilsCrossed, Zap, Check, ArrowRight } from "lucide-react";

const packages = [
  {
    icon: UtensilsCrossed,
    title: "Kitchen Renovation",
    description: "Complete kitchen transformation with premium finishes",
    priceRange: "From $15,000",
    timeline: "3–6 weeks",
    features: [
      "Custom cabinetry & joinery",
      "Stone & engineered benchtops",
      "Integrated appliances",
      "Splashback & tiling",
      "Electrical & plumbing",
      "End-to-end project management",
    ],
    link: "/kitchen-renovation-sydney",
    color: "from-sandstone/5 to-sandstone/10"
  },
  {
    icon: Bath,
    title: "Bathroom Renovation",
    description: "Luxury bathrooms with certified waterproofing",
    priceRange: "From $15,000",
    timeline: "2–4 weeks",
    features: [
      "Full waterproofing & tiling",
      "Vanity, shower & bath installation",
      "Heated flooring options",
      "Frameless glass & premium fixtures",
      "Electrical & plumbing",
      "Ventilation & luxury lighting",
    ],
    link: "/bathroom-renovation-sydney",
    color: "from-sandstone/5 to-sandstone/10"
  },
  {
    icon: Zap,
    title: "Custom Inquiry",
    description: "Full home or bespoke renovation project",
    priceRange: "Custom quote",
    timeline: "Project dependent",
    features: [
      "Full house renovations",
      "Luxury & premium finishes",
      "Structural modifications",
      "Outdoor & landscaping",
      "Smart home integration",
      "Dedicated senior project manager",
    ],
    link: "/custom-inquiry",
    color: "from-sandstone/15 to-sandstone/25",
    highlighted: true
  },
];

function PackageCard({ pkg }) {
  const Icon = pkg.icon;
  return (
    <div className={`relative bg-gradient-to-br ${pkg.color} border ${pkg.highlighted ? 'border-sandstone/80 shadow-2xl' : 'border-sandstone/30'} p-8 lg:p-10 flex flex-col h-full transform transition-all hover:shadow-2xl ${pkg.highlighted ? 'lg:scale-105 ring-2 ring-sandstone/40' : ''}`}>
      {pkg.highlighted && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-sandstone via-sandstone to-sandstone text-white text-xs font-semibold tracking-widest uppercase px-4 py-2 text-center shadow-md">
          ✨ Premium Solution
        </div>
      )}
      <div className="mt-4 lg:mt-0 flex flex-col h-full">
        <div className="w-12 h-12 flex items-center justify-center bg-sandstone/10 border border-sandstone/20 rounded-lg mb-6">
          <Icon className="w-6 h-6 text-sandstone" />
        </div>
        <h3 className="text-xl lg:text-2xl font-semibold text-anthracite mb-2">{pkg.title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
        
        <div className="space-y-2 mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-sandstone tracking-widest uppercase">Price Range</span>
            <span className="text-lg font-bold text-anthracite">{pkg.priceRange}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-sandstone tracking-widest uppercase">Timeline</span>
            <span className="text-sm text-anthracite/70">{pkg.timeline}</span>
          </div>
        </div>

        <div className="flex-1 mb-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-anthracite/50 mb-3">What's Included</p>
          <ul className="space-y-2">
            {pkg.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-sandstone shrink-0 mt-1" />
                <span className="text-xs lg:text-sm text-anthracite/70">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link to={pkg.link} className="block w-full">
           <Button className={`w-full h-11 lg:h-12 rounded-none font-semibold tracking-wide text-sm flex items-center justify-center gap-2 transition-all ${pkg.highlighted ? 'bg-sandstone hover:bg-sandstone/90 text-white shadow-md' : 'border-2 border-sandstone text-sandstone hover:bg-sandstone hover:text-white'}`}>
             <span>{pkg.highlighted ? 'Get Custom Quote' : 'Learn More'}</span>
             <ArrowRight className="w-4 h-4" />
           </Button>
         </Link>
      </div>
    </div>
  );
}

export default function ServicePackages() {
  usePageMeta({
    title: "Renovation Packages & Pricing | Kitchen, Bathroom, Custom | MIC NSW",
    description: "Explore our renovation packages — kitchen, bathroom, and custom renovation options with transparent pricing and timelines. Licensed Sydney renovators.",
    keywords: "renovation packages, kitchen renovation pricing, bathroom renovation cost, custom renovation Sydney, MIC NSW",
  });

  useSchemaMarkup({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://mic-nsw.com.au"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Packages & Pricing",
        "item": "https://mic-nsw.com.au/packages"
      }
    ]
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Investment In Your Home"
        title="Packages & Pricing"
        description="Transparent pricing and timeline estimates for our renovation services. Choose your project type or discuss a custom solution with our team."
      />
      
      <section className="py-20 lg:py-28 bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PackageCard key={pkg.title} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-blueprint border border-border/60 p-8 lg:p-12 rounded-lg">
            <h3 className="text-2xl font-semibold text-anthracite mb-4">Why Choose Our Packages?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <Check className="w-6 h-6 text-sandstone shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-anthracite mb-1">Fixed Pricing</h4>
                  <p className="text-sm text-muted-foreground">Transparent quotes with no hidden costs. You know exactly what to expect.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Check className="w-6 h-6 text-sandstone shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-anthracite mb-1">Licensed & Insured</h4>
                  <p className="text-sm text-muted-foreground">All work completed by certified tradespeople with full compliance.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Check className="w-6 h-6 text-sandstone shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-anthracite mb-1">Dedicated Project Manager</h4>
                  <p className="text-sm text-muted-foreground">Single point of contact throughout your entire renovation.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Check className="w-6 h-6 text-sandstone shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-anthracite mb-1">Guaranteed Timeline</h4>
                  <p className="text-sm text-muted-foreground">On-time delivery with minimal disruption to your home.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}