import { Link } from "react-router-dom";
import { UtensilsCrossed, Bath, Home, Building2 } from "lucide-react";
import { useEffect, useState } from "react";

const services = [
  { title: "Kitchen Renovations", desc: "Custom kitchens built with premium materials and expert craftsmanship.", link: "/kitchen-renovation-sydney", icon: UtensilsCrossed },
  { title: "Bathroom Renovations", desc: "From essential refreshes to full luxury spa retreats — fully compliant.", link: "/bathroom-renovation-sydney", icon: Bath },
  { title: "Full House Renovations", desc: "Complete end-to-end home transformations by one dedicated team.", link: "/full-house-renovation", icon: Home },
  { title: "Luxury Renovations", desc: "Bespoke finishes, European appliances, and meticulous craftsmanship.", link: "/luxury-renovations-sydney", icon: Building2 },
];

export default function ServicesGrid() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <section className="bg-cream py-14 sm:py-16 md:py-20 lg:py-24 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">What We Do</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-navy leading-tight">
            Our <span className="text-gold">Renovation</span> Services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                to={s.link}
                className={`group bg-white border border-gold/15 p-8 hover:border-gold hover:shadow-xl hover:shadow-gold/10 transition-all duration-300 transform ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 flex items-center justify-center bg-navy mb-5 group-hover:bg-gold transition-colors duration-300">
                  <Icon className="w-6 h-6 text-gold group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-navy text-base mb-2">{s.title}</h3>
                <p className="text-navy/60 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-xs font-semibold text-gold tracking-widest uppercase group-hover:underline">
                  Learn More →
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}