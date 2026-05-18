import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ThermometerSun } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <ThermometerSun className="h-8 w-8 text-primary" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold leading-none text-white tracking-tight">AC Doctor</span>
                <span className="text-xs font-semibold text-secondary tracking-widest uppercase">Heating & Cooling</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Fast, reliable, and honest heating and cooling services. Serving our local community with expert HVAC repairs, installations, and maintenance since 2010.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Services", href: "/services" },
                { name: "Service Area", href: "/service-area" },
                { name: "Financing Options", href: "/financing" },
                { name: "Maintenance Plan", href: "/maintenance-plan" },
                { name: "Our Location", href: "https://maps.google.com/?q=AC+Doctor+-+Heating+%26+Cooling+Warner+Robins", isExternal: true },
              ].map((link) => (
                <li key={link.name}>
                  {link.isExternal ? (
                    <a 
                      href={link.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-sm hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="h-1 w-1 bg-primary rounded-full"></span>
                      {link.name}
                    </a>
                  ) : (
                    <Link href={link.href} className="text-sm hover:text-primary transition-colors flex items-center gap-2">
                      <span className="h-1 w-1 bg-primary rounded-full"></span>
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Top Services</h3>
            <ul className="space-y-3">
              {[
                { name: "AC Repair & Install", href: "/services/ac-repair" },
                { name: "Furnace Repair", href: "/services/furnace-repair" },
                { name: "Heat Pump Systems", href: "/services/heat-pumps" },
                { name: "Mini Split Installs", href: "/services/mini-splits" },
                { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
                { name: "Emergency HVAC", href: "/emergency" },
              ].map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-sm hover:text-primary transition-colors flex items-center gap-2">
                    <span className="h-1 w-1 bg-primary rounded-full"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <a href="tel:4785511300" className="hover:text-white transition-colors font-medium block">(478) 551-1300</a>
                  <span className="text-xs text-slate-500 block mt-1">24/7 Emergency Service Available</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <a href="mailto:info@acdoctorga.com" className="hover:text-white transition-colors">info@acdoctorga.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <a 
                  href="https://maps.google.com/?q=AC+Doctor+-+Heating+%26+Cooling+Warner+Robins" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-primary transition-colors leading-relaxed"
                >
                  Serving Warner Robins, GA<br />
                  and surrounding areas
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Mon - Fri: 8:00 AM - 6:00 PM<br />
                  Sat - Sun: Emergency Only
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="container mx-auto px-4 md:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} AC Doctor Heating & Cooling. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
