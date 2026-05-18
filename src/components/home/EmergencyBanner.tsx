import { Button } from "@/components/ui/button";
import { PhoneCall } from "lucide-react";

export function EmergencyBanner() {
  return (
    <section className="bg-slate-900 py-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full filter blur-[100px] opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary rounded-full filter blur-[100px] opacity-30 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 md:p-12 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-bold uppercase tracking-wider mb-4 border border-secondary/30">
              <span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse" />
              Emergency Service
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AC or Heater Broken? We Are Available 24/7!
            </h2>
            <p className="text-slate-300 text-lg">
              Don&apos;t suffer in extreme temperatures. Our rapid-response technicians are on standby to get your system running perfectly again. No overtime charges.
            </p>
          </div>
          
          <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-xl h-16 px-10 shadow-[0_0_30px_rgba(245,158,11,0.3)] animate-pulse hover:animate-none w-full sm:w-auto">
              <a href="tel:4785511300" className="flex items-center justify-center gap-3 w-full">
                <PhoneCall className="h-6 w-6" />
                Call (478) 551-1300
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
