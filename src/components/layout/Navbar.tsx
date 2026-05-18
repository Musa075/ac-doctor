"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Phone, ThermometerSun, ChevronDown } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { motion, AnimatePresence } from "framer-motion";

const servicesList = [
  { title: "AC Repair", href: "/services/ac-repair" },
  { title: "AC Installation", href: "/services/ac-installation" },
  { title: "Heating Repair", href: "/services/heating-repair" },
  { title: "Heat Pumps", href: "/services/heat-pumps" },
  { title: "Mini Splits", href: "/services/mini-splits" },
  { title: "Indoor Air Quality", href: "/services/indoor-air-quality" },
];

const navLinks = [
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Service Area", href: "/service-area" },
  { name: "Financing", href: "/financing" },
  { name: "Maintenance", href: "/maintenance-plan" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <ThermometerSun className="h-7 w-7 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className={`text-xl font-bold leading-tight tracking-tight transition-colors ${
              isScrolled ? "text-slate-900" : "text-white"
            }`}>AC Doctor</span>
            <span className="text-xs font-semibold text-secondary tracking-widest uppercase">Heating & Cooling</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`text-sm font-medium transition-colors flex items-center gap-1 py-2 ${
                      isScrolled ? "text-slate-600 hover:text-primary" : "text-white/90 hover:text-primary"
                    }`}
                  >
                    {link.name}
                    <ChevronDown className="h-4 w-4" />
                  </Link>
                  
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full mt-1 w-64 rounded-2xl bg-white border border-slate-100 shadow-xl p-2.5 z-50"
                      >
                        <Link
                          href="/services"
                          onClick={() => setIsServicesOpen(false)}
                          className="block px-4 py-2 text-sm font-black text-primary hover:bg-slate-50 rounded-xl mb-1.5 border-b border-slate-100/60"
                        >
                          All Services Overview
                        </Link>
                        <div className="grid gap-1">
                          {servicesList.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => setIsServicesOpen(false)}
                              className="block px-4 py-2 text-sm font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-xl transition-all"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-slate-600 hover:text-primary" : "text-white/90 hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <div className="flex flex-col text-right mr-2">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">Emergency Service</span>
              <a 
                href="tel:4785511300" 
                className={`text-sm font-bold transition-colors ${
                  isScrolled ? "text-slate-900 hover:text-primary" : "text-white hover:text-primary"
                }`}
              >
                (478) 551-1300
              </a>
            </div>
            <Link href="/contact" className={buttonVariants({ variant: "default", className: "hidden md:flex bg-primary hover:bg-primary/90 text-white shadow-md" })}>
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger render={
              <Button 
                variant="ghost" 
                size="icon" 
                className={`lg:hidden transition-colors ${
                  isScrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
                }`}
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            } />
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-slate-100">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full mt-6">
                <Link href="/" className="flex items-center gap-2 mb-8">
                  <ThermometerSun className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold text-slate-900">AC Doctor</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => {
                    if (link.name === "Services") {
                      return (
                        <div key={link.name} className="flex flex-col">
                          <Link
                            href={link.href}
                            className="text-lg font-bold text-slate-900 hover:text-primary py-2 border-b border-slate-50 flex items-center justify-between"
                          >
                            {link.name}
                          </Link>
                          <div className="pl-4 flex flex-col gap-2 mt-2 mb-2 border-l-2 border-slate-100">
                            {servicesList.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                className="text-base font-medium text-slate-600 hover:text-primary py-1.5 transition-colors"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="text-lg font-medium text-slate-700 hover:text-primary py-2 border-b border-slate-50"
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                  <Link
                    href="/contact"
                    className="text-lg font-medium text-slate-700 hover:text-primary py-2 border-b border-slate-50"
                  >
                    Contact
                  </Link>
                </nav>
                <div className="mt-auto pb-8">
                  <div className="bg-slate-50 rounded-xl p-6 text-center">
                    <p className="text-sm text-slate-600 mb-3">Need immediate assistance?</p>
                    <a href="tel:4785511300" className={buttonVariants({ variant: "default", className: "w-full bg-secondary hover:bg-secondary/90 text-white mb-3 h-12 text-base shadow-sm" })}>
                      <Phone className="mr-2 h-4 w-4" />
                      (478) 551-1300
                    </a>
                    <p className="text-xs text-slate-500 font-medium">Available 24/7 for Emergencies</p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
