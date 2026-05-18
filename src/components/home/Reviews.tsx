import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Sarah Jenkins",
    location: "Warner Robins, GA",
    date: "2 weeks ago",
    text: "AC Doctor saved us during the hottest weekend of the summer. My AC went out on a Saturday evening, and they had a technician out within 2 hours. Professional, fast, and didn't overcharge for emergency service.",
  },
  {
    name: "Michael T.",
    location: "Macon, GA",
    date: "1 month ago",
    text: "Very impressed with the new furnace installation. The crew was clean, respectful of our home, and explained exactly how the new thermostat worked before they left. Highly recommend this team.",
  },
  {
    name: "Amanda L.",
    location: "Perry, GA",
    date: "3 months ago",
    text: "I've been on their maintenance plan for 3 years now. I haven't had a single breakdown since I started. The technicians are always friendly and never try to upsell me on things I don't need.",
  },
];

export function Reviews() {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Customer Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Trusted by Your Neighbors</h3>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex text-accent">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="fill-current w-6 h-6" />
              ))}
            </div>
            <span className="text-xl font-bold text-slate-900">4.9 / 5</span>
          </div>
          <p className="text-slate-600 text-lg">
            Don&apos;t just take our word for it. See what our customers have to say about our 5-star HVAC services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <Card key={index} className="border border-slate-200 shadow-sm bg-slate-50">
              <CardContent className="pt-6">
                <div className="flex text-accent mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="fill-current w-4 h-4" />
                  ))}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">&quot;{review.text}&quot;</p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="font-bold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.location}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{review.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
