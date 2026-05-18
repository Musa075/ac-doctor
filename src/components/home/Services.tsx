import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Wrench, ThermometerSun, Wind, Droplets, Fan, Flame, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "AC Repair",
    description: "Fast, reliable diagnostics and repair for all makes and models of air conditioners.",
    icon: Wrench,
    href: "/services/ac-repair",
  },
  {
    title: "AC Installation",
    description: "Expert installation of high-efficiency cooling systems tailored to your home.",
    icon: Fan,
    href: "/services/ac-installation",
  },
  {
    title: "Heating Repair",
    description: "Don't get left in the cold. We fix furnaces and heat pumps quickly and affordably.",
    icon: Flame,
    href: "/services/heating-repair",
  },
  {
    title: "Heat Pumps",
    description: "Energy-efficient heating and cooling solutions in one versatile system.",
    icon: ThermometerSun,
    href: "/services/heat-pumps",
  },
  {
    title: "Mini Splits",
    description: "Ductless solutions for precise temperature control in specific rooms or additions.",
    icon: Settings,
    href: "/services/mini-splits",
  },
  {
    title: "Indoor Air Quality",
    description: "Breathe easier with whole-home purifiers, humidifiers, and improved ventilation.",
    icon: Wind,
    href: "/services/indoor-air-quality",
  },
];

export function Services() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Comprehensive Heating & Cooling Solutions</h3>
          <p className="text-slate-600 text-lg">
            From emergency repairs to full system replacements, our expert technicians handle all your residential and commercial HVAC needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-0 shadow-md hover:shadow-xl transition-shadow duration-300 group bg-white">
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-600 text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
              <CardFooter>
                <Link href={service.href} className={buttonVariants({ variant: "ghost", className: "p-0 hover:bg-transparent text-primary font-semibold group/btn flex items-center" })}>
                  Learn More 
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
