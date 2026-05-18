import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, DollarSign, Phone, ArrowRight, BadgeDollarSign, Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Financing Options | AC Doctor Heating & Cooling",
  description:
    "Flexible HVAC financing for Warner Robins and Middle Georgia homeowners. Get approved today for a new AC, furnace, or heat pump — with low monthly payments.",
};

const plans = [
  {
    name: "Same-As-Cash",
    term: "12 Months",
    highlight: false,
    features: [
      "0% interest for 12 months",
      "Pay off at your own pace",
      "No prepayment penalties",
      "Fast same-day approval",
      "All credit types considered",
    ],
    cta: "Apply Now",
  },
  {
    name: "Low Monthly",
    term: "60 Months",
    highlight: true,
    features: [
      "Low monthly payments",
      "Fixed interest rate",
      "Spread cost over 5 years",
      "Covers full installation cost",
      "No down payment required",
    ],
    cta: "Apply Now",
  },
  {
    name: "Flex Pay",
    term: "18 Months",
    highlight: false,
    features: [
      "Deferred interest option",
      "18 months to pay",
      "Minimum monthly payments",
      "Great for larger installs",
      "Quick online application",
    ],
    cta: "Apply Now",
  },
];

const faqs = [
  {
    q: "What credit score do I need to qualify?",
    a: "We work with multiple lenders and can often find financing for customers with a wide range of credit scores. We encourage everyone to apply.",
  },
  {
    q: "How quickly can I get approved?",
    a: "Most customers receive a financing decision within minutes of submitting their application. Our team can walk you through the process over the phone.",
  },
  {
    q: "Does financing cover installation costs?",
    a: "Yes! Our financing plans cover the full cost of the equipment and installation, so you have no out-of-pocket expenses upfront.",
  },
  {
    q: "Can I pay off early without a penalty?",
    a: "Most of our financing plans have no prepayment penalties. Check with your specific plan details for confirmation.",
  },
];

export default function FinancingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-36 pb-28 lg:pt-48 lg:pb-40 overflow-hidden">
        <Image
          src="/financing-hero.png"
          alt="HVAC financing consultation"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">
            Flexible Payment Options
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            HVAC <span className="text-primary">Financing</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            Don&apos;t let budget constraints keep your family from being comfortable. We offer flexible
            financing options so you can get the system you need today.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg",
              })}
            >
              Apply for Financing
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
              Talk to Us First
            </a>
          </div>
        </div>
      </section>

      {/* Why Finance Banner */}
      <section className="bg-primary py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap gap-8 justify-center items-center text-white">
            {[
              { icon: DollarSign, text: "0% Interest Options Available" },
              { icon: Clock, text: "Same-Day Approval" },
              { icon: CheckCircle2, text: "No Down Payment Required" },
              { icon: BadgeDollarSign, text: "All Credit Types Welcome" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className="h-6 w-6 shrink-0" />
                <span className="font-bold text-lg">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">Our Plans</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">
              Choose a Plan That Works for You
            </h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              We partner with top-rated lenders to provide financing options tailored to your budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-3xl border p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  plan.highlight
                    ? "bg-slate-900 border-primary shadow-2xl shadow-primary/20 relative"
                    : "bg-slate-50 border-slate-100"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3
                    className={`text-2xl font-black mb-1 ${
                      plan.highlight ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className={`text-sm font-medium ${plan.highlight ? "text-primary" : "text-primary"}`}>
                    Up to {plan.term}
                  </p>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 ${plan.highlight ? "text-primary" : "text-primary"}`}
                      />
                      <span className={plan.highlight ? "text-slate-300" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={buttonVariants({
                    size: "lg",
                    className: plan.highlight
                      ? "w-full bg-primary hover:bg-primary/90 text-white h-12"
                      : "w-full bg-slate-900 hover:bg-slate-800 text-white h-12",
                  })}
                >
                  {plan.cta} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
              Common Questions
            </p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              Financing FAQs
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-black text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Call us today or submit a contact form and one of our comfort consultants will walk you through your financing options.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg",
              })}
            >
              Apply Online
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
