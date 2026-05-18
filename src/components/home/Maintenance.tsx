import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

export function Maintenance() {
  const benefits = [
    "Two seasonal tune-ups per year (Spring AC, Fall Heating)",
    "Priority scheduling for all service calls",
    "15% discount on all repairs and parts",
    "No overtime charges—ever",
    "Extended equipment lifespan",
    "Lower monthly energy bills",
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2">
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Comfort Club Membership</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              Prevent Breakdowns Before They Happen.
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Regular maintenance is the key to a reliable, efficient HVAC system. Our Comfort Club Membership ensures your equipment runs at peak performance all year long, saving you money on energy bills and preventing costly repairs.
            </p>
            
            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0">
            <Card className="border-2 border-primary shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-accent text-white font-bold text-sm px-4 py-1 rounded-bl-lg z-10">
                Most Popular
              </div>
              <CardHeader className="bg-slate-900 text-white text-center pb-8 pt-10">
                <CardTitle className="text-2xl font-bold mb-2">Annual Maintenance Plan</CardTitle>
                <CardDescription className="text-slate-300 text-base">Complete peace of mind for your home.</CardDescription>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-black">$199</span>
                  <span className="text-slate-400 font-medium">/ year</span>
                </div>
              </CardHeader>
              <CardContent className="pt-8">
                <p className="text-center text-slate-600 mb-6">
                  Sign up today and your first tune-up is included instantly!
                </p>
              </CardContent>
              <CardFooter className="pb-8 px-8">
                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white h-14 text-lg shadow-lg">
                  <Link href="/contact">Join the Comfort Club</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
