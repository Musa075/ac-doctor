"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative bg-slate-900 overflow-hidden pt-28 pb-24 lg:pt-36 lg:pb-32">
      {/* Background with abstract gradient/pattern */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 -left-1/4 w-1/2 h-full bg-gradient-to-r from-primary to-transparent blur-3xl transform -skew-x-12" />
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-full bg-gradient-to-l from-secondary to-transparent blur-3xl transform skew-x-12" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              24/7 Emergency Service Available
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
              Reliable Heating & Cooling Services <span className="text-primary">When You Need Them Most.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Your local experts for fast, professional HVAC repair, installation, and maintenance. We guarantee your comfort all year round.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-lg h-14 px-8 shadow-lg shadow-accent/20">
                <Link href="/contact" className="flex items-center gap-2">
                  Request Service
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white font-bold text-lg h-14 px-8 backdrop-blur-sm">
                <a href="tel:4785511300" className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Call (478) 551-1300
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-8 lg:mt-0"
          >
            {/* Visual element representing HVAC */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-square max-w-xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-[2rem] blur-2xl opacity-60" />
              <div className="relative h-full w-full bg-slate-800/40 backdrop-blur-md border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
                <Image
                  src="/homepage-hero.png"
                  alt="AC Doctor expert HVAC technician calibrating heat pump AC unit"
                  fill
                  className="object-cover object-center"
                  priority
                />
                
                {/* Floating Badges */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-6 -left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-3 flex items-center gap-3 border border-slate-100/50 z-20"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-md font-bold text-blue-600">A+</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-none mb-0.5">Top Rated</p>
                    <p className="text-[10px] text-slate-500 font-medium leading-none">Local Service</p>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 8, 0] }} 
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-6 -right-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-3 flex items-center gap-3 border border-slate-100/50 z-20"
                >
                  <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <span className="text-md font-bold text-green-600">✓</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900 leading-none mb-0.5">Licensed</p>
                    <p className="text-[10px] text-slate-500 font-medium leading-none">& Insured</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
