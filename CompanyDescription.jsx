import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, ShieldCheck, Users } from "lucide-react";

const stats = [
  { icon: MapPin, value: "Sydney", label: "Based" },
  { icon: ShieldCheck, value: "7+", label: "Years Experience" },
  { icon: Users, value: "100%", label: "Licensed & Insured" },
];

export default function CompanyDescription() {
  return (
    <section className="bg-white py-14 sm:py-16 md:py-20 lg:py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — text */}
          <div>
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Who We Are
            </p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-anthracite leading-tight mb-6">
              Sydney's Trusted Renovation<br />
              <span className="text-sandstone">Specialists for 7+ Years</span>
            </h2>
            <p className="text-anthracite/60 text-base leading-relaxed mb-4">
              MIC NSW is a licensed renovation company serving Greater Sydney homeowners with premium kitchen, bathroom, and full home renovations. Founded on the belief that every homeowner deserves transparent pricing and exceptional quality, we bring 7+ years of combined expertise to every project we take on.
            </p>
            <p className="text-anthracite/60 text-base leading-relaxed mb-8">
              Every job is completed by our own trusted trades network — not subcontracted franchises. From your first free consultation to final handover, you'll have one dedicated team and one point of contact throughout the entire renovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/about">
                <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none h-11 px-7 text-sm font-semibold tracking-wide">
                  About Us <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="border-anthracite/30 text-anthracite hover:bg-anthracite hover:text-white rounded-none h-11 px-7 text-sm font-semibold tracking-wide">
                  Get a Free Quote
                </Button>
              </Link>
            </div>
          </div>

          {/* Right — stats + image */}
          <div>
            <img
              src="https://media.base44.com/images/public/6a109ce14107bcd49881234c/f338e45d1_generated_153c605c.png"
              alt="MIC NSW renovation team at work in Sydney"
              className="w-full aspect-[4/3] object-cover mb-8"
            />
            <div className="grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-blueprint border border-border/50 p-4 text-center">
                  <s.icon className="w-5 h-5 text-sandstone mx-auto mb-2" />
                  <p className="text-xl font-bold text-anthracite">{s.value}</p>
                  <p className="text-xs text-anthracite/55 mt-1 leading-tight">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}