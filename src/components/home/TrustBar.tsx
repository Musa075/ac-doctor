import { ShieldCheck, Clock, CreditCard, Award, MapPin } from "lucide-react";

export function TrustBar() {
  const trustItems = [
    {
      icon: ShieldCheck,
      title: "Licensed & Insured",
      description: "Fully certified professionals",
    },
    {
      icon: Clock,
      title: "Same-Day Service",
      description: "Fast response when you need it",
    },
    {
      icon: CreditCard,
      title: "Financing Available",
      description: "Flexible payment options",
    },
    {
      icon: MapPin,
      title: "Locally Owned",
      description: "Proudly serving our community",
    },
  ];

  return (
    <section className="bg-white border-b border-slate-100 py-8 relative z-20 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-slate-100">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center px-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
