const steps = [
  { num: "01", title: "Free Consultation", desc: "We discuss your vision, goals, and budget — no obligation." },
  { num: "02", title: "On-Site Inspection", desc: "Our team visits your property to assess the full scope of work." },
  { num: "03", title: "Fixed Quote", desc: "Receive a transparent, fixed-price quote with no hidden costs." },
  { num: "04", title: "Construction Phase", desc: "Our licensed tradespeople execute the project with care and precision." },
  { num: "05", title: "Handover", desc: "Final inspection and walkthrough — we don't leave until you're 100% happy." },
];

export default function ProcessSection() {
  return (
    <section className="bg-navy py-20 lg:py-28 border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">How We Work</p>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white leading-tight">
            Our <span className="text-gold">Process</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] h-px bg-gold/25 z-0" style={{ width: "calc(100% - 4rem)" }} />
              )}
              <div className="relative z-10 w-16 h-16 flex items-center justify-center bg-gold text-white font-bold text-lg mb-4">
                {step.num}
              </div>
              <h3 className="font-semibold text-white text-sm mb-2">{step.title}</h3>
              <p className="text-white/50 text-xs leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}