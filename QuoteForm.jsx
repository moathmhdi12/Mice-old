import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle, MapPin } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    project_type: "",
    budget: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Create quote request in database
      const quote = await base44.entities.QuoteRequest.create(form);
      
      // Send notifications (email + WhatsApp)
      await base44.functions.invoke("send-quote-notification", {
        quoteId: quote.id,
        name: form.name,
        email: form.email,
        phone: form.phone,
        project_type: form.project_type,
        budget: form.budget,
        message: form.message,
        location: form.location,
      });
      
      setLoading(false);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting quote:", error);
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 sm:py-16 animate-in fade-in duration-500">
        <CheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-sandstone mx-auto mb-4 sm:mb-6 animate-bounce" />
          <h3 className="text-xl sm:text-2xl font-semibold text-anthracite mb-2 sm:mb-3">Quote Request Received ✓</h3>
          <p className="text-sm sm:text-base text-muted-foreground max-w-sm mx-auto mb-4 sm:mb-6 px-4">
            Thank you! Our team will review your project details and contact you within 24 hours.
          </p>
          <p className="text-xs sm:text-sm text-anthracite/60">Check your email for confirmation details.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium text-anthracite">Full Name</Label>
          <Input
            required
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="John Smith"
            className="rounded-none h-10 sm:h-12 border-border/60 focus:border-sandstone text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium text-anthracite">Email</Label>
          <Input
            required
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="john@example.com"
            className="rounded-none h-10 sm:h-12 border-border/60 focus:border-sandstone text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium text-anthracite">Phone</Label>
          <Input
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="0400 000 000"
            className="rounded-none h-10 sm:h-12 border-border/60 focus:border-sandstone text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium text-anthracite">Location</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-sandstone pointer-events-none" />
            <Input
              value={form.location}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="e.g., Bondi, Parramatta"
              className="rounded-none h-10 sm:h-12 border-border/60 focus:border-sandstone pl-9 sm:pl-10 text-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-xs sm:text-sm font-medium text-anthracite">Project Type</Label>
          <Select onValueChange={(v) => handleChange("project_type", v)}>
            <SelectTrigger className="rounded-none h-10 sm:h-12 border-border/60 text-sm">
              <SelectValue placeholder="Select project type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kitchen">Kitchen Renovation</SelectItem>
              <SelectItem value="bathroom">Bathroom Renovation</SelectItem>
              <SelectItem value="full_home">Full Home Renovation</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs sm:text-sm font-medium text-anthracite">Budget Range</Label>
        <Select onValueChange={(v) => handleChange("budget", v)}>
          <SelectTrigger className="rounded-none h-10 sm:h-12 border-border/60 text-sm">
            <SelectValue placeholder="Select your budget range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="under_15k">Under $15,000</SelectItem>
            <SelectItem value="15k_25k">$15,000 – $25,000</SelectItem>
            <SelectItem value="25k_45k">$25,000 – $45,000</SelectItem>
            <SelectItem value="45k_plus">$45,000+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs sm:text-sm font-medium text-anthracite">Project Details</Label>
        <Textarea
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your renovation project..."
          className="rounded-none min-h-[100px] sm:min-h-[120px] border-border/60 focus:border-sandstone text-sm"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="bg-sandstone hover:bg-sandstone/90 text-white rounded-none h-10 sm:h-12 px-6 sm:px-8 text-xs sm:text-sm font-semibold tracking-wide w-full"
      >
        {loading ? "Sending..." : "Request Free Quote"}
        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
      </Button>
    </form>
  );
}