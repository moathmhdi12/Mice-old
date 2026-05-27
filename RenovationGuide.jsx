import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function RenovationGuide() {
  usePageMeta({
    title: "Complete Guide to Kitchen & Bathroom Renovations in Sydney | MIC NSW",
    description: "Expert advice on planning, budgeting and managing a kitchen or bathroom renovation in Sydney. Learn about costs, council approvals, choosing a licensed contractor, and 2025–2026 trends.",
    keywords: "Sydney renovation guide, kitchen renovation guide, bathroom renovation Sydney, renovation cost Sydney, NSW renovation tips, how to renovate kitchen bathroom",
  });
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24 lg:pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">

          <header className="mb-12">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Expert Advice</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-anthracite tracking-tight leading-tight mb-6">
              The Complete Guide to Kitchen & Bathroom Renovations in Sydney
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Everything Sydney homeowners need to know before starting a renovation — from budgeting and planning to choosing the right licensed builder.
            </p>
          </header>

          <article className="prose prose-lg max-w-none text-anthracite/80 space-y-10">

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Why Renovate Your Kitchen or Bathroom?</h2>
              <p className="leading-relaxed mb-4">
                Kitchen and bathroom renovations consistently deliver the highest return on investment of any home improvement in the Sydney property market. Whether you're preparing your home for sale, upgrading your daily living experience, or addressing outdated plumbing and electrical systems, a professionally managed renovation adds lasting value to one of your most significant assets.
              </p>
              <p className="leading-relaxed">
                According to real estate data, a premium kitchen renovation can add between 5–15% to a Sydney home's resale value, while a well-executed bathroom transformation can recoup 70–80% of its cost at sale. Beyond financials, the quality-of-life improvements — from better storage solutions to energy-efficient appliances and modern waterproofing systems — make renovation one of the smartest decisions a homeowner can make.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Understanding Renovation Costs in Sydney</h2>
              <p className="leading-relaxed mb-4">
                Renovation costs in Sydney vary considerably based on the scope of work, materials selected, and the complexity of structural or plumbing changes required. As a general guide, kitchen renovations in Sydney range from $15,000 for a standard refresh through to $60,000 or more for a fully bespoke, luxury kitchen with premium stone benchtops and European appliances. Bathroom renovations typically range from $10,000 for an essential upgrade to $40,000+ for a high-end spa-style ensuite.
              </p>
              <p className="leading-relaxed mb-4">
                The most important factor in controlling costs is obtaining a fixed-price quote from a licensed builder before any work begins. Fixed-price contracts protect you from cost blowouts and ensure your builder is accountable for delivering exactly what was agreed — on time and within budget.
              </p>
              <p className="leading-relaxed">
                At MIC NSW, every project begins with a detailed, transparent fixed-price quote. There are no hidden costs, no provisional sums, and no surprises — just a clear scope of work and a price you can rely on from day one.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">How to Choose a Renovation Contractor in NSW</h2>
              <p className="leading-relaxed mb-4">
                Choosing the right contractor is the single most important decision you'll make in your renovation journey. In New South Wales, any renovation work over $5,000 must be carried out by a licensed contractor. Always verify your builder's contractor licence number through the NSW Fair Trading website before signing any contract.
              </p>
              <p className="leading-relaxed mb-4">
                MIC NSW holds Contractor Licence 393630C and ABN 51 665 533 282, and all our tradespeople — including plumbers, electricians, and tilers — are fully licensed and insured. We are committed to full compliance with the Home Building Act 1989 and carry both public liability and home building compensation insurance on every project.
              </p>
              <p className="leading-relaxed">
                Beyond licensing, look for a contractor with a documented portfolio of completed projects, genuine client references, and a clear communication process. A reputable builder will never ask for more than 10% deposit upfront, will provide a written contract, and will walk you through every stage of the project timeline before work begins.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">The MIC NSW Renovation Process</h2>
              <p className="leading-relaxed mb-4">
                Our four-step process is designed to make your renovation as smooth and stress-free as possible. It begins with a free, no-obligation consultation at your property, where our team assesses the existing space, discusses your vision, and provides honest guidance on what's achievable within your budget.
              </p>
              <p className="leading-relaxed mb-4">
                Following the consultation, we prepare a detailed fixed-price quote covering every aspect of the project — from demolition and waterproofing through to tiling, joinery, fixtures, and final finishing. Once approved, a dedicated project manager is assigned to your job and will be your single point of contact throughout the build.
              </p>
              <p className="leading-relaxed">
                All our projects are completed by our own trusted trades network, not subcontracted to unknown parties. This ensures consistent quality control at every stage. Upon completion, we conduct a formal defects inspection and provide all relevant certificates of compliance for structural, electrical, and plumbing works.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Kitchen Renovation Trends in Sydney (2025–2026)</h2>
              <p className="leading-relaxed mb-4">
                Sydney homeowners are currently favouring open-plan kitchen designs that integrate seamlessly with dining and living areas. Waterfall island benches in Calacatta marble or engineered stone remain the most requested feature, followed closely by integrated appliances, butler's pantries, and feature pendant lighting.
              </p>
              <p className="leading-relaxed">
                In terms of colour and finish, warm tones are dominating — think limewash whites, fluted timber veneer cabinetry, and brushed brass or matte black tapware. Smart kitchen technology, including integrated charging stations, motion-sensor taps, and induction cooktops with downdraft ventilation, is increasingly requested across all price tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Bathroom Renovation Considerations for Sydney Homes</h2>
              <p className="leading-relaxed mb-4">
                Bathroom renovations in Sydney require careful attention to waterproofing compliance under the Australian Standard AS 3740. Improper waterproofing is the leading cause of renovation defects and can result in significant structural damage if not addressed correctly. All MIC NSW bathroom renovations are completed by licensed waterproofing specialists and backed by a full compliance certificate.
              </p>
              <p className="leading-relaxed">
                Popular bathroom features in Sydney's premium market include freestanding baths, large-format porcelain or natural stone tiles, frameless glass shower screens, heated towel rails, and in-floor hydronic heating. For ensuite renovations, dual vanities and integrated niche shelving are consistently among the most requested additions.
              </p>
            </section>

            <section className="bg-blueprint border border-border/60 p-8 not-prose">
              <h2 className="text-xl font-semibold text-anthracite mb-3">Ready to Start Your Renovation?</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                MIC NSW provides free, fixed-price quotes for kitchen, bathroom, and full home renovations across Greater Sydney. Contact our team today to book your on-site consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact">
                  <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-6 h-11 text-sm font-semibold tracking-wide">
                    Get a Free Quote
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" className="rounded-none px-6 h-11 text-sm font-medium tracking-wide border-anthracite/30 text-anthracite">
                    View Our Services
                  </Button>
                </Link>
              </div>
            </section>

          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}