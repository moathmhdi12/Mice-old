import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    project: "Kitchen Renovation — Bondi",
    text: "MIC NSW transformed our dated kitchen into a modern masterpiece. The team was professional, on-time, and delivered exceptional quality. Highly recommend!",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    name: "James Cooper",
    project: "Bathroom Renovation — Mosman",
    text: "The fixed-price guarantee gave us peace of mind. No surprises, no hidden costs. Our bathroom is stunning and the entire process was seamless.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
  {
    name: "Emily Ross",
    project: "Full House — Neutral Bay",
    text: "We renovated our entire home with MIC NSW. Having one dedicated team throughout was invaluable. They handled every detail with care and professionalism.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
  },
];

export default function TestimonialsShowcase() {
  return (
    <section className="bg-white py-20 lg:py-28 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Client Stories
          </p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-anthracite leading-tight">
            Trusted by <span className="text-sandstone">200+ Happy Homeowners</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.name}
              className={`bg-blueprint border border-border/50 p-8 rounded-lg hover:shadow-lg transition-all duration-300 transform animate-in fade-in`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-sandstone text-sandstone" />
                ))}
              </div>

              {/* Quote */}
              <Quote className="w-8 h-8 text-sandstone/20 mb-4" />
              <p className="text-anthracite/70 text-base leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="border-t border-border/50 pt-6">
                <p className="font-semibold text-anthracite text-sm">{testimonial.name}</p>
                <p className="text-sandstone text-xs font-medium mt-1">{testimonial.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}