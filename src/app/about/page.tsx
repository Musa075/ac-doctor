import { Metadata } from "next";
import { CheckCircle2, Award, Users, Wrench, Star, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | AC Doctor Heating & Cooling",
  description:
    "Learn more about AC Doctor Heating & Cooling, your trusted local HVAC experts serving Middle Georgia. Licensed, insured, and family-owned since 2010.",
};

const values = [
  {
    icon: CheckCircle2,
    title: "Honest Diagnostics",
    desc: "We tell you exactly what's wrong and give you options — never upselling repairs you don't need.",
  },
  {
    icon: Award,
    title: "Certified Technicians",
    desc: "Our techs are NATE-certified and continuously trained on the latest HVAC systems and refrigerants.",
  },
  {
    icon: Users,
    title: "Family-Owned",
    desc: "We treat your home like our own. No corporate scripts, just genuine care and reliable service.",
  },
  {
    icon: Star,
    title: "5-Star Rated",
    desc: "Consistently rated 5 stars by hundreds of customers across Middle Georgia on Google.",
  },
];

const stats = [
  { value: "15+", label: "Years of Service" },
  { value: "10k+", label: "Happy Customers" },
  { value: "24/7", label: "Emergency Response" },
  { value: "100%", label: "Satisfaction Guarantee" },
];

const team = [
  {
    name: "Marcus Williams",
    title: "Founder & Lead Technician",
    bio: "With over 20 years in the HVAC industry, Marcus founded AC Doctor with a single mission: bring honest, expert service to Middle Georgia families.",
  },
  {
    name: "Devin Carter",
    title: "Senior HVAC Technician",
    bio: "NATE-certified and specializing in heat pumps and mini-split systems, Devin is our go-to expert for complex installations.",
  },
  {
    name: "Lisa Nguyen",
    title: "Customer Service Manager",
    bio: "Lisa ensures every customer interaction is seamless, from booking to follow-up, and personally handles all service guarantees.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-900 pt-36 pb-28 lg:pt-48 lg:pb-40 overflow-hidden">
        <Image
          src="/about-hero.png"
          alt="AC Doctor team with homeowner"
          fill
          className="object-cover object-center opacity-25"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Our Story</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-none">
            About <span className="text-primary">AC Doctor</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-8">
            A Middle Georgia family-owned business dedicated to delivering honest, expert
            HVAC service to every home and business we serve.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:4785511300"
              className={buttonVariants({
                size: "lg",
                className: "bg-secondary hover:bg-secondary/90 text-white h-14 px-8 text-lg",
              })}
            >
              <Phone className="mr-2 h-5 w-5" />
              (478) 551-1300
            </a>
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-white text-black hover:bg-white hover:text-slate-900 h-14 px-8 text-lg",
              })}
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
                Who We Are
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                Built on Trust, <br />Driven by Integrity.
              </h2>
              <div className="space-y-5 text-slate-600 text-lg leading-relaxed">
                <p>
                  Founded in 2010, AC Doctor Heating & Cooling started with a single truck and a
                  simple mission: provide Middle Georgia families with the HVAC service they deserve
                  — honest, thorough, and priced fairly.
                </p>
                <p>
                  We believe every family deserves a comfortable home without the stress of inflated
                  repair bills or unnecessary replacements. Our technicians are trained to diagnose
                  accurately and always offer repair solutions before recommending a replacement.
                </p>
                <p>
                  Over 15 years, we&apos;ve grown from a one-man operation to a full-service company —
                  but our core values haven&apos;t changed. When you call AC Doctor, you get honesty,
                  transparency, and workmanship backed by a 100% satisfaction guarantee.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-100 text-center flex flex-col items-center justify-center aspect-square shadow-sm"
                >
                  <div className="text-5xl font-black text-primary mb-2">{stat.value}</div>
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
              What We Stand For
            </p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
                  <v.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-3">
              Meet the Team
            </p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              The People Behind AC Doctor
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center mb-6 text-white text-2xl font-black">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-4">{member.title}</p>
                <p className="text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-black text-white mb-4">Ready to Experience the Difference?</h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join thousands of Middle Georgia families who trust AC Doctor for their heating and cooling needs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-primary hover:bg-primary/90 text-white h-14 px-10 text-lg",
              })}
            >
              Schedule Service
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
