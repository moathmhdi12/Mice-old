export default function PageHeader({ label, title, description }) {
  return (
    <section className="pt-32 lg:pt-40 pb-16 lg:pb-20 bg-navy border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
          {label}
        </p>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-white/60 mt-4 max-w-xl text-base leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}