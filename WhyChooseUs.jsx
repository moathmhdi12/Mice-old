import { ShieldCheck, Clock, Hammer, DollarSign, Wrench } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Licensed & Insured", desc: "All our tradespeople hold current licences. You're fully protected on every job." },
  { icon: DollarSign, title: "Fixed Pricing", desc: "We provide detailed, fixed-price quotes — zero hidden fees, zero surprises." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your time. Projects are planned meticulously and completed as scheduled." },
  { icon: Hammer, title: "Premium Materials", desc: "We source quality materials that look great and last for decades." },
  { icon: Wrench, title: "End-to-End Management", desc: "One point of contact from design through handover. We handle everything." },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-16 md:py-20 lg:py-24 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Why MIC NSW</p>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-navy leading-tight mb-6">
              Sydney's Most Trusted <span className="text-gold">Renovation Team</span>
            </h2>
            <p className="text-navy/65 text-base leading-relaxed mb-10">
              With over 7 years of experience and 200+ completed projects, we've built our reputation on quality, reliability, and transparency.
            </p>
          </div>
          <div className="space-y-4">
            {reasons.map((r) => (
              <div key={r.title} className="flex items-start gap-4 p-5 bg-cream border border-gold/15 hover:border-gold/40 transition-all">
                <div className="w-10 h-10 flex items-center justify-center bg-navy shrink-0">
                  <r.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">{r.title}</p>
                  <p className="text-navy/65 text-sm mt-0.5 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}