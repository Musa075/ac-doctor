import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AC Doctor Heating & Cooling | Fast, Reliable HVAC Services",
    template: "%s | AC Doctor Heating & Cooling",
  },
  description: "Your trusted local experts for AC repair, furnace installation, heat pumps, and 24/7 emergency HVAC services. Call (478) 551-1300 today.",
  keywords: ["HVAC repair", "AC repair", "heating and cooling", "emergency HVAC", "furnace repair", "air conditioning installation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans text-slate-900 antialiased selection:bg-primary/20">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
