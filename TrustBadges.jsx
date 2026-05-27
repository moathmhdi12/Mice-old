import GeometricPattern from "@/components/GeometricPattern";
import { ShieldCheck, Users, Wrench, DollarSign } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Users, label: "Family Owned" },
  { icon: Wrench, label: "Sydney Based" },
  { icon: DollarSign, label: "Fixed Pricing" },
];

export default function TrustBadges() {
  return (
    <section className="bg-navy border-y border-gold/20 relative overflow-hidden">
      <GeometricPattern className="text-white/5" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 justify-center lg:justify-start">
              <b.icon className="w-5 h-5 text-gold shrink-0" />
              <span className="text-sm lg:text-base font-medium text-white tracking-wide">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}