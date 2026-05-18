import { Metadata } from "next";
import Image from "next/image";
import { Services } from "@/components/home/Services";

export const metadata: Metadata = {
  title: "HVAC Services | AC Doctor Heating & Cooling",
  description: "Comprehensive heating and air conditioning services including repair, installation, and maintenance.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <Image
          src="/services-hero.png"
          alt="AC Doctor HVAC Services"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 relative z-20 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Our <span className="text-primary">Services</span></h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Professional HVAC repair, replacement, and maintenance for residential and light commercial properties.
          </p>
        </div>
      </section>
      
      {/* Reuse the Services component from the homepage */}
      <Services />
    </>
  );
}
