import { useState } from "react";
import usePageMeta from "@/hooks/usePageMeta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, AlertCircle, Upload, ArrowRight } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function CustomInquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    projectType: "",
    projectDescription: "",
    budget: "",
    contactMethod: "email"
  });

  usePageMeta({
    title: "Custom Renovation Inquiry | MIC NSW",
    description: "Submit your custom renovation project details. Get a personalized quote for your unique renovation needs.",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Images must be under 5MB each");
        return;
      }
    }
    
    try {
      const newImages = [];
      for (const file of files) {
        const result = await base44.integrations.Core.UploadFile({ file });
        newImages.push(result.file_url);
      }
      setUploadedImages([...uploadedImages, ...newImages]);
    } catch (err) {
      setError("Failed to upload images. Please try again.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.projectDescription || !form.budget) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const quoteData = {
        name: form.name,
        email: form.contactMethod === "email" ? "inquiry_via_form" : "inquiry_via_whatsapp",
        phone: form.phone,
        project_type: "custom",
        budget: form.budget,
        message: `Address: ${form.address}\n\nProject Type: ${form.projectType}\n\nBudget: ${form.budget}\n\n${form.projectDescription}\n\nImages Provided: ${uploadedImages.length}\n\nPreferred Contact: ${form.contactMethod.toUpperCase()}`,
        status: "new"
      };

      await base44.entities.QuoteRequest.create(quoteData);

      const emailSubject = "New Custom Renovation Inquiry - MIC NSW";
      const emailBody = `Name: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\n\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nProject Details:\n${form.projectDescription}\n\nImages: ${uploadedImages.length} attached\n\nClient prefers to be contacted via: ${form.contactMethod.toUpperCase()}`;

      if (form.contactMethod === "email") {
        await base44.integrations.Core.SendEmail({
          to: "info@mic-nsw.com.au",
          subject: emailSubject,
          body: emailBody
        });
      } else {
        const whatsappMessage = `Hi, I have a custom renovation inquiry.\n\nName: ${form.name}\nPhone: ${form.phone}\nLocation: ${form.address}\nProject: ${form.projectType}\nBudget: ${form.budget}\n\nDetails: ${form.projectDescription}`;
        window.open(`https://wa.me/+61470640083?text=${encodeURIComponent(whatsappMessage)}`);
      }

      setSubmitted(true);
    } catch (err) {
      setError("Failed to submit inquiry. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <PageHeader
          label="Custom Renovation"
          title="Inquiry Submitted"
          description="Thank you for reaching out"
        />
        <section className="py-20 lg:py-28 bg-blueprint">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <CheckCircle className="w-16 h-16 text-sandstone mx-auto mb-6 animate-bounce" />
            <h3 className="text-3xl font-semibold text-anthracite mb-4">Inquiry Received</h3>
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for submitting your custom renovation inquiry. Our team will review your project details and contact you within 24–48 hours to discuss your vision and provide a detailed quote.
            </p>
            <div className="bg-sandstone/10 border border-sandstone/30 rounded-lg p-6 mb-8">
              <p className="text-sm text-anthracite/70">
                <span className="font-semibold">Next Steps:</span> We'll contact you via {form.contactMethod === "email" ? "email" : "WhatsApp"} with preliminary thoughts and timeline.
              </p>
            </div>
            <a href="/" className="inline-block">
              <Button className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none px-8 h-11 text-sm font-semibold">
                Return Home
              </Button>
            </a>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <PageHeader
        label="Let's Build Your Dream"
        title="Custom Renovation Inquiry"
        description="Share your vision for a custom renovation. Upload reference images and let our team create a tailored solution."
      />
      
      <section className="py-16 lg:py-24 bg-blueprint">
        <div className="max-w-2xl mx-auto px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 lg:p-12 border border-sandstone/30 shadow-lg">
            
            {error && (
              <div className="flex gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Full Name *</Label>
              <Input
                required
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Your Full Name"
                className="rounded-none h-11 border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Address / Location *</Label>
              <Input
                required
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                placeholder="Property Address (Suburb, NSW)"
                className="rounded-none h-11 border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Phone Number *</Label>
              <Input
                required
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="0400 000 000"
                className="rounded-none h-11 border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Project Type</Label>
              <Input
                value={form.projectType}
                onChange={(e) => handleChange("projectType", e.target.value)}
                placeholder="e.g., Full Home Renovation, Extension, Luxury Upgrade"
                className="rounded-none h-11 border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Budget Range *</Label>
              <Input
                required
                value={form.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
                placeholder="e.g., $25,000 - $50,000 or $80,000+"
                className="rounded-none h-11 border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-semibold text-anthracite">Project Description *</Label>
              <Textarea
                required
                value={form.projectDescription}
                onChange={(e) => handleChange("projectDescription", e.target.value)}
                placeholder="Tell us about your renovation vision. What are your goals? Any specific ideas, styles, or materials you're drawn to?"
                className="rounded-none min-h-[150px] border-sandstone/30 focus:border-sandstone"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold text-anthracite">Upload Reference Images (Optional)</Label>
              <label className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-sandstone/40 rounded-lg cursor-pointer hover:border-sandstone/60 hover:bg-sandstone/5 transition-all">
                <Upload className="w-5 h-5 text-sandstone" />
                <span className="text-sm text-muted-foreground">Click to upload or drag images</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              {uploadedImages.length > 0 && (
                <div className="flex items-center justify-between">
                  <div className="text-sm text-sandstone font-medium">
                    ✓ {uploadedImages.length} image{uploadedImages.length !== 1 ? "s" : ""} uploaded
                  </div>
                  <button
                    type="button"
                    onClick={() => setUploadedImages([])}
                    className="text-xs text-sandstone/70 hover:text-sandstone underline"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-sandstone hover:bg-sandstone/90 text-white rounded-none h-12 text-sm font-semibold tracking-wide"
            >
              {loading ? "Submitting..." : "Submit Inquiry"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-sandstone/10 border border-sandstone/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-sandstone font-bold">24</span>
              </div>
              <h4 className="font-semibold text-anthracite text-sm mb-1">Fast Response</h4>
              <p className="text-xs text-muted-foreground">We reply within 24–48 hours</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-sandstone/10 border border-sandstone/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-sandstone font-bold">✓</span>
              </div>
              <h4 className="font-semibold text-anthracite text-sm mb-1">No Obligation</h4>
              <p className="text-xs text-muted-foreground">Consultation and quote are free</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-sandstone/10 border border-sandstone/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-sandstone font-bold">📋</span>
              </div>
              <h4 className="font-semibold text-anthracite text-sm mb-1">Detailed Quote</h4>
              <p className="text-xs text-muted-foreground">Transparent pricing with no surprises</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-2xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-semibold text-anthracite mb-4">Prefer to Reach Out Directly?</h3>
          <p className="text-muted-foreground text-sm mb-8">Contact us now and let's discuss your renovation vision.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@mic-nsw.com.au?subject=Custom Renovation Inquiry&body=Hi,%0D%0A%0D%0AI'm interested in discussing a custom renovation project."
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-sandstone text-sandstone hover:bg-sandstone hover:text-white font-semibold text-sm rounded-none transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Us
            </a>
            <a
              href="https://wa.me/+61470640083?text=Hi,%20I%20have%20a%20custom%20renovation%20project%20I'd%20like%20to%20discuss."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-sandstone hover:bg-sandstone/90 text-white font-semibold text-sm rounded-none transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}