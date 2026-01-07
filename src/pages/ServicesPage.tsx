import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Car, FileText, Shield, Wrench, TrendingUp, Users, CheckCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesPage = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Car,
      titleKey: "servicesPage.vehicleConsulting",
      descKey: "servicesPage.vehicleConsultingDesc",
      features: ["servicesPage.marketAnalysis", "servicesPage.priceNegotiation", "servicesPage.vehicleInspection", "servicesPage.purchaseGuidance"],
    },
    {
      icon: FileText,
      titleKey: "servicesPage.documentation",
      descKey: "servicesPage.documentationDesc",
      features: ["servicesPage.rcTransfer", "servicesPage.permitServices", "servicesPage.licenseRenewal", "servicesPage.nocProcessing"],
    },
    {
      icon: Shield,
      titleKey: "servicesPage.insurance",
      descKey: "servicesPage.insuranceDesc",
      features: ["servicesPage.newInsurance", "servicesPage.renewal", "servicesPage.claimAssistance", "servicesPage.policyComparison"],
    },
    {
      icon: Wrench,
      titleKey: "servicesPage.maintenance",
      descKey: "servicesPage.maintenanceDesc",
      features: ["servicesPage.servicePlanning", "servicesPage.repairEstimates", "servicesPage.mechanicReferrals", "servicesPage.warrantyGuidance"],
    },
    {
      icon: TrendingUp,
      titleKey: "servicesPage.valuation",
      descKey: "servicesPage.valuationDesc",
      features: ["servicesPage.fairMarketValue", "servicesPage.resaleEstimates", "servicesPage.depreciationAnalysis", "servicesPage.tradeInValues"],
    },
    {
      icon: Users,
      titleKey: "servicesPage.fleet",
      descKey: "servicesPage.fleetDesc",
      features: ["servicesPage.fleetOptimization", "servicesPage.costAnalysis", "servicesPage.complianceManagement", "servicesPage.driverManagement"],
    },
  ];

  const handleEnquiry = (serviceName: string) => {
    window.open(
      `https://wa.me/919080015740?text=Hello! I'm interested in your ${serviceName} service. Please share more details.`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-12 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 left-20 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px]" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-primary/30 bg-muted/30 backdrop-blur-sm animate-fade-in">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-accent uppercase tracking-[0.2em] text-xs font-montserrat font-medium">
              {t("servicesPage.badge")}
            </span>
          </div>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold uppercase mt-4 mb-6 animate-slide-up">
            {t("servicesPage.title")} <span className="text-gradient-chrome">{t("servicesPage.titleHighlight")}</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
            {t("servicesPage.subtitle")}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 lg:p-8 hover:border-primary/50 transition-all duration-500 shadow-lg hover:shadow-xl hover:shadow-primary/5 group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-5 lg:gap-6">
                  <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-playfair text-xl lg:text-2xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                      {t(service.titleKey)}
                    </h3>
                    <p className="text-muted-foreground mb-5 text-sm lg:text-base leading-relaxed">
                      {t(service.descKey)}
                    </p>
                    <div className="grid grid-cols-2 gap-2 lg:gap-3 mb-6">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-xs lg:text-sm text-muted-foreground">{t(feature)}</span>
                        </div>
                      ))}
                    </div>
                    <Button 
                      variant="hero" 
                      onClick={() => handleEnquiry(t(service.titleKey))}
                      className="group/btn"
                    >
                      {t("servicesPage.enquireNow")}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicesPage;
