import { Link } from "react-router-dom";
import { Instagram, Facebook, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://media.base44.com/images/public/6a109ce14107bcd49881234c/974089fd4_Removebackgroundproject-23May2026at052007.png"
                alt="MIC NSW Logo"
                className="h-16 w-auto object-contain"
              />
              <div className="border-l border-white/20 pl-4">
                <p className="text-white font-semibold text-lg tracking-wide leading-tight">MIC NSW</p>
                <p className="text-gold text-xs tracking-widest uppercase mt-0.5">Transforming Spaces</p>
                <p className="text-white/40 text-xs tracking-widest uppercase">Elevating Lifestyles</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-md">
              Premium renovation specialists servicing Sydney homeowners. Licensed, insured, and committed to delivering exceptional quality on every project.
            </p>

            <a
              href="tel:0470640083"
              className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-gold hover:text-gold/80 transition-colors"
            >
              <Phone className="w-4 h-4" />
              0470 640 083
            </a>

            <div className="flex items-center gap-3 mt-4">
              <a
                href="https://www.facebook.com/share/1HNsivyEzu/"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide border border-white/20 hover:border-gold hover:text-gold text-white/70 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
                Facebook
              </a>
              <a
                href="https://www.instagram.com/mic.nsw/?hl=en"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide border border-white/20 hover:border-gold hover:text-gold text-white/70 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
              <a
                href="https://wa.me/+61470640083?text=Hello"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-gold hover:bg-gold/90 text-white transition-all duration-200"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gold mb-4 pb-3 border-b border-gold/20">Navigation</h4>
            <div className="space-y-3">
              <Link to="/" className="block text-sm text-white/60 hover:text-gold transition-colors">Home</Link>
              <Link to="/services" className="block text-sm text-white/60 hover:text-gold transition-colors">Services</Link>
              <Link to="/areas" className="block text-sm text-white/60 hover:text-gold transition-colors">Areas</Link>
              <Link to="/about" className="block text-sm text-white/60 hover:text-gold transition-colors">About Us</Link>
              <Link to="/contact" className="block text-sm text-white/60 hover:text-gold transition-colors">Contact Us</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gold mb-4 pb-3 border-b border-gold/20">Services</h4>
            <div className="space-y-3">
              <Link to="/services" className="block text-sm text-white/60 hover:text-gold transition-colors">All Services</Link>
              <Link to="/kitchen-renovation-sydney" className="block text-sm text-white/60 hover:text-gold transition-colors">Kitchen Renovations</Link>
              <Link to="/bathroom-renovation-sydney" className="block text-sm text-white/60 hover:text-gold transition-colors">Bathroom Renovations</Link>
              <Link to="/full-house-renovation" className="block text-sm text-white/60 hover:text-gold transition-colors">Full House Renovation</Link>
              <Link to="/luxury-renovations-sydney" className="block text-sm text-white/60 hover:text-gold transition-colors">Luxury Renovations</Link>
              <Link to="/projects" className="block text-sm text-white/60 hover:text-gold transition-colors">Our Projects</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a href="mailto:info@mic-nsw.com.au?subject=Website Inquiry&body=Hello,%0D%0A%0D%0AI am reaching out from your website to inquire about your renovation services." className="bg-gold hover:bg-gold/90 text-white px-6 py-3 text-sm font-semibold text-center transition-all duration-200">
              Email Us
            </a>
            <a href="https://wa.me/+61470640083?text=Hello%20I%20am%20reaching%20out%20from%20your%20website%20to%20inquire%20about%20your%20renovation%20services" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-white px-6 py-3 text-sm font-semibold text-center transition-all duration-200">
              <svg className="w-5 h-5 inline-block mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              More Inquiries
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-white/40">
            <span>© 2026 MIC NSW Pty Ltd. All rights reserved.</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>ABN: 51 665 533 282</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>Contractor Licence: 393630C</span>
          </div>
          <p className="text-xs text-white/40">Licensed & Insured Renovation Specialists — Sydney, NSW</p>
        </div>
      </div>
    </footer>
  );
}