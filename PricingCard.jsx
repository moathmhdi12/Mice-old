import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

export default function PricingCard({ tier, name, price, description, features, popular }) {
  return (
    <div
      className={`relative flex flex-col p-8 lg:p-10 border transition-all duration-300 ${
        popular
          ? "border-sandstone bg-white shadow-xl scale-[1.02] lg:scale-105"
          : "border-border/60 bg-white hover:border-sandstone/40 hover:shadow-lg"
      }`}
    >
      {popular && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-sandstone" />
      )}

      <div className="flex items-center gap-3 mb-6">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sandstone">
          {popular ? "MOST POPULAR " : ""}TIER {tier}
        </span>
      </div>

      <h3 className="text-2xl font-semibold text-anthracite tracking-tight">{name}</h3>
      <p className="text-sandstone text-lg font-semibold mt-2">Starting from {price}</p>
      <p className="text-muted-foreground text-sm leading-relaxed mt-4">{description}</p>

      <ul className="mt-8 space-y-3 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-sandstone mt-0.5 shrink-0" />
            <span className="text-sm text-anthracite/80">{feature}</span>
          </li>
        ))}
      </ul>

      <Link to="/contact" className="mt-8">
        <Button
          className={`w-full rounded-none h-12 text-sm font-semibold tracking-wide ${
            popular
              ? "bg-sandstone hover:bg-sandstone/90 text-anthracite"
              : "bg-anthracite hover:bg-anthracite/90 text-white"
          }`}
        >
          Get a Free Quote
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </div>
  );
}