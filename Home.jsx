import usePageMeta from "@/hooks/usePageMeta";
import useSchemaMarkup from "@/hooks/useSchemaMarkup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import TrustBadges from "@/components/home/TrustBadges";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServicesGrid from "@/components/home/ServicesGrid";
import ProcessSection from "@/components/home/ProcessSection";
import PricingSection from "@/components/home/PricingSection";
import CTASection from "@/components/home/CTASection";
import CompanyDescription from "@/components/home/CompanyDescription";


export default function Home() {
  usePageMeta({
    title: "MIC NSW | Premium Kitchen & Bathroom Renovations Sydney",
    description: "Sydney's trusted renovation specialists. Fixed-price kitchen and bathroom renovations by licensed tradespeople. Contractor Licence 393630C. Get a free quote today.",
    keywords: "kitchen renovation Sydney, bathroom renovation Sydney, home renovation NSW, licensed renovator Sydney, MIC NSW",
  });

  useSchemaMarkup({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "MIC NSW",
    "image": "https://media.base44.com/images/public/6a109ce14107bcd49881234c/974089fd4_Removebackgroundproject-23May2026at052007.png",
    "description": "Sydney's trusted renovation specialists delivering premium kitchen, bathroom and full home renovations",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Sydney",
      "addressRegion": "NSW",
      "addressCountry": "AU"
    },
    "telephone": "+61470640083",
    "email": "info@mic-nsw.com.au",
    "url": "https://mic-nsw.com.au",
    "sameAs": ["https://www.facebook.com/share/1HNsivyEzu/", "https://www.instagram.com/mic.nsw/"],
    "priceRange": "$15000 - $200000",
    "areaServed": {
      "@type": "City",
      "name": "Sydney"
    },
    "knowsAbout": ["Kitchen Renovations", "Bathroom Renovations", "Full House Renovations", "Luxury Renovations"],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "50"
    },
    "businessType": "General Contractor"
  });
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustBadges />
      <CompanyDescription />
      <WhyChooseUs />
      <ServicesGrid />

      <ProcessSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}