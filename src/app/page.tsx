import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Services } from "@/components/home/Services";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { EmergencyBanner } from "@/components/home/EmergencyBanner";
import { Maintenance } from "@/components/home/Maintenance";
import { Reviews } from "@/components/home/Reviews";
import { FinancingServiceArea } from "@/components/home/FinancingServiceArea";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <EmergencyBanner />
      <Maintenance />
      <Reviews />
      <FinancingServiceArea />
    </>
  );
}
