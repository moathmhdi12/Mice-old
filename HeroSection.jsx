import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import GeometricPattern from "@/components/GeometricPattern";
import { useEffect, useState } from "react";

const HERO_IMAGE = "https://media.base44.com/images/public/6a109ce14107bcd49881234c/f05f210f4_generated_5f156c09.png";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen md:min-h-[90vh] lg:min-h-screen flex items-end lg:items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <LazyImage
          src={HERO_IMAGE}
          alt="Luxury kitchen renovation in Sydney with marble island and natural light"
          className="w-full h-full object-cover"
        />
        {/* Navy-dominant overlay for brand consistency */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(15,25,35,0.95) 0%, rgba(15,25,35,0.75) 55%, rgba(15,25,35,0.4) 100%)" }} />
        <div className="absolute inset-0 md:hidden" style={{ background: "linear-gradient(to bottom, transparent 35%, rgba(15,25,35,0.90))" }} />
        <GeometricPattern className="text-white/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20 sm:pb-24 md:pb-28 lg:pb-0 pt-24 sm:pt-32 md:pt-36 lg:pt-0">
        <div className="max-w-3xl">
          <div className={`transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-gold text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-6 sm:mb-8">
              Welcome to MIC
            </h2>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-tight mb-6 sm:mb-8">
              Sydney's Premium{" "}
              <span className="text-gold">Renovation</span>{" "}
              Specialists
            </h1>
            <p className="text-white/75 text-base sm:text-lg md:text-lg lg:text-xl leading-relaxed max-w-2xl mb-6 sm:mb-8">
              Transform your home with our expert kitchen, bathroom, and full-house renovations. Fixed pricing, licensed professionals, and outstanding results.
            </p>
            <p className="text-white/45 text-sm sm:text-base leading-relaxed max-w-xl">
              Licensed • Insured • Sydney Renovation Specialists
            </p>
          </div>

          <div className={`flex flex-col xs:flex-row gap-3 sm:gap-4 mt-10 sm:mt-12 transform transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Link to="/contact" className="w-full xs:w-auto">
              <Button className="w-full xs:w-auto bg-gold hover:bg-gold/90 text-white rounded-none h-11 sm:h-12 px-6 sm:px-8 text-xs sm:text-sm font-semibold tracking-wide">
                Get Free Quote
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/services" className="w-full xs:w-auto">
              <Button
                variant="outline"
                className="w-full xs:w-auto border-white/40 text-white hover:bg-white/10 rounded-none h-11 sm:h-12 px-6 sm:px-8 text-xs sm:text-sm font-medium tracking-wide bg-transparent"
              >
                Our Services
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats sidebar */}
      <div className="hidden xl:flex absolute right-6 2xl:right-8 top-1/2 -translate-y-1/2 flex-col gap-6 2xl:gap-8 text-right">
        {[
          { value: "200+", label: "Projects" },
          { value: "7+", label: "Years" },
          { value: "100%", label: "Licensed" },
        ].map((stat, idx) => (
          <div
            key={stat.label}
            className={`transform transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: `${(idx + 2) * 100}ms` }}
          >
            <p className="text-2xl 2xl:text-3xl font-semibold text-gold">{stat.value}</p>
            <p className="text-xs text-white/40 tracking-widest uppercase mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}