import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, ChefHat, ShowerHead } from "lucide-react";

const kitchenPackages = [
  {
    tier: "01",
    name: "Essential Kitchen",
    price: "$15,000",
    description: "A smart cosmetic refresh that modernises your kitchen's look and function — ideal for investment properties, rentals, or kitchens with a solid existing layout.",
    features: [
      "Flat-pack or prefabricated cabinetry",
      "Laminate or compact benchtops",
      "Standard tile splashback",
      "Entry-level appliances (Westinghouse / Chef)",
      "New stainless sink & standard tapware",
      "Functional LED overhead lighting",
      "No layout or plumbing relocation",
      "Painting & finishing",
    ],
    timeline: "2 – 3 Weeks",
    featured: false,
    badge: null,
  },
  {
    tier: "02",
    name: "Premium Kitchen",
    price: "$25,000",
    description: "The sweet spot for most Sydney homeowners. Quality materials, custom touches, and the option for minor layout changes — delivering a kitchen you'll love every day.",
    features: [
      "Custom cabinetry with soft-close hinges & drawers",
      "Engineered stone benchtops (40mm edge)",
      "Tiled or glass splashback",
      "Mid-range appliances (Bosch / Fisher & Paykel)",
      "Undermount sink with quality tapware",
      "LED downlights + under-cabinet strip lighting",
      "Minor layout adjustments (same plumbing zone)",
      "Designer handles & hardware",
      "Full painting & finishing",
    ],
    timeline: "3 – 5 Weeks",
    featured: true,
    badge: "Most Popular",
  },
  {
    tier: "03",
    name: "Luxury Kitchen",
    price: "$45,000",
    description: "A bespoke, showstopping kitchen for homeowners who want the very best — premium finishes, integrated appliances, and a fully custom design built around your lifestyle.",
    features: [
      "Fully bespoke cabinetry (painted or veneer finish)",
      "Natural marble, porcelain or sintered stone benchtops",
      "Designer or feature splashback",
      "Fully integrated premium appliances (Miele / Gaggenau)",
      "Designer sink, mixer & butler's pantry option",
      "Full architectural lighting design",
      "Layout redesign including island bench option",
      "Smart storage & pull-out systems",
      "Complete plumbing & electrical upgrade",
    ],
    timeline: "6 – 10 Weeks",
    featured: false,
    badge: null,
  },
];

const bathroomPackages = [
  {
    tier: "01",
    name: "Essential Bathroom",
    price: "$15,000",
    description: "A clean, functional bathroom refresh ideal for investment properties or bathrooms that just need a fresh face. All existing fixture positions are retained to keep costs down.",
    features: [
      "Ceramic wall & floor tiles (standard range)",
      "Vanity unit with basin (pre-made)",
      "Close-coupled toilet suite",
      "Semi-frameless shower screen & rose",
      "Standard chrome tapware & mixer",
      "Mirror & basic vanity lighting",
      "Full waterproofing & compliance certification",
      "No plumbing relocation",
    ],
    timeline: "2 – 3 Weeks",
    featured: false,
    badge: null,
  },
  {
    tier: "02",
    name: "Standard Bathroom",
    price: "$22,000",
    description: "The go-to choice for Sydney families wanting a brand-new feel with quality materials. This is where the bathroom starts looking — and feeling — truly transformed.",
    features: [
      "Premium porcelain or marble-look tiles",
      "Custom vanity with stone top",
      "Back-to-wall toilet suite (concealed cistern)",
      "Frameless shower screen with rail",
      "Brushed nickel or matte black tapware",
      "Mirror cabinet & quality LED lighting",
      "Waterproofing certification (compliant)",
      "Towel rails & accessories included",
      "Minor plumbing adjustments (same zone)",
    ],
    timeline: "3 – 4 Weeks",
    featured: true,
    badge: "Best Value",
  },
  {
    tier: "03",
    name: "Luxury Bathroom",
    price: "$35,000",
    description: "A five-star spa experience in your own home. Bespoke finishes, designer fixtures, and features like heated floors and freestanding baths — no compromise on quality.",
    features: [
      "Large-format designer tiles (600×1200 or above)",
      "Custom double vanity with premium stone top",
      "Wall-hung toilet with in-wall cistern",
      "Frameless shower + freestanding bath option",
      "Designer tapware (Meir / Brodware)",
      "Architectural lighting design + dimmers",
      "Hydronic in-floor heating",
      "Full plumbing & electrical relocation",
      "Niche shelving & custom storage features",
    ],
    timeline: "5 – 8 Weeks",
    featured: false,
    badge: null,
  },
];

