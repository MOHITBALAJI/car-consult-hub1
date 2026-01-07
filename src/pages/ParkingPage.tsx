import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ParkingRental from "@/components/ParkingRental";
import { Shield, Clock, Camera, Key } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ParkingPage = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: t("parkingPage.security"),
      description: t("parkingPage.securityDesc"),
    },
    {
      icon: Camera,
      title: t("parkingPage.cctv"),
      description: t("parkingPage.cctvDesc"),
    },
    {
      icon: Clock,
      title: t("parkingPage.flexible"),
      description: t("parkingPage.flexibleDesc"),
    },
    {
      icon: Key,
      title: t("parkingPage.safe"),
      description: t("parkingPage.safeDesc"),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-dark">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary uppercase tracking-wider text-sm font-medium">{t("parkingPage.badge")}</span>
          <h1 className="font-oswald text-4xl md:text-5xl font-bold uppercase mt-4 mb-4">
            {t("parkingPage.title")} <span className="text-gradient-primary">{t("parkingPage.titleHighlight")}</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("parkingPage.subtitle")}
          </p>
        </div>
      </section>

      {/* Compact Features Strip */}
      <section className="py-4 border-b border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 px-3 py-2">
                <feature.icon className="w-5 h-5 text-primary" />
                <span className="font-oswald text-sm font-medium uppercase">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parking Cards */}
      <ParkingRental showFeatures={false} />

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ParkingPage;
