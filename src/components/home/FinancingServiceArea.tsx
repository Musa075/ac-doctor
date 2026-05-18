import { MapPin, BadgeDollarSign, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export function FinancingServiceArea() {
  return (
    <section className="bg-slate-900 py-0 flex flex-col lg:flex-row">
      {/* Financing Half */}
      <div className="w-full lg:w-1/2 p-12 lg:p-20 bg-slate-900 flex flex-col justify-center">
        <div className="max-w-md mx-auto lg:ml-auto lg:mr-10">
          <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
            <BadgeDollarSign className="h-8 w-8 text-secondary" />
          </div>
          <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Flexible Payment Options</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Need a New System? We Offer Financing.</h3>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Don&apos;t let a broken HVAC system drain your savings. We partner with top lenders to offer flexible financing options with approved credit. Get the comfort you need today and pay over time.
          </p>
          <Link href="/financing" className={buttonVariants({ variant: "outline", size: "lg", className: "border-secondary text-secondary hover:bg-secondary hover:text-white h-14 px-8" })}>
            View Financing Options
          </Link>
        </div>
      </div>

      {/* Service Area Half */}
      <div className="w-full lg:w-1/2 bg-slate-800 p-12 lg:p-20 flex flex-col justify-center relative overflow-hidden">
        {/* Subtle Map Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        
        <div className="max-w-md mx-auto lg:mr-auto lg:ml-10 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
            <MapPin className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Service Area</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Local Experts in Your Neighborhood.</h3>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            We are proud to serve Middle Georgia with top-tier heating and cooling services. From Warner Robins to Macon and Perry, our technicians are always nearby.
          </p>
          <ul className="grid grid-cols-2 gap-3 mb-8">
            {['Warner Robins', 'Macon', 'Perry', 'Bonaire', 'Kathleen', 'Centerville'].map((city) => (
              <li key={city} className="flex items-center gap-2 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                {city}
              </li>
            ))}
          </ul>
          <Link href="/service-area" className={buttonVariants({ variant: "link", className: "text-primary hover:text-primary/80 p-0 h-auto text-lg flex items-center gap-2" })}>
            View Full Service Area <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
