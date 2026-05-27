import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah M.",
    suburb: "Bankstown",
    rating: 5,
    text: "MIC NSW transformed our bathroom in under 2 weeks. The quality is outstanding and the team was professional from start to finish.",
  },
  {
    name: "James T.",
    suburb: "Parramatta",
    rating: 5,
    text: "Our kitchen renovation exceeded all expectations. Fixed pricing, no hidden costs, and delivered on time. Highly recommend!",
  },
  {
    name: "Linda K.",
    suburb: "Sutherland",
    rating: 5,
    text: "From the free quote to final handover, the communication was excellent. Beautiful finish on our full home renovation.",
  },
];

function StarRow({ count }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="bg-cream py-20 lg:py-28 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Client Reviews</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-2">
            Trusted By Homeowners <span className="text-gold">Across Sydney</span>
          </h2>
          <p className="text-navy/40 text-sm mt-3">★★★★★ Rated on Google</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white border border-gold/15 p-8 shadow-sm">
              <StarRow count={r.rating} />
              <p className="text-navy/65 text-sm leading-relaxed mb-6 italic">"{r.text}"</p>
              <div className="flex items-center gap-3 border-t border-navy/10 pt-4">
                <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center">
                  <span className="text-gold font-bold text-sm">{r.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">{r.name}</p>
                  <p className="text-navy/40 text-xs">{r.suburb}, Sydney</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}