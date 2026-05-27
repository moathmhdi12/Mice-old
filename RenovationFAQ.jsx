import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const faqs = [
  {
    q: "Do I need council approval for a kitchen or bathroom renovation in NSW?",
    a: "Most kitchen and bathroom renovations in NSW are classified as exempt development and do not require council approval, provided they do not involve structural changes, heritage impacts, or exceed certain thresholds. However, any work involving changes to load-bearing walls, external alterations, or heritage-listed properties will require a Development Application (DA) or Complying Development Certificate (CDC). MIC NSW will advise you on the specific requirements for your project during the initial consultation."
  },
  {
    q: "How long does a kitchen renovation take?",
    a: "A standard kitchen renovation in Sydney typically takes between 3 and 5 weeks from the start of demolition to final completion. Premium and luxury kitchen projects with bespoke joinery, imported stone, or structural changes can take 6 to 10 weeks. The timeline depends heavily on material lead times — particularly custom cabinetry and stone benchtops — so early planning and material selection is key. MIC NSW provides a detailed project schedule before work begins and keeps you updated throughout every stage."
  },
  {
    q: "How long does a bathroom renovation take?",
    a: "A bathroom renovation in Sydney generally takes 2 to 4 weeks for a standard or premium scope. Luxury projects with custom tiling, steam systems, or structural layout changes may take 4 to 6 weeks. Waterproofing requires a mandatory curing period before tiling can proceed, which factors into the overall timeline. We always build compliance hold points into our schedule to ensure every stage meets Australian Standards before progressing."
  },
  {
    q: "What is included in a fixed-price quote?",
    a: "A MIC NSW fixed-price quote covers every item required to complete your renovation to the agreed specification — including demolition, waterproofing, tiling, cabinetry, benchtops, fixtures, plumbing, electrical, and project management. There are no provisional sums or hidden extras. If something is not in the quote, it won't be charged. Any variations requested by the client after the contract is signed are documented in a written variation order with a clear cost before proceeding."
  },
  {
    q: "Is MIC NSW licensed and insured?",
    a: "Yes. MIC NSW holds NSW Contractor Licence 393630C and ABN 51 665 533 282. All renovations are carried out by licensed tradespeople across all disciplines — plumbing, electrical, waterproofing, and carpentry. We carry full public liability insurance and home building compensation (HBC) insurance on every residential project, as required by the Home Building Act 1989. Certificates of insurance are available on request prior to signing any contract."
  },
  {
    q: "Can I live at home during the renovation?",
    a: "For bathroom renovations, it is often possible to remain at home, particularly if a second bathroom is available. Kitchen renovations require the kitchen to be fully decommissioned during the build, which most clients find manageable with temporary cooking arrangements for the project duration. For full home renovations, we generally recommend alternative accommodation depending on the scope. Our project manager will discuss practical logistics with you before the build commences."
  },
  {
    q: "What areas of Sydney does MIC NSW service?",
    a: "MIC NSW services all of Greater Sydney, including the Eastern Suburbs, North Shore, Lower North Shore, Upper North Shore, Northern Beaches, Inner West, Western Sydney, Hills District, and the Sutherland Shire. Contact us to confirm availability in your specific suburb. We do not currently service regional NSW."
  },
  {
    q: "What is the minimum deposit required?",
    a: "Under the NSW Home Building Act, builders cannot request more than 10% deposit for residential contracts under $20,000, and no more than 5% for contracts over $20,000. MIC NSW adheres strictly to these legal requirements. Progress payments are structured around defined project milestones — such as completion of demolition, completion of waterproofing, and delivery of cabinetry — so you only pay for work that has been completed."
  },
  {
    q: "Do you offer a warranty on your work?",
    a: "Yes. All MIC NSW renovations are backed by statutory warranty under the NSW Home Building Act 1989. This includes a 6-year major defects warranty and a 2-year warranty on all other defective work. In addition, we provide manufacturer warranties on all fixtures, appliances, and materials used. Our project manager conducts a formal defects inspection at practical completion, and any items identified are rectified before final payment is released."
  },
  {
    q: "How do I get started with MIC NSW?",
    a: "Getting started is simple. Contact us via phone, email, WhatsApp, or the online quote form on our Contact page. We'll arrange a free, no-obligation on-site consultation at a time that suits you. Our team will assess your space, discuss your vision and budget, and prepare a detailed fixed-price quote — typically within 3 to 5 business days of the site visit. There is no cost and no obligation to proceed."
  },
];

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border/60 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-start justify-between gap-4"
      >
        <span className="text-base font-medium text-anthracite leading-snug">{faq.q}</span>
        <span className="text-sandstone text-xl font-light shrink-0 mt-0.5">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <p className="text-sm text-muted-foreground leading-relaxed pb-5">{faq.a}</p>
      )}
    </div>
  );
}

export default function RenovationFAQ() {
  usePageMeta({
    title: "Renovation FAQs Sydney — Kitchen & Bathroom Questions | MIC NSW",
    description: "Answers to Sydney homeowners' most common renovation questions — council approvals, costs, timelines, waterproofing, deposits, warranties and more. MIC NSW Licence 393630C.",
    keywords: "renovation FAQ Sydney, kitchen renovation questions, bathroom renovation FAQ, NSW renovation approval, renovation warranty Sydney, MIC NSW FAQ",
  });
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24 lg:pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">

          <header className="mb-14">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Common Questions</p>
            <h1 className="text-4xl md:text-5xl font-semibold text-anthracite tracking-tight leading-tight mb-6">
              Frequently Asked Questions — Sydney Home Renovations
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Answers to the most common questions Sydney homeowners ask before starting a kitchen or bathroom renovation with MIC NSW.
            </p>
          </header>

          <section className="bg-white border border-border/60 px-6 lg:px-10 mb-14">
            {faqs.map((faq) => (
              <FAQItem key={faq.q} faq={faq} />
            ))}
          </section>

          <section className="bg-blueprint border border-border/60 p-8">
            <h2 className="text-xl font-semibold text-anthracite mb-3">Have a question we haven't answered?</h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Our team is happy to answer any questions you have about your renovation project — no obligation, no pressure.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/contact">
                <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-6 h-11 text-sm font-semibold tracking-wide">
                  Get in Touch
                </Button>
              </Link>
              <Link to="/renovation-guide">
                <Button variant="outline" className="rounded-none px-6 h-11 text-sm font-medium tracking-wide border-anthracite/30 text-anthracite">
                  Read Our Renovation Guide
                </Button>
              </Link>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}