import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-navy border-t border-gold/20 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-6">
            Let's Get Started
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Ready To Renovate Your Home?
          </h2>
          <p className="text-white/60 mt-6 max-w-md mx-auto text-base leading-relaxed">
            Get a fast and transparent quote from our Sydney renovation team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link to="/contact">
              <Button className="bg-gold hover:bg-gold/90 text-white rounded-none h-12 px-8 text-sm font-semibold tracking-wide">
                Get Free Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="tel:0470640083">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-none h-12 px-8 text-sm font-semibold tracking-wide bg-transparent">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}