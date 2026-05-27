import usePageMeta from "@/hooks/usePageMeta";
import useSchemaMarkup from "@/hooks/useSchemaMarkup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { ShieldCheck, Clock, Users, Hammer } from "lucide-react";

const values = [
  { icon: ShieldCheck, title: "Licensed & Insured", description: "All our tradespeople are fully licensed and insured, giving you complete peace of mind on every project." },
  { icon: Clock, title: "On Time, On Budget", description: "We deliver fixed-price quotes and stick to agreed timelines. No surprises, no hidden costs." },
  { icon: Users, title: "Sydney Specialists", description: "We know Sydney homes inside and out. From heritage terraces to modern apartments, we've done it all." },
  { icon: Hammer, title: "Quality Craftsmanship", description: "Premium materials, expert installation, and meticulous attention to detail on every renovation." },
];

export default function About() {
  usePageMeta({
    title: "About MIC NSW | Licensed Sydney Renovation Specialists",
    description: "MIC NSW is a licensed renovation company (Licence 393630C, ABN 51 665 533 282) delivering premium kitchen and bathroom renovations across Greater Sydney for over 7 years.",
    keywords: "about MIC NSW, licensed renovator Sydney, renovation company NSW, kitchen bathroom specialist Sydney, contractor licence 393630C",
  });

  useSchemaMarkup({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "MIC NSW",
    "url": "https://mic-nsw.com.au",
    "image": "https://media.base44.com/images/public/6a109ce14107bcd49881234c/974089fd4_Removebackgroundproject-23May2026at052007.png",
    "description": "Licensed renovation company specializing in premium kitchen, bathroom and full home renovations across Greater Sydney",
    "foundingDate": "2019",
    "address": { "@type": "PostalAddress", "addressLocality": "Sydney", "addressRegion": "NSW", "addressCountry": "AU" },
    "contactPoint": { "@type": "ContactPoint", "contactType": "Customer Service", "telephone": "+61470640083", "email": "info@mic-nsw.com.au" },
    "sameAs": ["https://www.facebook.com/share/1HNsivyEzu/", "https://www.instagram.com/mic.nsw/"]
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Our Story"
        title="About MIC NSW"
        description="We're a team of licensed renovation professionals dedicated to transforming Sydney homes with premium craftsmanship."
      />

      {/* Who We Are */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://media.base44.com/images/public/6a109ce14107bcd49881234c/f338e45d1_generated_153c605c.png"
                alt="MIC NSW renovation work"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Who We Are</p>
              <h2 className="text-3xl font-semibold text-navy tracking-tight mb-6">
                Building Sydney's Finest Renovations
              </h2>
              <p className="text-navy/60 leading-relaxed mb-4">
                MIC NSW was founded with a simple mission: to deliver premium renovations that combine exceptional quality with transparent, fixed pricing. We believe every Sydney homeowner deserves access to licensed professionals who take genuine pride in their work.
              </p>
              <p className="text-navy/60 leading-relaxed mb-8">
                With over 7 years of combined experience and 200+ completed projects across Sydney, our team brings deep expertise in kitchen and bathroom renovations. From concept design through to the final finishing touches, we manage every detail so you don't have to.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Contractor Licence", value: "393630C" },
                  { label: "ABN", value: "51 665 533 282" },
                  { label: "Insurance", value: "Fully Insured" },
                ].map((item) => (
                  <div key={item.label} className="border border-gold/20 p-4 bg-cream">
                    <p className="text-xs text-gold font-semibold tracking-widest uppercase mb-1">{item.label}</p>
                    <p className="text-base font-bold text-navy">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-navy">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Our Values</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              What Sets Us Apart
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((item) => (
              <div key={item.title} className="flex gap-5 p-8 bg-white/5 border border-gold/20 hover:border-gold/40 transition-all">
                <div className="w-12 h-12 flex items-center justify-center bg-gold/15 border border-gold/30 shrink-0">
                  <item.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed">{item.description}</p>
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