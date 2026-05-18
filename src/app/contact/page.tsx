import { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "Contact Us | AC Doctor Heating & Cooling",
  description: "Get in touch with AC Doctor Heating & Cooling. Request a quote or schedule service online today.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <Image
          src="/contact-hero.png"
          alt="AC Doctor customer support desk"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 relative z-20 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Contact <span className="text-primary">Us</span></h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            We're here to help with all your heating and cooling needs. Reach out for a free quote or to schedule service.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Form */}
            <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Request a Quote</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium text-slate-700">First Name</label>
                    <Input id="firstName" placeholder="John" className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium text-slate-700">Last Name</label>
                    <Input id="lastName" placeholder="Doe" className="bg-white border-slate-200" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">Email Address</label>
                    <Input id="email" type="email" placeholder="john@example.com" className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                    <Input id="phone" type="tel" placeholder="(123) 456-7890" className="bg-white border-slate-200" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-slate-700">Service Needed</label>
                  <select id="service" className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option value="" disabled selected>Select a service</option>
                    <option value="ac-repair">AC Repair</option>
                    <option value="ac-install">AC Installation</option>
                    <option value="heating-repair">Heating Repair</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700">Message (Optional)</label>
                  <Textarea id="message" placeholder="How can we help you?" className="min-h-[120px] bg-white border-slate-200" />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg">
                  Submit Request
                </Button>
                <p className="text-xs text-slate-500 text-center mt-4">
                  By submitting this form, you agree to our privacy policy. We will contact you shortly.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">Get in Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Phone</h3>
                    <a href="tel:4785511300" className="text-xl text-slate-600 hover:text-primary transition-colors block mb-1">(478) 551-1300</a>
                    <span className="inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded">24/7 Emergency Service</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Email</h3>
                    <a href="mailto:info@acdoctorga.com" className="text-lg text-slate-600 hover:text-primary transition-colors">info@acdoctorga.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Service Area</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Warner Robins, Macon, Perry, Bonaire, Kathleen, and surrounding Middle Georgia communities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Business Hours</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Monday - Friday: 8:00 AM - 6:00 PM<br/>
                      Saturday & Sunday: Emergency Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[450px] bg-slate-100 relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3360.5868019412897!2d-83.66865899999999!3d32.6171934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f3e11661f693df%3A0x1f63dee83fe12ef5!2sAC%20Doctor%20-%20Heating%20%26%20Cooling!5e0!3m2!1sen!2s!4v1779083918138!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale contrast-125 opacity-90 hover:grayscale-0 transition-all duration-500"
        />
      </section>
    </>
  );
}