function CheckIcon({ featured }) {
  return (
    <span
      className="flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center mt-[2px]"
      style={{ background: featured ? "rgba(255,255,255,0.25)" : "rgba(201,153,58,0.15)" }}
    >
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
        <polyline points="2,6 5,9 10,3" stroke={featured ? "#FFFFFF" : "#C9993A"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function PackageCard({ pkg }) {
  return (
    <div
      className="flex flex-col overflow-hidden relative transition-all duration-300 hover:-translate-y-1"
      style={{
        background: pkg.featured ? "#0F1923" : "#FFFFFF",
        border: pkg.featured ? "1px solid #C9993A" : "1px solid rgba(201,153,58,0.20)",
        boxShadow: pkg.featured ? "0 12px 50px rgba(15,25,35,0.25)" : "0 2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {pkg.featured && <div style={{ height: 3, background: "#C9993A" }} />}

      {pkg.badge && (
        <div
          className="absolute top-5 right-5 text-[10px] font-bold tracking-[1.5px] uppercase px-3 py-1 rounded-full"
          style={{ background: "#C9993A", color: "#FFFFFF" }}
        >
          {pkg.badge}
        </div>
      )}

      {/* Header */}
      <div className="px-8 pt-9 pb-7" style={{ borderBottom: pkg.featured ? "1px solid rgba(201,153,58,0.2)" : "1px solid rgba(201,153,58,0.12)" }}>
        <p className="text-[10px] font-semibold tracking-[3px] uppercase mb-2.5" style={{ color: "#C9993A" }}>
          Tier {pkg.tier}
        </p>
        <h3 className="text-xl font-bold mb-3.5" style={{ color: pkg.featured ? "#FFFFFF" : "#0F1923" }}>
          {pkg.name}
        </h3>
        <p className="text-xs mb-1" style={{ color: pkg.featured ? "rgba(255,255,255,0.5)" : "rgba(15,25,35,0.5)" }}>Starting from</p>
        <p className="text-3xl font-bold leading-none" style={{ color: "#C9993A" }}>
          {pkg.price}
        </p>
        <p className="mt-3.5 text-[13.5px] leading-[1.65]" style={{ color: pkg.featured ? "rgba(255,255,255,0.65)" : "rgba(15,25,35,0.65)" }}>
          {pkg.description}
        </p>
      </div>

      {/* Body */}
      <div className="px-8 pt-7 pb-8 flex flex-col flex-1">
        <p className="text-[10px] font-semibold tracking-[2.5px] uppercase mb-4" style={{ color: pkg.featured ? "rgba(255,255,255,0.4)" : "rgba(15,25,35,0.4)" }}>
          What's Included
        </p>
        <ul className="flex-1 space-y-0">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-3 py-[9px] text-[13.5px] leading-[1.5]" style={{ borderBottom: pkg.featured ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.07)", color: pkg.featured ? "rgba(255,255,255,0.80)" : "#1C2B3A" }}>
              <CheckIcon featured={pkg.featured} />
              {f}
            </li>
          ))}
        </ul>

        {/* Timeline */}
        <div
          className="inline-flex items-center gap-2 mt-6 px-4 py-[7px] rounded-full text-xs w-fit"
          style={{ background: pkg.featured ? "rgba(201,153,58,0.12)" : "rgba(15,25,35,0.05)", border: pkg.featured ? "1px solid rgba(201,153,58,0.35)" : "1px solid rgba(201,153,58,0.20)", color: "#C9993A" }}
        >
          <Clock className="w-3.5 h-3.5" />
          Estimated Timeline: {pkg.timeline}
        </div>

        {/* CTA */}
        <Link
          to="/contact"
          className="block w-full mt-7 py-3.5 text-sm font-semibold tracking-wide text-center transition-all duration-200 rounded-none"
          style={{
            border: "1.5px solid #C9993A",
            background: pkg.featured ? "#C9993A" : "transparent",
            color: pkg.featured ? "#FFFFFF" : "#C9993A",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#C9993A"; e.currentTarget.style.color = "#FFFFFF"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = pkg.featured ? "#C9993A" : "transparent"; e.currentTarget.style.color = pkg.featured ? "#FFFFFF" : "#C9993A"; }}
        >
          Get a Free Quote
        </Link>
      </div>
    </div>
  );
}

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState("kitchen");

  const packages = activeTab === "kitchen" ? kitchenPackages : bathroomPackages;
  const sectionLabel = activeTab === "kitchen" ? "Kitchen" : "Bathroom";
  const footerNote = activeTab === "kitchen"
    ? "All kitchen packages include: project management, licensed tradespeople, council compliance, clean-up, and a final walk-through inspection. Prices are based on a standard 10–15 m² Sydney kitchen. Custom scope and structural changes quoted separately."
    : "All bathroom packages include: demolition, waterproofing certification, licensed plumbing & electrical, wall & floor tiling, project management, and final inspection. Prices based on a standard bathroom up to 6 m². Structural changes, asbestos removal, or large bathrooms quoted separately.";

  return (
    <section id="packages" className="py-0 bg-white">
      {/* Header */}
      <div className="text-center px-4 sm:px-6 pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-14 md:pb-16">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
          Our Packages
        </p>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight mb-4 text-navy">
          Renovation Packages Built for <span className="text-gold">Every Budget</span>
        </h2>
        <p className="max-w-[560px] mx-auto text-base leading-[1.7] text-navy/55">
          Transparent, fixed-price packages for Sydney homeowners. Choose a tier that fits your vision — every package includes licensed tradespeople and full project management.
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex justify-center px-4 sm:px-6 mb-12 sm:mb-14">
        <div className="inline-flex rounded-none overflow-hidden shadow-lg border border-gold/25">
          {[
            { key: "kitchen", label: "Kitchen Packages", Icon: ChefHat },
            { key: "bathroom", label: "Bathroom Packages", Icon: ShowerHead },
          ].map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className="flex items-center gap-3 px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 relative"
              style={{
                background: activeTab === key ? "#0F1923" : "#F5F0E8",
                color: activeTab === key ? "#C9993A" : "#1C2B3A",
                borderRight: key === "kitchen" ? "1px solid rgba(201,153,58,0.2)" : "none",
              }}
            >
              <span className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300`}
                style={{ background: activeTab === key ? "rgba(201,153,58,0.2)" : "rgba(15,25,35,0.08)" }}>
                <Icon className="w-4 h-4" style={{ color: "#C9993A" }} />
              </span>
              <span>{label}</span>
              {activeTab === key && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gold" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 md:pb-24">
        <h3 className="text-center text-xl md:text-2xl font-semibold mb-12 text-navy">
          {sectionLabel} <span className="text-gold">Renovation</span> Packages
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {packages.map((pkg) => (
            <PackageCard key={pkg.name} pkg={pkg} />
          ))}
        </div>

        <p className="text-center max-w-[680px] mx-auto mt-14 text-[13px] leading-[1.7] text-navy/50">
          <span className="text-gold font-semibold">All {sectionLabel.toLowerCase()} packages include:</span>{" "}
          {footerNote.split(":")[1]}
        </p>
      </div>
    </section>
  );
}