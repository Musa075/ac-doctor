import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Shield, Wrench, Phone, ArrowRight, Zap, Clock, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Maintenance Plan | AC Doctor Heating & Cooling",
  description:
    "Join the AC Doctor Comfort Club for priority HVAC service, 2 seasonal tune-ups, and exclusive discounts. Protect your system year-round for as low as $12/month.",
};

const tiers = [
  {
    name: "Basic",
    price: "$12",
    period: "/month",
    highlight: false,
    includes: [
      "1 annual system tune-up",
      "10% discount on repairs",
      "Priority scheduling",
      "No after-hours surcharges",
      "Email maintenance reminders",
    ],
  },
  {
    name: "Comfort Club",
    price: "$19",
    period: "/month",
    highlight: true,
    includes: [
      "2 seasonal tune-ups (spring & fall)",
      "15% discount on all repairs",
      "Priority emergency dispatch",
      "No overtime fees, ever",
      "Full safety & efficiency check",
      "Filter replacement included",
      "Annual air quality assessment",
    ],
  },
  {
    name: "Premium",
    price: "$29",
    period: "/month",
    highlight: false,
    includes: [
      "2 seasonal tune-ups + inspection",
      "20% discount on repairs",
      "Same-day emergency priority",
      "Parts & labor warranty boost",
      "Thermostat calibration",
      "Duct inspection included",
      "Dedicated account manager",
    ],
  },
];

const tuneUpItems = [
  "Clean & inspect evaporator and condenser coils",
  "Check refrigerant levels",
  "Inspect and tighten all electrical connections",
  "Lubricate all moving parts",
  "Test thermostat accuracy",
  "Flush condensate drain",
  "Measure airflow and static pressure",
  "Check heat exchanger for cracks",
  "Inspect ductwork for leaks",
  "Review overall system efficiency",
];

const whyMaintain = [
  {
    icon: Zap,
    title: "Lower Energy Bills",
    desc: "A well-maintained system runs 15–25% more efficiently, reducing your monthly energy costs.",
  },
  {
    icon: Shield,
    title: "Extended Equipment Life",
    desc: "Regular maintenance can add 5–10 years to the life of your HVAC system.",
  },
  {
    icon: Wrench,
    title: "Fewer Breakdowns",
    desc: "Preventive care catches small issues before they become expensive emergency repairs.",
  },
  {
    icon: Star,
    title: "Warranty Protection",
    desc: "Many manufacturers require annual maintenance to keep their warranty valid.",
  },
];

export default function MaintenancePlanPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-36 pb-28 lg:pt-48 lg:pb-40 overflow-hidden">
        <Image
          src="/maintenance-hero.png"
          alt="HVAC technician performing preventive maintenance"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
            Preventive Care
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            Comfort <span className="text-primary">Club</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            Protect your HVAC investment year-round. Enjoy priority service, seasonal tune-ups, and exclusive
            member discounts — starting at just $12/month.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg",
              })}
            >
              Join Comfort Club
            </Link>
            <a
              href="tel:4785511300"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-white text-black hover:bg-white hover:text-slate-900 h-14 px-8 text-lg",
              })}
            >
              <Phone className="mr-2 h-5 w-5" />
              Ask Us About Plans
            </a>
          </div>
        </div>
      </section>

      {/* Why Maintain */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
              The Value of Maintenance
            </p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
              Why Preventive Maintenance Matters
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              Regular tune-ups aren&apos;t just good practice — they save money, extend equipment life, and protect
              your family&apos;s comfort.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMaintain.map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Our Plans</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              No hidden fees. No long-term contracts. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <div
                key={i}
                className={`rounded-3xl border p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative ${
                  tier.highlight
                    ? "bg-slate-900 border-primary shadow-2xl shadow-primary/20"
                    : "bg-white border-slate-100"
                }`}
              >
                {tier.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Best Value
                  </div>
                )}
                <div className="mb-6">
                  <h3
                    className={`text-2xl font-black mb-2 ${
                      tier.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <div className="flex items-end gap-1">
                    <span
                      className={`text-5xl font-black ${tier.highlight ? "text-primary" : "text-primary"}`}
                    >
                      {tier.price}
                    </span>
                    <span className={`text-sm mb-2 ${tier.highlight ? "text-slate-400" : "text-slate-500"}`}>
                      {tier.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className={tier.highlight ? "text-slate-300" : "text-slate-600"}>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={buttonVariants({
                    size: "lg",
                    className: tier.highlight
                      ? "w-full bg-primary hover:bg-primary/90 text-white h-12"
                      : "w-full bg-slate-900 hover:bg-slate-800 text-white h-12",
                  })}
                >
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included in a Tune-Up */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
                What We Check
              </p>
              <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                A Tune-Up That Actually <br />
                <span className="text-primary">Covers Everything.</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                Our seasonal tune-up is a comprehensive inspection, not just a quick filter swap. Our certified
                technicians go through a 20-point checklist to make sure your system is running at peak
                efficiency.
              </p>
              <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-2xl p-4">
                <Clock className="h-6 w-6 text-primary shrink-0" />
                <p className="text-slate-700 font-medium">
                  Each tune-up takes approximately 60–90 minutes to complete properly.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {tuneUpItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3.5"
                >
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-black text-white mb-4">Protect Your System. Join Today.</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Members get priority scheduling, exclusive discounts, and the peace of mind that their HVAC system is
            always ready for Georgia weather.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg",
              })}
            >
              Join the Comfort Club
            </Link>
            <a
              href="tel:4785511300"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-white text-black hover:bg-white hover:text-slate-900 h-14 px-10 text-lg",
              })}
            >
              <Phone className="mr-2 h-5 w-5" /> (478) 551-1300
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
