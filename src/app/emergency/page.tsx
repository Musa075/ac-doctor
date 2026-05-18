import { Metadata } from "next";
import Image from "next/image";
import { PhoneCall, Clock, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "24/7 Emergency HVAC Repair | AC Doctor",
  description: "Need emergency AC or heating repair? Call AC Doctor now at (478) 551-1300 for rapid 24/7 HVAC services in Middle Georgia.",
};

export default function EmergencyPage() {
  return (
    <div className="relative bg-slate-900 min-h-[calc(100vh-200px)] flex items-center pt-32 pb-20 overflow-hidden">
      <Image
        src="/emergency-hero.png"
        alt="AC Doctor emergency HVAC dispatch"
        fill
        className="object-cover object-center opacity-25 z-0"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-transparent z-10" />

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse border-2 border-secondary/50">
            <AlertTriangle className="h-12 w-12 text-secondary" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            HVAC Emergency?
          </h1>
          
          <p className="text-2xl md:text-3xl font-medium text-slate-300 mb-12">
            Don't wait. We are available 24 hours a day, 7 days a week.
          </p>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl inline-block w-full max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Call Our Emergency Hotline Now</h2>
            <p className="text-slate-500 mb-8">A technician will be dispatched to your location immediately.</p>
            
            <a 
              href="tel:4785511300" 
              className="flex items-center justify-center gap-4 w-full bg-secondary hover:bg-secondary/90 text-white font-black text-3xl md:text-5xl py-6 md:py-8 rounded-2xl shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-transform hover:scale-105 active:scale-95"
            >
              <PhoneCall className="h-8 w-8 md:h-12 md:w-12 animate-bounce" />
              (478) 551-1300
            </a>

            <div className="mt-8 grid grid-cols-2 gap-4 text-left">
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <Clock className="h-6 w-6 text-primary shrink-0" />
                <span className="font-medium text-slate-700">Rapid Response Times</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <AlertTriangle className="h-6 w-6 text-primary shrink-0" />
                <span className="font-medium text-slate-700">No Extra Weekend Fees</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
