import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

// This would normally come from a CMS or database
const serviceData = {
  "ac-repair": {
    title: "AC Repair",
    description: "Fast, reliable diagnostics and repair for all makes and models of air conditioners.",
    longDescription: "When your air conditioner breaks down in the middle of a Georgia summer, you need fast, reliable service. Our expert technicians are trained to diagnose and repair all makes and models of AC units quickly and efficiently.",
    benefits: ["Same-Day Service", "All Makes & Models", "Upfront Pricing", "Guaranteed Workmanship"],
    heroImage: "/services/ac-repair-hero.png",
  },
  "ac-installation": {
    title: "AC Installation",
    description: "Expert installation of high-efficiency cooling systems tailored to your home.",
    longDescription: "Upgrading to a new, high-efficiency air conditioning system can save you money on energy bills and improve your home's comfort. We offer expert installation services tailored to your specific needs and budget.",
    benefits: ["Free In-Home Estimates", "High-Efficiency Systems", "Flexible Financing", "Professional Installation"],
    heroImage: "/services/ac-installation-hero.png",
  },
  "heating-repair": {
    title: "Heating Repair",
    description: "Don't get left in the cold. We fix furnaces and heat pumps quickly and affordably.",
    longDescription: "A broken furnace or heat pump can make your home uncomfortable and unsafe during the winter months. Our team provides prompt and professional heating repair services to restore your comfort as quickly as possible.",
    benefits: ["24/7 Emergency Service", "Furnace & Heat Pump Experts", "Safety Inspections", "Affordable Rates"],
    heroImage: "/services/heating-repair-hero.png",
  },
  "heat-pumps": {
    title: "Heat Pumps",
    description: "Energy-efficient heating and cooling solutions in one versatile system.",
    longDescription: "Heat pumps are a versatile and energy-efficient solution for both heating and cooling your home. We specialize in the installation, maintenance, and repair of heat pump systems to ensure year-round comfort.",
    benefits: ["Energy Efficient", "Dual Functionality", "Environmentally Friendly", "Expert Service"],
    heroImage: "/services/heat-pumps-hero.png",
  },
  "mini-splits": {
    title: "Mini Splits",
    description: "Ductless solutions for precise temperature control in specific rooms or additions.",
    longDescription: "Ductless mini-split systems are perfect for homes without ductwork, room additions, or areas that are difficult to heat or cool. We offer customized ductless solutions for precise temperature control.",
    benefits: ["No Ductwork Required", "Individual Room Control", "High Efficiency", "Quiet Operation"],
    heroImage: "/services/mini-splits-hero.png",
  },
  "indoor-air-quality": {
    title: "Indoor Air Quality",
    description: "Breathe easier with whole-home purifiers, humidifiers, and improved ventilation.",
    longDescription: "The air inside your home can be more polluted than the air outside. We offer a range of indoor air quality solutions, including purifiers, humidifiers, and improved ventilation, to help you breathe easier.",
    benefits: ["Whole-Home Purifiers", "Humidity Control", "Ventilation Improvements", "Healthier Living Environment"],
    heroImage: "/services/indoor-air-quality-hero.png",
  },
};

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return Object.keys(serviceData).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceData[slug as keyof typeof serviceData];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | AC Doctor Heating & Cooling`,
    description: service.description,
  };
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = serviceData[slug as keyof typeof serviceData];

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 relative z-20">
          <Link href="/services" className="inline-flex items-center text-primary hover:text-primary/80 font-medium mb-6 transition-colors">
            <ArrowRight className="mr-2 h-4 w-4 rotate-180" /> Back to All Services
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">{service.title}</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            {service.description}
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-20">
            
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Expert {service.title} in Middle Georgia</h2>
              <div className="prose prose-lg text-slate-600 max-w-none mb-10">
                <p>{service.longDescription}</p>
                <p>
                  At AC Doctor, we pride ourselves on delivering top-notch service with a focus on customer satisfaction. Our technicians are fully licensed, insured, and continuously trained on the latest HVAC technologies.
                </p>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-6">Why Choose Us for {service.title}?</h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-10">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                    <span className="font-medium text-slate-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Need Service Now?</h3>
                <p className="text-slate-600 mb-6">Our technicians are standing by to assist you.</p>
                <Link href="/contact" className={buttonVariants({ variant: "default", size: "lg", className: "w-full bg-primary hover:bg-primary/90 text-white mb-4" })}>
                  Request a Quote
                </Link>
                <a href="tel:4785511300" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full border-secondary text-secondary hover:bg-secondary hover:text-white" })}>
                  Call (478) 551-1300
                </a>
              </div>

              <div className="bg-slate-900 p-8 rounded-3xl text-white text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full filter blur-[50px] opacity-20"></div>
                <h3 className="text-xl font-bold mb-4 relative z-10">Join Our Comfort Club</h3>
                <p className="text-slate-300 text-sm mb-6 relative z-10">Get priority service, discounts on repairs, and two seasonal tune-ups.</p>
                <Link href="/maintenance-plan" className={buttonVariants({ variant: "link", className: "text-primary hover:text-primary/80 p-0 relative z-10" })}>
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
