"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function WhyChooseUs() {
  const reasons = [
    "Fast, Same-Day Response Times",
    "Highly Trained & Certified Technicians",
    "Upfront, Honest Pricing (No Hidden Fees)",
    "100% Satisfaction Guarantee",
    "Available 24/7 for Emergencies",
    "Locally Owned and Operated",
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Visual Design Element instead of Image */}
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border-4 border-white">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-slate-900 z-10" />
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-center p-10 text-white">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                  <span className="text-4xl font-black text-white">15+</span>
                </div>
                <h4 className="text-3xl font-bold mb-2">Years of Excellence</h4>
                <p className="text-slate-200 text-lg">Proudly serving our community with top-tier HVAC solutions since 2010.</p>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-30 max-w-xs">
              <div className="flex items-center gap-4 mb-2">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="font-bold text-slate-900">5.0</span>
              </div>
              <p className="text-sm font-medium text-slate-600">Based on 500+ Local Reviews</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-secondary font-bold tracking-wider uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              We Don&apos;t Just Fix HVACs, We Restore Your Comfort.
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              When your heating or cooling system breaks down, you need a team you can trust. AC Doctor is committed to providing transparent pricing, exceptional workmanship, and customer service that goes above and beyond.
            </p>

            <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-6 mb-10">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                  <span className="text-slate-700 font-medium">{reason}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white w-full sm:w-auto h-14 px-8 text-lg">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
