import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ParkingRental from "@/components/ParkingRental";
import WhyChooseUs from "@/components/WhyChooseUs";
import OwnerSection from "@/components/OwnerSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <ParkingRental />
      <WhyChooseUs />
      <OwnerSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
