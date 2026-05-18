import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, CheckCircle2, Clock, Phone, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Service Area | AC Doctor Heating & Cooling",
  description:
    "AC Doctor serves Warner Robins, Macon, Perry, Bonaire, Kathleen, Centerville, and all of Middle Georgia with professional HVAC services.",
};

const primaryCities = [
  {
    name: "Warner Robins",
    desc: "Our home base — where AC Doctor was founded and continues to serve the most families.",
    highlight: true,
  },
  {
    name: "Macon",
    desc: "Full residential and light commercial HVAC services throughout the greater Macon area.",
    highlight: false,
  },
  {
    name: "Perry",
    desc: "Rapid response repairs and installations for Perry homeowners and businesses.",
    highlight: false,
  },
  {
    name: "Bonaire",
    desc: "Trusted by hundreds of Bonaire families for AC repair, installations, and tune-ups.",
    highlight: false,
  },
  {
    name: "Kathleen",
    desc: "Same-day availability for Kathleen residents — no long waits, no surprise fees.",
    highlight: false,
  },
  {
    name: "Centerville",
    desc: "Quick dispatch to Centerville homes for any heating or cooling emergency.",
    highlight: false,
  },
  {
    name: "Byron",
    desc: "Expert HVAC service reaching Byron and surrounding Peach County communities.",
    highlight: false,
  },
  {
    name: "Fort Valley",
    desc: "Comprehensive HVAC coverage for Fort Valley residents and local businesses.",
    highlight: false,
  },
  {
    name: "Hawkinsville",
    desc: "We regularly serve Hawkinsville with scheduled maintenance and emergency repairs.",
    highlight: false,
  },
];

const serviceHighlights = [
  "Same-day appointments available",
  "Serving a 60-mile radius from Warner Robins",
  "No extra charge for nearby suburbs",
  "Emergency service throughout the entire area",
  "Free estimates for new installations",
  "On-time arrival guarantee",
];

export default function ServiceAreaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-36 pb-28 lg:pt-48 lg:pb-40 overflow-hidden">
        <Image
          src="/service-area-hero.png"
          alt="AC Doctor service area map of Middle Georgia"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Middle Georgia</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            Our <span className="text-primary">Service Area</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            Proudly serving Warner Robins, Macon, Perry, and dozens of communities across Middle Georgia.
            If you&apos;re nearby, we can help.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:4785511300"
              className={buttonVariants({
                size: "lg",
                className: "bg-secondary hover:bg-secondary/90 text-white h-14 px-8 text-lg",
              })}
            >
              <Phone className="mr-2 h-5 w-5" />
              (478) 551-1300
            </a>
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-white text-black hover:bg-white hover:text-slate-900 h-14 px-8 text-lg",
              })}
            >
              Check My Area
            </Link>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Where We Work</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Cities We Serve</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              From Warner Robins to the surrounding communities — AC Doctor is your local HVAC expert.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {primaryCities.map((city, i) => (
              <div
                key={i}
                className={`rounded-3xl p-7 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  city.highlight
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                    : "bg-slate-50 border-slate-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <MapPin
                    className={`h-5 w-5 shrink-0 ${city.highlight ? "text-white" : "text-primary"}`}
                  />
                  <h3
                    className={`text-xl font-bold ${
                      city.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {city.name}
                  </h3>
                  {city.highlight && (
                    <span className="ml-auto text-xs font-bold bg-white/20 text-white px-2 py-0.5 rounded-full">
                      HQ
                    </span>
                  )}
                </div>
                <p className={city.highlight ? "text-white/80" : "text-slate-500"}>{city.desc}</p>
              </div>
            ))}
          </div>

          {/* Not in the list? */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 text-center max-w-3xl mx-auto">
            <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Don&apos;t See Your City?</h3>
            <p className="text-slate-500 text-lg mb-6">
              We serve a 60-mile radius around Warner Robins, GA. Give us a call — chances are we cover
              your area too.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:4785511300"
                className={buttonVariants({
                  size: "lg",
                  className: "bg-primary hover:bg-primary/90 text-white h-12 px-8",
                })}
              >
                <Phone className="mr-2 h-4 w-4" /> Call to Confirm
              </a>
              <Link
                href="/contact"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "border-slate-300 text-slate-700 hover:bg-slate-100 h-12 px-8",
                })}
              >
                Send Us a Message
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="w-full h-[450px] bg-slate-100 relative border-t border-slate-200">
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

      {/* Service Highlights */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 z-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Our Commitment</p>
              <h2 className="text-4xl font-black text-white mb-6 tracking-tight leading-tight">
                Local Service with <br />
                <span className="text-primary">No Boundaries.</span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                When you&apos;re dealing with a broken AC in the middle of a Georgia summer, the last thing
                you want is to hear "that&apos;s outside our area." We&apos;re committed to showing up when you
                need us most, wherever you are in Middle Georgia.
              </p>
              <div className="flex items-center gap-3 bg-secondary/10 border border-secondary/30 rounded-2xl p-4">
                <Clock className="h-6 w-6 text-secondary shrink-0" />
                <p className="text-white font-medium">
                  24/7 Emergency service available throughout our entire service area.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {serviceHighlights.map((highlight, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-white text-sm font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-slate-100 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Ready to Schedule Service?</h2>
          <p className="text-slate-500 text-lg mb-10 max-w-xl mx-auto">
            Our team is standing by to help homeowners and businesses across Middle Georgia.
          </p>
          <Link
            href="/contact"
            className={buttonVariants({
              size: "lg",
              className: "bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg",
            })}
          >
            Book an Appointment <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
