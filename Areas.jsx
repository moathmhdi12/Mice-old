import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const areas = [
  {
    region: "North Shore",
    suburbs: ["Mosman", "Neutral Bay", "Cremorne", "Crows Nest", "St Leonards", "Lane Cove", "Chatswood", "Willoughby"],
    keyword: "Kitchen & Bathroom Renovation North Shore",
  },
  {
    region: "Northern Beaches",
    suburbs: ["Manly", "Dee Why", "Collaroy", "Narrabeen", "Mona Vale", "Avalon", "Palm Beach", "Brookvale"],
    keyword: "Bathroom Renovation Northern Beaches",
  },
  {
    region: "Eastern Suburbs",
    suburbs: ["Bondi", "Double Bay", "Woollahra", "Paddington", "Randwick", "Coogee", "Maroubra", "Bronte"],
    keyword: "Kitchen Renovation Eastern Suburbs Sydney",
  },
  {
    region: "Inner West",
    suburbs: ["Balmain", "Leichhardt", "Newtown", "Glebe", "Rozelle", "Annandale", "Drummoyne", "Petersham"],
    keyword: "Home Renovation Inner West Sydney",
  },
  {
    region: "Lower North Shore",
    suburbs: ["Kirribilli", "McMahons Point", "Lavender Bay", "Waverton", "Wollstonecraft", "Cammeray", "Naremburn"],
    keyword: "Renovation Lower North Shore Sydney",
  },
  {
    region: "Western Sydney & Parramatta",
    suburbs: ["Parramatta", "Strathfield", "Burwood", "Homebush", "Auburn", "Merrylands", "Seven Hills", "Baulkham Hills"],
    keyword: "Home Renovation Parramatta",
  },
  {
    region: "Hills District",
    suburbs: ["Castle Hill", "Kellyville", "Rouse Hill", "Bella Vista", "Norwest", "Dural", "Cherrybrook", "West Pennant Hills"],
    keyword: "Kitchen Renovation Hills District Sydney",
  },
  {
    region: "Sutherland Shire",
    suburbs: ["Cronulla", "Miranda", "Caringbah", "Sylvania", "Engadine", "Gymea", "Woolooware"],
    keyword: "Bathroom Renovation Sutherland Shire",
  },
];

export default function Areas() {
  usePageMeta({
    title: "Renovation Services Across Sydney | Local Builders Near You | MIC NSW",
    description: "MIC NSW provides premium renovation services across Sydney including Parramatta, Northern Beaches, North Shore, Eastern Suburbs and surrounding suburbs. Licensed & insured.",
    keywords: "kitchen renovation Sydney, bathroom renovation Northern Beaches, home renovation Parramatta, renovation contractor Sydney suburbs, MIC NSW service area",
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Where We Work"
        title="Areas We Serve Across Sydney"
        description="MIC NSW delivers premium kitchen, bathroom, and full home renovations to homeowners right across Greater Sydney."
      />

      {/* Overview */}
      <section className="py-20 lg:py-28 bg-blueprint">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-sandstone text-xs font-semibold tracking-[0.2em] uppercase mb-4">Our Coverage</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-anthracite tracking-tight mb-6">
              Sydney-Wide Renovation Specialists
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              From the Northern Beaches to Parramatta, from the Eastern Suburbs to the Hills District, MIC NSW services all of Greater Sydney. We are an Australian company and every project is completed directly by our team — ensuring consistent quality and full accountability on every renovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {areas.map((area) => (
              <div key={area.region} className="bg-white border border-border/60 p-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-4 h-4 text-sandstone mt-0.5 shrink-0" />
                  <div>
                    <h3 className="text-base font-semibold text-anthracite leading-tight">{area.region}</h3>
                    <p className="text-[10px] text-sandstone font-semibold tracking-widest uppercase mt-1">{area.keyword}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {area.suburbs.map((s) => (
                    <li key={s} className="text-sm text-muted-foreground">{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content block */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Kitchen Renovation Sydney</h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                MIC NSW has completed hundreds of kitchen renovations across Sydney — from compact inner-city apartments to large family homes on the North Shore and Northern Beaches. Our kitchens are designed for the way Sydney families actually live, with custom cabinetry, premium stone benchtops, and integrated appliances that stand the test of time.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Bathroom Renovation Northern Beaches</h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                The Northern Beaches is one of our most active service areas. Coastal homes require careful attention to waterproofing, moisture-resistant materials, and ventilation. Our bathroom renovations on the Northern Beaches are completed by licensed waterproofers and tilers who understand the specific demands of beachside properties.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Home Renovation Parramatta</h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Western Sydney and Parramatta represent some of Sydney's fastest-growing renovation markets. MIC NSW regularly services homeowners in Parramatta, Strathfield, Burwood, and surrounding suburbs with the same premium quality and fixed-price certainty offered across all our service areas.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-anthracite mb-4">Don't See Your Suburb?</h2>
              <p className="text-muted-foreground leading-relaxed text-sm mb-4">
                If your suburb isn't listed above, contact us anyway — we frequently travel to areas outside our standard zones for the right project. Call us on <a href="tel:0470640083" className="text-sandstone hover:underline font-medium">0470 640 083</a> or submit an enquiry online to check availability in your area.
              </p>
              <Link to="/contact">
                <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-6 h-11 text-sm font-semibold tracking-wide">
                  Check Your Suburb <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}